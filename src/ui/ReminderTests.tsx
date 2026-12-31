// Developer mode: try every reminder, drawing, icon and widget at once. Nothing here is saved.
import { useMemo, useState } from 'react'
import { device, factsOf, lastLesson, planNow } from '../reminders'
import { advantage, worked } from '../reminders/choose'
import type { TestItem } from '../reminders/device'
import { fill, messages, titles, type Category, type Message } from '../reminders/messages'
import { moods, type Mood } from '../reminders/moods'
import {
  appIcons, describe, groupOf, iconFor, lookAt, makePlan, missing, stamp, WIDGET, WIDGET_DONE, WIDGET_NIGHT, type AppIcon, type Look, type Outlook, type Push,
} from '../reminders/plan'
import { getReminders, useReminders } from '../reminders/store'
import type { Progress, Section } from '../types'
import { sceneOf } from '../reminders/scenes'
import { MoodStork, AppIconPicture, WidgetPicture } from './MoodStork'
import { ReminderQuestion, StorkNote } from './StorkVisit'
import { Choice, PageHeading } from './Toggle'

const card = 'rounded-3xl border-2 border-line p-4'
const small = 'rounded-xl border-2 border-line px-3 py-2 font-display text-[15px] font-bold leading-none text-sky-deep disabled:opacity-40'
const categories = Object.keys(titles) as Category[]
const names: Record<Category, string> = {
  friendly: 'Friendly', streak: 'Streak', guilt: 'Guilt', passive: 'Passive-aggressive', urgent: 'Urgent', dramatic: 'Dramatic',
  competition: 'Leaderboard', friends: 'Friends', rewards: 'Rewards', away: 'Away and back',
}
const categoryMoods: Record<Category, Mood> = {
  friendly: 'happy', streak: 'encouraging', guilt: 'concerned', passive: 'disappointed', urgent: 'panicking', dramatic: 'desperate',
  competition: 'angry', friends: 'happy', rewards: 'welcome', away: 'giving-up',
}
const example = {
  streak: 12, next: 13, goal: 14, left: 2, rank: '12th', gap: 20, friend: 'Anna', unit: '“Say hello”', xpLeft: 40, days: 4, city: 'Banská Bystrica',
  word: 'chlieb', due: 9, lessons: '3 lessons', weekday: 'Thursday', gems: 140, goalXp: 20,
}

function asTest(m: Message, name: string): TestItem {
  const mood: Mood = m.when.includes('back') ? 'welcome' : m.when.includes('frozen') ? 'frozen' : categoryMoods[m.category]
  return { in: 0, title: titles[m.category], text: fill(m.text, { ...example, name }), mood, group: groupOf(m.category, m.when.includes('long') || m.category === 'away' ? 2 : 1) }
}

/** The learner someone chose under "Pretend it is…". */
interface Pretend { hour: number; away: number; streak: number; freezes: number; repair: boolean }

function pretendOutlook(real: Progress, p: Pretend, now: Date) {
  const last = new Date(now.getFullYear(), now.getMonth(), now.getDate() - p.away, 17, 0)
  const outlook = (at: Date): Outlook => {
    const noon = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime()
    const away = Math.round((noon(at) - noon(last)) / 86400000)
    const missed = Math.max(0, away - 1)
    const alive = p.streak > 0 && missed <= p.freezes
    const lostFor = missed - p.freezes // 1 on the first day without a streak
    const end = new Date(last.getFullYear(), last.getMonth(), last.getDate() + p.freezes + 4)
    const repair = p.repair && !alive && p.streak > 0 && lostFor <= 2
    return {
      ...real, streak: alive ? p.streak : 0, freezes: Math.max(0, p.freezes - missed), perfect: alive && p.streak >= 7 && !missed,
      streakStatus: alive ? (away === 0 ? 'extended' : 'at-risk') : repair ? 'repairable' : 'none',
      earnBack: repair ? { lessonsLeft: 3, until: `${stamp(end).slice(0, 10)}T00:00:00` } : null,
      calendar: [...real.calendar.slice(0, 33), { day: '', status: alive && away >= 2 ? 'frozen' : 'none' }, { day: '', status: 'none' }],
    }
  }
  return { last, outlook }
}

