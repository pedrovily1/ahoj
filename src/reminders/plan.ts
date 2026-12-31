// Plans the next days of reminders, widget pictures and app icons, as if no further lesson were done. A lesson makes a
// new plan, so nothing outdated is ever shown. Android only keeps the list and shows each item at its time.
import type { Progress } from '../types'
import { choose, COOLDOWN_DAYS, DAY, HOUR, type Sent } from './choose'
import { fill, messages, needs, titles, type Category, type Condition, type Message } from './messages'
import type { Mood } from './moods'

export type Tone = 'gentle' | 'playful' | 'dramatic'
export type Reason = 'travel' | 'family' | 'work' | 'living' | 'fun'
/** What can be turned off, and the notification channels in Android's own settings. */
export type Group = 'practice' | 'streak' | 'rewards' | 'comeback'
export type AppIcon = 'normal' | 'happy' | 'worried' | 'frozen' | 'sad' | 'asleep'
export const appIcons: AppIcon[] = ['happy', 'normal', 'worried', 'frozen', 'sad', 'asleep']

export interface ReminderSettings {
  perDay: 0 | 1 | 2
  tone: Tone
  groups: Record<Group, boolean>
  lastMinute: boolean // the emergency reminder shortly before midnight
  changingIcon: boolean
  name: string
  reason: Reason | null
  place: boolean // may look up the nearest town
}

/** What the course knows and `Progress` does not. */
export interface Facts {
  unit?: string // title of the unit being learned
  words: string[] // some Slovak words the learner knows
  city?: string
}

export type Outlook = Pick<Progress, 'streak' | 'streakStatus' | 'earnBack' | 'freezes' | 'gems' | 'dailyGoal' | 'calendar'
  | 'perfect' | 'boostUntil' | 'due' | 'achievements'>

export interface Push {
  at: string // local time, YYYY-MM-DDTHH:mm
  until: string // too late to show after this
  id: number
  slot: string
  could: Category[]
  group: Group
  title: string
  text: string
  mood: Mood
}
/** The widget and the app icon from this time on. */
export interface Look { at: string; mood: Mood; text: string; streak: number; icon: AppIcon }
export interface Plan { pushes: Push[]; looks: Look[] }

/** Times a reminder may come, besides 24 hours after the last lesson. */
export const SLOTS = {
  '08:00': { name: 'Morning opportunity', tone: 'Cheerful', mood: 'happy', from: ['friendly', 'rewards'] },
  '12:00': { name: 'Lunchtime opportunity', tone: 'Casual', mood: 'encouraging', from: ['friendly', 'passive'] },
  '17:00': { name: 'Previous practice time', tone: 'Friendly', mood: 'encouraging', from: ['friendly', 'streak', 'rewards', 'guilt', 'passive'] },
  '19:00': { name: 'No lesson completed', tone: 'Encouraging', mood: 'encouraging', from: ['friendly', 'streak', 'rewards', 'competition', 'friends'] },
  '21:00': { name: 'Streak endangered', tone: 'Concerned', mood: 'concerned', from: ['streak', 'guilt'] },
  '22:30': { name: 'Approaching deadline', tone: 'Urgent', mood: 'desperate', from: ['urgent'] },
  '23:30': { name: 'Final opportunity', tone: 'Dramatic', mood: 'desperate', from: ['urgent', 'dramatic'] },
  '00:00': { name: 'Streak status changes', tone: 'Consequences', mood: 'sad', from: [] },
} as const satisfies Record<string, { name: string; tone: string; mood: Mood; from: readonly Category[] }>
export type Slot = keyof typeof SLOTS

/** The days without a lesson, counted from the last one. */
export const DAYS: { day: number; state: string; mood: Mood; first: number; from: Category[] }[] = [
  { day: 1, state: 'Friendly', mood: 'happy', first: 111, from: [] },
  { day: 2, state: 'Concerned', mood: 'concerned', first: 112, from: ['guilt', 'away'] },
  { day: 3, state: 'Sad', mood: 'sad', first: 113, from: ['guilt', 'away'] },
  { day: 4, state: 'Disappointed', mood: 'disappointed', first: 114, from: ['passive', 'away'] },
  { day: 5, state: 'Dramatic', mood: 'desperate', first: 115, from: ['dramatic', 'away'] },
  { day: 6, state: 'Resigned', mood: 'giving-up', first: 116, from: ['away'] },
  { day: 7, state: 'Farewell', mood: 'giving-up', first: 117, from: ['away'] },
]
export const CUTOFF = 7

