import { useState } from 'react'
import { device } from '../reminders'
import type { Group, Reason, Tone } from '../reminders/plan'
import { setReminders, updateReminders, useReminders } from '../reminders/store'
import { nearestTown } from '../reminders/towns'
import { bigKey, paint } from './colors'
import { MoodStork } from './MoodStork'
import { Choice, PageHeading, Toggle } from './Toggle'

const TONES: { value: Tone; text: string; detail: string }[] = [
  { value: 'gentle', text: 'Gentle', detail: 'Only friendly words, your streak and rewards.' },
  { value: 'playful', text: 'Playful', detail: 'Also a little guilt and cheek.' },
  { value: 'dramatic', text: 'Dramatic', detail: 'The full stork: guilt, sirens and tears.' },
]
const GROUPS: { id: Group; title: string; detail: string }[] = [
  { id: 'practice', title: 'Daily practice', detail: 'Around the time you learned the day before.' },
  { id: 'streak', title: 'Your streak', detail: 'When it is in danger, frozen or can be won back.' },
  { id: 'rewards', title: 'Chests and quests', detail: 'When there is something to earn.' },
  { id: 'comeback', title: 'After days away', detail: 'Once a day for a week, then silence.' },
]
const REASONS: { value: Reason | ''; text: string }[] = [
  { value: 'travel', text: 'Travel' }, { value: 'family', text: 'Family' }, { value: 'work', text: 'Work' },
  { value: 'living', text: 'I live there' }, { value: 'fun', text: 'Fun' }, { value: '', text: 'No answer' },
]
const card = 'rounded-3xl border-2 border-line'

export function RemindersScreen({ onBack }: { onBack(): void }) {
  const { settings: s, city } = useReminders()
  const phone = device()
  const [allowed, setAllowed] = useState(() => phone?.mayNotify() ?? true)
  const [message, setMessage] = useState('')

  async function pickCount(perDay: 0 | 1 | 2) {
    setReminders({ perDay })
    updateReminders({ asked: true })
    if (perDay) setAllowed(await phone?.askNotify() ?? true)
  }
  async function findTown(on: boolean) {
    setMessage('')
    setReminders({ place: on })
    if (!on) return updateReminders({ city: '' })
    const at = await phone?.askPlace()
    const town = at && nearestTown(...at)
    updateReminders({ city: town ?? '' })
    if (!town) {
      setReminders({ place: false })
      setMessage(at ? 'You seem to be outside Slovakia, so no town was saved.' : 'Your phone did not share a location.')
    }
  }

  return (
    <div className="space-y-6 px-4 py-5">
      <PageHeading title="Reminders" onBack={onBack} />
      <section className={`${card} p-4`}>
        <h2 className="mb-2 text-2xl font-extrabold">How often</h2>
        <Choice label="Reminders a day" value={s.perDay} onPick={(v) => void pickCount(v)}
          options={[{ value: 0, text: 'Off' }, { value: 1, text: 'Once a day' }, { value: 2, text: 'Up to twice' }] as const} />
        <p className="mt-2 text-[15px] font-semibold leading-snug text-soft">24 hours after your last lesson, never between 23:00 and 8:00, and only until your lesson is done.</p>
        {!!s.perDay && !allowed && (
          <div className="mt-3 rounded-2xl bg-[#fff0c2] p-3 font-semibold">
            <p>Android blocks notifications for Ahoj.</p>
            <button type="button" className="mt-1 font-display text-lg font-bold text-sky-deep" onClick={() => phone?.notifySettings()}>Open settings</button>
          </div>
        )}
      </section>

      {!!s.perDay && (
        <>
          <section className={`${card} p-4`}>
            <h2 className="mb-2 text-2xl font-extrabold">The stork's mood</h2>
            <Choice label="Tone" options={TONES} value={s.tone} onPick={(tone) => setReminders({ tone })} />
            <div className="mt-2 flex items-center gap-3">
              <MoodStork mood={s.tone === 'gentle' ? 'happy' : s.tone === 'playful' ? 'disappointed' : 'desperate'} className="h-24 shrink-0" />
              <p className="font-semibold leading-snug text-soft">{TONES.find((t) => t.value === s.tone)!.detail}</p>
            </div>
          </section>
          <section aria-label="What to remind about" className={`${card} divide-y-2 divide-line`}>
            {GROUPS.map((g) => (
              <Toggle key={g.id} title={g.title} detail={g.detail} on={s.groups[g.id]} onChange={(on) => setReminders({ groups: { ...s.groups, [g.id]: on } })} />
            ))}
            <Toggle title="Last-minute rescue" detail="One more at 23:30, only when your streak would end at midnight."
              on={s.lastMinute} onChange={(on) => {
                setReminders({ lastMinute: on })
                if (on && phone && !phone.onTime()) phone.askOnTime()
              }} />
          </section>
        </>
      )}

      <section aria-label="App icon and widget" className={`${card} divide-y-2 divide-line`}>
        <Toggle title="Changing app icon" detail="It follows your streak. Some phones move the icon when it changes."
          on={s.changingIcon} onChange={(changingIcon) => setReminders({ changingIcon })} />
        <div className="p-4">
          <h2 className="font-display text-xl font-bold leading-tight">Home screen widget</h2>
          <p className="mb-3 text-[15px] font-semibold leading-snug text-soft">Your stork and your streak, without opening the app.</p>
          <button type="button" className={bigKey} style={paint('sky')} onClick={() => {
            if (!phone?.addWidget()) setMessage('Hold your home screen, choose Widgets and look for Ahoj.')
          }}>Add the widget</button>
        </div>
      </section>

      <section className={`${card} space-y-4 p-4`}>
        <div>
          <h2 className="text-2xl font-extrabold">About you</h2>
          <p className="text-[15px] font-semibold leading-snug text-soft">Optional. It makes the messages personal and never leaves this phone.</p>
        </div>
        <label className="block font-display text-lg font-bold">Your name
          <input value={s.name} maxLength={30} autoComplete="given-name" onChange={(e) => setReminders({ name: e.target.value })}
            className="mt-1 w-full rounded-2xl border-2 border-line px-4 py-3 text-lg font-semibold" />
        </label>
        <div>
          <p className="mb-1 font-display text-lg font-bold">Why Slovak?</p>
          <Choice label="Why Slovak?" options={REASONS} value={s.reason ?? ''} onPick={(r) => setReminders({ reason: r || null })} />
        </div>
        <div className="-mx-4 -mb-4 border-t-2 border-line">
          <Toggle title="Nearest town" detail={city ? `The stork may mention ${city}.` : 'Uses your rough location once, only on this phone.'} on={s.place} onChange={(on) => void findTown(on)} />
        </div>
      </section>
      {message && <p role="status" className="rounded-2xl bg-[#fff0c2] p-4 font-semibold">{message}</p>}
    </div>
  )
}