export function ReminderTests({ progress, sections, onBack }: { progress: Progress; sections: Section[]; onBack(): void }) {
  const phone = device()
  const state = useReminders()
  const { settings } = state
  const [allowed, setAllowed] = useState(() => phone?.mayNotify() ?? false)
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState<Category | 'all'>('friendly')
  const [find, setFind] = useState('')
  const [preview, setPreview] = useState<TestItem | null>(null)
  const [icon, setIcon] = useState<AppIcon>('normal')
  const [open, setOpen] = useState<'question' | Mood | null>(null)
  const [p, setP] = useState<Pretend>({ hour: 21, away: 1, streak: 12, freezes: 0, repair: true })
  const [showSkipped, setShowSkipped] = useState(false)
  const facts = factsOf(progress, sections, state)

  async function send(items: TestItem[], what: string) {
    setPreview(items.find((i) => i.text) ?? null)
    if (!phone) return setStatus('Preview only: notifications need the Android app.')
    const yes = phone.mayNotify() || await phone.askNotify()
    setAllowed(yes)
    if (!yes) return setStatus('Android blocks notifications for Ahoj. Allow them in the settings below.')
    phone.test(JSON.stringify(items))
    setStatus(what)
  }
  function showLook(look: Omit<Look, 'at'>, what: string) {
    setIcon(look.icon)
    phone?.testLook(JSON.stringify(look))
    setStatus(phone ? what : 'Preview only: the icon and the widget need the Android app.')
  }
  function backToNormal() {
    setIcon('normal')
    phone?.testLook('')
    phone?.test('[]')
    setPreview(null)
    setStatus('The real plan, widget and icon are back.')
  }

  const list = messages.filter((m) => (category === 'all' || m.category === category)
    && (!find.trim() || String(m.id) === find.trim() || m.text.toLowerCase().includes(find.trim().toLowerCase())))

  const [today] = useState(() => new Date())
  const pretend = useMemo(() => {
    const at = new Date(today.getFullYear(), today.getMonth(), today.getDate(), p.hour, p.hour === 23 ? 30 : 0)
    const { last, outlook } = pretendOutlook(progress, p, today)
    const plan = makePlan({
      now: new Date(last.getTime() + 1000), last, outlook, facts, history: [], lessons: [], random: () => 0.5,
      settings: { ...settings, perDay: 2, lastMinute: true },
    })
    const day = stamp(at).slice(0, 10)
    const view = outlook(at)
    const moment = describe({ at, away: p.away, view, facts, settings, final: p.hour === 23 })
    return {
      look: lookAt(at, last, view), icon: iconFor(at, p.away, view),
      pushes: plan.pushes.filter((x) => x.at.startsWith(day)),
      skipped: messages.map((m) => ({ m, why: missing(m, moment) })).filter((x) => x.why.length),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the course facts do not change here
  }, [p, settings])

  /** Day 1 to silence and back, ten seconds apart. */
  function fastWeek() {
    const now = new Date()
    const { last, outlook } = pretendOutlook(progress, { hour: 0, away: 0, streak: 12, freezes: 1, repair: true }, now)
    const { pushes } = makePlan({ now: last, last, outlook, facts, history: [], lessons: [], settings: { ...settings, perDay: 1, lastMinute: false, tone: 'dramatic', groups: { practice: true, streak: true, rewards: true, comeback: true } } })
    const look = (at: Date) => JSON.stringify(lookAt(at, last, outlook(at)))
    const items: TestItem[] = pushes.map((x: Push, i) => ({ in: (i + 1) * 10, title: `Day ${i + 1}: ${x.title}`, text: x.text, mood: x.mood, group: x.group, look: look(new Date(x.at)) }))
    const silent = new Date(last.getFullYear(), last.getMonth(), last.getDate() + 8, 12)
    items.push({ in: 80, look: look(silent) })
    items.push({ ...asTest(messages[117], settings.name), in: 90, title: 'You are back', look: JSON.stringify({ ...lookAt(last, last, outlook(last)) }) })
    void send(items, 'The week has started: one step every 10 seconds, the last after 90. Lock the phone or look at the widget.')
  }

  const plan = useMemo(() => planNow(progress, sections), [state]) // eslint-disable-line react-hooks/exhaustive-deps -- enough for a status
  const last = lastLesson(progress, getReminders().lessons)
  const right = state.history.filter((h) => worked(h, state.lessons)).length

  return (
    <div className="space-y-6 px-4 py-5">
      <PageHeading title="Test reminders" onBack={onBack} />
      <p className="font-semibold leading-snug text-soft">
        Nothing here changes your progress, streak or real reminders.{phone ? '' : ' In the browser you only see previews.'}
      </p>
      {status && <p role="status" className="sticky top-2 z-10 rounded-2xl bg-[#fff0c2] p-3 font-semibold shadow">{status}</p>}
      {preview && (
        <div aria-label="Preview" className="flex items-center gap-3 rounded-3xl bg-mist p-3">
          <div className="min-w-0 flex-1"><p className="font-extrabold">{preview.title}</p><p className="font-semibold leading-snug">{preview.text}</p></div>
          <MoodStork mood={preview.mood as Mood} className="h-16 w-16 shrink-0" />
        </div>
      )}
      <button type="button" className={`${small} w-full py-3`} onClick={backToNormal}>Back to normal</button>

      <section className={card}>
        <h2 className="mb-2 text-2xl font-extrabold">Quick tests</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={small} onClick={() => void send(categories.map((c, i) => ({ ...asTest(messages.find((m) => m.category === c)!, settings.name), in: i * 2 })), 'Ten notifications are on their way.')}>Send one of each category</button>
          <button type="button" className={small} onClick={fastWeek}>Fast week</button>
          <button type="button" className={small} onClick={() => setOpen('question')}>First question</button>
          <button type="button" className={small} onClick={() => setOpen('welcome')}>Welcome back</button>
          <button type="button" className={small} onClick={() => setOpen('encouraging')}>Stork's daily word</button>
        </div>
      </section>

      <section className={card}>
        <h2 className="mb-2 text-2xl font-extrabold">App icons</h2>
        <ul className="grid grid-cols-3 gap-3">
          {appIcons.map((i) => (
            <li key={i}>
              <button type="button" aria-pressed={icon === i} onClick={() => showLook({ mood: 'happy', text: 'Icon test', streak: 12, icon: i }, `Now leave the app: the ${i} icon appears within a few seconds.`)}
                className="tile w-full rounded-2xl p-2 font-bold"><AppIconPicture icon={i} className="mx-auto h-16 w-16" />{i}</button>
            </li>
          ))}
        </ul>
      </section>

      <section className={card}>
        <h2 className="mb-2 text-2xl font-extrabold">Widget through the day</h2>
        <ul className="space-y-3">
          {[...WIDGET, { time: 'Done', ...WIDGET_DONE }, { time: 'Night', ...WIDGET_NIGHT }].map((w) => (
            <li key={w.time}>
              <div className="mb-1 flex items-center justify-between font-display text-lg font-bold">{w.time}
                <button type="button" className={small} aria-label={`Show ${w.time} on the widget`} onClick={() => showLook({ mood: w.mood, text: w.text, streak: 12, icon }, 'Look at the widget on your home screen.')}>Show on widget</button>
              </div>
              <WidgetPicture mood={w.mood} text={w.text} streak={12} />
              <p className="mt-1 text-center font-semibold text-soft">{sceneOf(w.mood).name}</p>
            </li>
          ))}
        </ul>
        {phone && <button type="button" className={`${small} mt-3 w-full py-3`} onClick={() => { if (!phone.addWidget()) setStatus('Hold your home screen, choose Widgets and look for Ahoj.') }}>Add the widget</button>}
      </section>

      <section className={card}>
        <h2 className="mb-2 text-2xl font-extrabold">Pretend it is…</h2>
        <div className="space-y-3">
          {([['hour', 'Time', [8, 12, 17, 19, 21, 22, 23]], ['away', 'Days since the last lesson', [0, 1, 2, 3, 4, 5, 6, 7, 8]], ['streak', 'Streak', [0, 1, 6, 12, 29, 100]], ['freezes', 'Freezes', [0, 1, 2]]] as const).map(([key, label, values]) => (
            <div key={key}>
              <p className="font-bold">{label}</p>
              <Choice label={label} value={p[key]} onPick={(v) => setP({ ...p, [key]: v })} options={values.map((v) => ({ value: v as number, text: key === 'hour' ? `${v}:${v === 23 ? '30' : '00'}` : String(v) }))} />
            </div>
          ))}
          <Choice label="Earn back" value={p.repair ? 1 : 0} onPick={(v) => setP({ ...p, repair: !!v })} options={[{ value: 1, text: 'Lost streak can be won back' }, { value: 0, text: 'It can’t' }]} />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <AppIconPicture icon={pretend.icon} className="h-20 w-20 shrink-0" />
          <div className="min-w-0 flex-1"><WidgetPicture {...pretend.look} /></div>
        </div>
        <h3 className="mt-4 text-lg font-extrabold">Reminders that day</h3>
        {pretend.pushes.length ? (
          <ul className="mt-1 space-y-2">
            {pretend.pushes.map((x) => (
              <li key={x.at} className="flex items-center gap-2 rounded-2xl bg-mist p-2">
                <MoodStork mood={x.mood} className="h-14 w-14 shrink-0" />
                <p className="min-w-0 flex-1 font-semibold leading-snug"><b>{x.at.slice(11)}</b> {x.text} <span className="text-soft">#{x.id}</span></p>
                <button type="button" className={small} onClick={() => void send([{ in: 0, title: x.title, text: x.text, mood: x.mood, group: x.group }], 'Sent.')}>Send</button>
              </li>
            ))}
          </ul>
        ) : <p className="font-semibold text-soft">None.</p>}
        <button type="button" className={`${small} mt-3`} aria-expanded={showSkipped} onClick={() => setShowSkipped(!showSkipped)}>
          {pretend.skipped.length} messages don't fit this moment
        </button>
        {showSkipped && (
          <ul className="mt-2 max-h-72 space-y-1 overflow-y-auto text-[15px] font-semibold leading-snug">
            {pretend.skipped.map(({ m, why }) => <li key={m.id}>#{m.id} needs <b>{why.join(', ')}</b></li>)}
          </ul>
        )}
      </section>

      <section className={card}>
        <h2 className="mb-2 text-2xl font-extrabold">All {messages.length} messages</h2>
        <div className="flex gap-2">
          <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value as Category | 'all')} className="min-w-0 flex-1 rounded-xl border-2 border-line bg-white px-3 py-2 font-bold">
            <option value="all">All categories</option>
            {categories.map((c) => <option key={c} value={c}>{names[c]}</option>)}
          </select>
          <input aria-label="Number or word" placeholder="Search" value={find} onChange={(e) => setFind(e.target.value)} className="w-36 rounded-xl border-2 border-line px-3 py-2 font-semibold" />
        </div>
        <ul className="mt-2 divide-y-2 divide-line">
          {list.map((m) => {
            const item = asTest(m, settings.name)
            return (
              <li key={m.id} className="py-3">
                <p className="font-semibold leading-snug"><span className="text-soft">#{m.id}</span> {item.text}</p>
                <div className="mt-2 flex gap-2">
                  <button type="button" className={small} aria-label={`Send ${m.id} now`} onClick={() => void send([item], `Sent #${m.id}.`)}>Send now</button>
                  <button type="button" className={small} aria-label={`Send ${m.id} in 10 seconds`} onClick={() => void send([{ ...item, in: 10 }], `#${m.id} comes in 10 seconds. Lock the phone.`)}>In 10 seconds</button>
                </div>
              </li>
            )
          })}
        </ul>
        {!list.length && <p className="py-3 font-semibold text-soft">Nothing found.</p>}
      </section>

      <section className={card}>
        <h2 className="mb-2 text-2xl font-extrabold">All {moods.length} moods</h2>
        <ul className="grid grid-cols-2 gap-3">
          {moods.map((m) => (
            <li key={m} className="rounded-2xl bg-mist p-2 text-center font-bold">
              <div className="flex items-end justify-center"><MoodStork mood={m} className="h-28" /><MoodStork mood={m} className="h-10" /></div>{m}
            </li>
          ))}
        </ul>
      </section>

      <section className={card}>
        <h2 className="mb-2 text-2xl font-extrabold">Status</h2>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-semibold">
          <dt className="text-soft">Notifications</dt><dd>{phone ? (allowed ? 'allowed' : 'blocked') : 'only in the Android app'}</dd>
          <dt className="text-soft">Exact times</dt><dd>{phone ? (phone.onTime() ? 'yes' : 'may be some minutes late') : '–'}</dd>
          <dt className="text-soft">Last lesson</dt><dd>{last ? last.toLocaleString() : 'none yet'}</dd>
          <dt className="text-soft">Next reminder</dt><dd>{plan.pushes[0] ? `${plan.pushes[0].at.replace('T', ' ')}: ${plan.pushes[0].text}` : settings.perDay ? 'none' : 'reminders are off'}</dd>
          <dt className="text-soft">Sent so far</dt><dd>{state.history.length}, followed by a lesson within 2 hours: {right}</dd>
        </dl>
        <h3 className="mt-3 text-lg font-extrabold">What works on this phone</h3>
        <ul className="font-semibold">
          {categories.filter((c) => state.history.some((h) => h.could[0] === c)).map((c) => (
            <li key={c}>{names[c]}: {Math.round(100 * advantage(state.history, state.lessons, (h) => h.could[0] === c, (h) => h.could.includes(c)))} points against the others</li>
          ))}
        </ul>
        {!state.history.length && <p className="font-semibold text-soft">Nothing learned yet.</p>}
        <h3 className="mt-3 text-lg font-extrabold">Last reminders</h3>
        <ul className="font-semibold">{state.history.slice(-8).reverse().map((h) => <li key={h.at}>{new Date(h.at).toLocaleString()} #{h.id} {worked(h, state.lessons) ? '✓' : ''}</li>)}</ul>
        {phone && <button type="button" className={`${small} mt-3`} onClick={() => phone.notifySettings()}>Android settings</button>}
      </section>

      {open === 'question' && <ReminderQuestion test onClose={() => setOpen(null)} />}
      {open && open !== 'question' && (
        <StorkNote note={{ mood: open, text: fill(messages[open === 'welcome' ? 117 : 9].text, { name: settings.name }) }} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}