/** The widget through the day, until a lesson is done. */
export const WIDGET: { time: string; mood: Mood; text: string }[] = [
  { time: '07:00', mood: 'happy', text: 'Dobré ráno!' },
  { time: '10:00', mood: 'studying', text: 'Ready to learn?' },
  { time: '13:00', mood: 'watching', text: 'Still waiting…' },
  { time: '16:00', mood: 'concerned', text: 'Remember me?' },
  { time: '19:00', mood: 'nervous', text: 'Tik-tak, tik-tak…' },
  { time: '21:00', mood: 'crying', text: 'One lesson. Prosím!' },
  { time: '22:00', mood: 'angry', text: 'VÁŽNE? Seriously?' },
  { time: '23:00', mood: 'panicking', text: 'SAVE YOUR STREAK!' },
]
export const WIDGET_DONE = { mood: 'relaxed' as Mood, text: 'Super! See you tomorrow.' }
export const WIDGET_NIGHT = { mood: 'silent' as Mood, text: 'Dobrú noc!' }
const WIDGET_AWAY = { mood: 'silent' as Mood, text: 'Come back anytime. Ahoj!' }

export const QUIET = { from: 23, to: 8 }

const TONES: Record<Tone, Category[]> = {
  gentle: ['friendly', 'streak', 'rewards', 'away', 'competition', 'friends'],
  playful: ['friendly', 'streak', 'rewards', 'away', 'competition', 'friends', 'guilt', 'passive'],
  dramatic: ['friendly', 'streak', 'rewards', 'away', 'competition', 'friends', 'guilt', 'passive', 'urgent', 'dramatic'],
}

const MILESTONES = [7, 14, 30, 50, 100, 200, 365]
const pad = (n: number) => String(n).padStart(2, '0')
export const stamp = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
const onDay = (day: Date, offset: number, time: string) => {
  const [h, m] = time.split(':').map(Number)
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() + offset, h, m)
}
const daysApart = (a: Date, b: Date) => Math.round((onDay(b, 0, '12:00').getTime() - onDay(a, 0, '12:00').getTime()) / DAY)

export interface Moment {
  at: Date
  away: number // days since the last lesson
  view: Outlook
  facts: Facts
  settings: ReminderSettings
  final?: boolean // the emergency reminder
}

/** Everything that is true at that moment, and every value a text may use. */
export function describe({ at, away, view, facts, settings, final }: Moment) {
  const hour = at.getHours()
  const month = at.getMonth() + 1
  const weekday = at.getDay()
  const alive = view.streakStatus === 'at-risk' && view.streak > 0
  const goal = MILESTONES.find((m) => m > view.streak)
  const left = goal && goal - view.streak
  const yesterday = view.calendar[view.calendar.length - 2]?.status
  const minutes = (onDay(at, 1, '00:00').getTime() - at.getTime()) / 60000
  const lessons = view.earnBack?.lessonsLeft
  const sage = view.achievements.find((a) => a.id === 'sage')
  const xpLeft = sage && sage.goal - sage.progress
  const early = hour >= 6 && hour < 12
  const owl = hour >= 18
  const facts_: Partial<Record<Condition, boolean>> = {
    morning: hour < 12, midday: hour >= 11 && hour < 14, evening: hour >= 18,
    mon: weekday === 1, wed: weekday === 3, fri: weekday === 5, sat: weekday === 6, sun: weekday === 0, weekend: weekday % 6 === 0,
    winter: month === 12 || month <= 2, spring: month >= 3 && month <= 5, summer: month >= 6 && month <= 8, autumn: month >= 9 && month <= 11,
    loss: alive && view.freezes === 0,
    milestone: alive && left === 1,
    young: alive && view.streak < 7, s7: alive && view.streak >= 7, s30: alive && view.streak >= 30, s100: alive && view.streak >= 100,
    perfect: alive && view.perfect, frozen: alive && yesterday === 'frozen',
    repair: !!view.earnBack, lastrepair: !!view.earnBack && daysApart(at, new Date(view.earnBack.until)) === 1,
    early, owl, chest: early || owl,
    boost: view.gems >= 100, boosting: !!view.boostUntil, freezable: view.gems >= 200 && view.freezes < 2, fewfreezes: view.freezes < 2,
    final, m30: final && minutes === 30, m15: final && minutes === 15, m5: final && minutes === 5,
    d2: away === 2, d3: away === 3, d4: away === 4, d5: away === 5, d6: away === 6, d7: away === 7,
    gone: away >= 2, long: away >= 3,
    ...(settings.reason && { [settings.reason]: true }),
  }
  const values: Record<string, string | number | undefined> = {
    name: settings.name.trim(),
    streak: alive && view.streak >= 2 ? view.streak : undefined,
    next: alive ? view.streak + 1 : undefined,
    goal: alive ? goal : undefined,
    left: alive && left && left >= 2 && left <= 20 ? left : undefined,
    lessons: lessons && (lessons === 1 ? 'one lesson' : `${lessons} lessons`),
    unit: facts.unit && `“${facts.unit}”`,
    word: facts.words.length ? facts.words[daysApart(new Date(2026, 0, 1), at) % facts.words.length] : undefined,
    city: facts.city ?? 'Banská Bystrica',
    due: view.due.length >= 2 ? view.due.length : undefined,
    days: away, gems: view.gems >= 2 ? view.gems : undefined, goalXp: view.dailyGoal,
    xpLeft: xpLeft && xpLeft >= 2 && xpLeft <= 60 ? xpLeft : undefined,
    weekday: at.toLocaleDateString('en', { weekday: 'long' }),
  }
  return { facts: facts_, values }
}

/** Why a message can't be sent now; empty when it can. */
export function missing(m: Message, { facts, values }: ReturnType<typeof describe>): string[] {
  const lacking: string[] = m.when.filter((c) => !facts[c])
  // A streak message without conditions still speaks of a living streak.
  if ((m.category === 'streak' || m.category === 'urgent') && !m.when.some((c) => c === 'repair' || c === 'lastrepair') && !values.next)
    lacking.push('streak')
  return [...lacking, ...needs(m.text).filter((key) => values[key] === undefined && !lacking.includes(key))]
}

export function groupOf(category: Category, away: number): Group {
  if (category === 'streak' || category === 'urgent') return 'streak'
  if (away >= 2) return 'comeback'
  return category === 'rewards' ? 'rewards' : 'practice'
}

const quiet = (d: Date) => d.getHours() >= QUIET.from || d.getHours() < QUIET.to

/** Phones may deliver late: at most 2 hours, not into the quiet hours, and not once the text is no longer true. */
function latest(at: Date, { when }: Message, final = false): Date {
  const limits = [at.getTime() + 2 * HOUR, onDay(at, 0, final ? '23:59' : '23:00').getTime()]
  if (when.some((c) => c === 'm30' || c === 'm15' || c === 'm5')) limits.push(at.getTime() + 2 * 60000)
  if (at.getHours() < 12 && when.some((c) => c === 'early' || c === 'chest' || c === 'morning')) limits.push(onDay(at, 0, '12:00').getTime())
  return new Date(Math.min(...limits))
}

/** The category's own feeling where it is stronger than the hour's. */
function moodOf(category: Category, otherwise: Mood, away: number): Mood {
  if (category === 'passive' && away < 2) return 'disappointed'
  if (category === 'guilt' && away < 2) return 'concerned'
  return otherwise
}

export interface PlanInput {
  now: Date
  last: Date | null // the last finished lesson
  outlook(at: Date): Outlook
  settings: ReminderSettings
  facts: Facts
  history: Sent[]
  lessons: number[] // when lessons were finished lately
  random?: () => number
}

export function makePlan(input: PlanInput): Plan {
  return { pushes: planPushes(input), looks: planLooks(input) }
}

function planPushes({ now, last, outlook, settings, facts, history, lessons, random = Math.random }: PlanInput): Push[] {
  if (!last || !settings.perDay) return []
  const pushes: Push[] = []
  const sent = [...history]

  function add(at: Date, slot: Slot | '+24h', from: readonly Category[], mood: Mood, opts: { away: number; first?: number; final?: boolean; when?: Condition }) {
    if (at <= now) return false
    const moment = describe({ at, away: opts.away, view: outlook(at), facts, settings, final: opts.final })
    const allowed = (m: Message) => settings.groups[groupOf(m.category, opts.away)]
      // The last-minute reminder was asked for, whatever the tone.
      && (opts.final ? m.category === 'urgent' || settings.tone === 'dramatic' : TONES[settings.tone].includes(m.category))
      && from.includes(m.category) && (!opts.when || m.when.includes(opts.when)) && !missing(m, moment).length
      // The days away have their own messages. Day 7 only says goodbye.
      && (opts.away < CUTOFF || m.when.includes('d7'))
    const pool = messages.filter(allowed)
    const own = pool.find((m) => m.id === opts.first && !sent.some((s) => s.id === m.id && at.getTime() - s.at < COOLDOWN_DAYS * DAY))
    const choice = own ? { message: own, could: [own.category] } : choose(pool, at.getTime(), sent, lessons, random)
    if (!choice) return false
    const { message, could } = choice
    sent.push({ at: at.getTime(), id: message.id, slot, could })
    pushes.push({
      at: stamp(at), until: stamp(latest(at, message, opts.final)), id: message.id, slot, could, group: groupOf(message.category, opts.away), title: titles[message.category],
      text: fill(message.text, moment.values), mood: message.when.includes('frozen') ? 'frozen' : moodOf(message.category, mood, opts.away),
    })
    return true
  }

  for (const { day: away, mood, first, from } of DAYS) {
    // 24 hours after the last lesson, and at the same time on the days after. Never in the quiet hours.
    let at = onDay(last, away, `${last.getHours()}:${last.getMinutes()}`)
    if (quiet(at)) at = onDay(last, away, '08:00')
    const done = add(at, '+24h', away === 1 ? SLOTS['17:00'].from : from, mood, { away, first: away === 1 ? undefined : first })

    if (settings.perDay === 2 && done && away < CUTOFF) {
      const far = (slot: Slot) => Math.abs(onDay(last, away, slot).getTime() - at.getTime()) >= 2 * HOUR
      const options = (['08:00', '12:00', '19:00', '21:00', '22:30'] as Slot[]).filter(far)
      for (const slot of rankSlots(options, { away, outlook, last, sent, lessons, random })) {
        const view = outlook(onDay(last, away, slot))
        const saveable = view.streakStatus === 'at-risk' || view.streakStatus === 'repairable'
        if (away >= 2 && !(saveable && slot >= '19:00')) continue
        // On the days away the second one is only about the streak.
        if (add(onDay(last, away, slot), slot, away >= 2 ? ['streak'] : SLOTS[slot].from, SLOTS[slot].mood, { away })) break
      }
    }

    if (settings.lastMinute && settings.groups.streak) {
      const night = onDay(last, away, '23:30')
      const view = outlook(night)
      if (view.streakStatus === 'at-risk' && view.streak > 0 && view.freezes === 0) {
        const r = random()
        const rested = (id: number) => !sent.some((s) => s.id === id && night.getTime() - s.at < COOLDOWN_DAYS * DAY)
        const [time, when] = r < 0.1 && rested(48) ? ['23:45', 'm15'] as const
          : r > 0.9 && rested(50) ? ['23:55', 'm5'] as const : ['23:30', undefined] as const
        add(onDay(last, away, time), '23:30', SLOTS['23:30'].from, 'desperate', { away, final: true, when })
      }
    }
  }
  return pushes.sort((a, b) => a.at.localeCompare(b.at))
}

/** The best times first. The evening counts most while a streak is at stake; this phone's own results shift that. */
function rankSlots(slots: Slot[], { away, outlook, last, sent, lessons, random }:
  Pick<PlanInput, 'outlook' | 'lessons'> & { away: number; last: Date; sent: Sent[]; random: () => number }) {
  const score = (slot: Slot) => {
    const view = outlook(onDay(last, away, slot))
    const atStake = view.streakStatus === 'at-risk' && view.streak > 0
    const base = { '08:00': 1, '12:00': 1, '19:00': 2, '21:00': atStake ? 4 : 1, '22:30': atStake && view.freezes === 0 ? 2 : 0.2 }[slot as '08:00'] ?? 0
    const tries = sent.filter((s) => s.slot === slot)
    const good = tries.filter((s) => lessons.some((t) => t >= s.at && t <= s.at + 2 * HOUR)).length
    return base * ((good + 1) / (tries.length + 2)) * 2 * (0.5 + random())
  }
  return slots.map((slot) => ({ slot, score: score(slot) })).sort((a, b) => b.score - a.score).map((s) => s.slot)
}

/** How the app icon looks at a moment. */
export function iconFor(at: Date, away: number, view: Outlook): AppIcon {
  if (view.streakStatus === 'extended') return 'happy'
  if (away > CUTOFF) return 'asleep'
  if (view.streakStatus === 'at-risk') {
    if (at.getHours() >= 21) return 'worried'
    return view.calendar[view.calendar.length - 2]?.status === 'frozen' ? 'frozen' : 'normal'
  }
  return away >= 2 ? 'sad' : 'normal'
}

export function lookAt(at: Date, last: Date | null, view: Outlook, changingIcon = true): Look {
  const away = last ? daysApart(last, at) : 0
  const time = `${pad(at.getHours())}:${pad(at.getMinutes())}`
  const state = view.streakStatus === 'extended' ? WIDGET_DONE : away > CUTOFF ? WIDGET_AWAY
    : WIDGET.findLast((w) => w.time <= time) ?? WIDGET_NIGHT
  // Without a streak there is none to save.
  const text = state.mood === 'panicking' && !view.streak ? 'One lesson before polnoc?' : state.text
  return { at: stamp(at), mood: state.mood, text, streak: view.streak, icon: changingIcon ? iconFor(at, away, view) : 'normal' }
}

function planLooks({ now, last, outlook, settings }: PlanInput): Look[] {
  const looks = [lookAt(now, last, outlook(now), settings.changingIcon)]
  const times = ['00:00', ...WIDGET.map((w) => w.time)]
  for (let day = 0; day <= CUTOFF + 1; day++) {
    for (const time of times) {
      const at = onDay(now, day, time)
      if (at <= now) continue
      const look = lookAt(at, last, outlook(at), settings.changingIcon)
      const before = looks[looks.length - 1]
      if (look.mood !== before.mood || look.text !== before.text || look.streak !== before.streak || look.icon !== before.icon) looks.push(look)
    }
  }
  return looks
}
