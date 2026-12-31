// Reminder settings, what was sent and what worked. Kept apart from progress and never sent anywhere.
import { useSyncExternalStore } from 'react'
import { DAY, type Sent } from './choose'
import type { Group, Reason, ReminderSettings, Tone } from './plan'

export const REMINDERS_KEY = 'ahoj.reminders.v1'
const KEEP = 120 * DAY

export interface ReminderState {
  settings: ReminderSettings
  asked: boolean // the learner has answered "Shall I remind you?"
  lessons: number[] // when lessons were finished, oldest first
  history: Sent[]
  city: string
  greeted: string // the day of the last welcome back
}

const groups: Group[] = ['practice', 'streak', 'rewards', 'comeback']
const tones: Tone[] = ['gentle', 'playful', 'dramatic']
const reasons: Reason[] = ['travel', 'family', 'work', 'living', 'fun']

export const freshReminders = (): ReminderState => ({
  settings: {
    perDay: 0, tone: 'dramatic', groups: { practice: true, streak: true, rewards: true, comeback: true },
    lastMinute: false, changingIcon: true, name: '', reason: null, place: false,
  },
  asked: false, lessons: [], history: [], city: '', greeted: '',
})

type Unknown = Record<string, unknown>
const object = (v: unknown): Unknown => (v && typeof v === 'object' && !Array.isArray(v) ? v as Unknown : {})
const oneOf = <T,>(v: unknown, list: readonly T[], otherwise: T): T => (list.includes(v as T) ? v as T : otherwise)
const yes = (v: unknown, otherwise: boolean) => (typeof v === 'boolean' ? v : otherwise)
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '')
const time = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

/** Keeps whatever is sound and falls back to the start for the rest. */
export function parseReminders(raw: string | null): ReminderState {
  const out = freshReminders()
  let saved: Unknown
  try {
    saved = object(JSON.parse(raw ?? '{}'))
  } catch {
    return out
  }
  const s = object(saved.settings)
  const g = object(s.groups)
  out.settings = {
    perDay: oneOf(s.perDay, [0, 1, 2] as const, 0), tone: oneOf(s.tone, tones, 'dramatic'),
    groups: Object.fromEntries(groups.map((k) => [k, yes(g[k], true)])) as Record<Group, boolean>,
    lastMinute: yes(s.lastMinute, false), changingIcon: yes(s.changingIcon, true), name: text(s.name, 30),
    reason: oneOf(s.reason, [...reasons, null], null), place: yes(s.place, false),
  }
  out.asked = yes(saved.asked, false)
  if (Array.isArray(saved.lessons)) out.lessons = saved.lessons.filter(time)
  if (Array.isArray(saved.history)) {
    out.history = saved.history.map(object).filter((h) => time(h.at) && time(h.id) && typeof h.slot === 'string'
      && Array.isArray(h.could) && h.could.every((c) => typeof c === 'string')) as unknown as Sent[]
  }
  out.city = text(saved.city, 60)
  out.greeted = text(saved.greeted, 10)
  return out
}

function read() {
  try {
    return parseReminders(globalThis.localStorage?.getItem(REMINDERS_KEY) ?? null)
  } catch {
    return freshReminders()
  }
}

let current = read()
const listeners = new Set<() => void>()

export const getReminders = () => current

export function updateReminders(change: Partial<ReminderState>) {
  const old = Date.now() - KEEP
  current = { ...current, ...change }
  current.lessons = current.lessons.filter((t) => t > old)
  current.history = current.history.filter((h) => h.at > old)
  try {
    globalThis.localStorage?.setItem(REMINDERS_KEY, JSON.stringify(current))
  } catch {
    // Storage blocked: keep it until the app closes.
  }
  for (const listener of listeners) listener()
}

export const setReminders = (change: Partial<ReminderSettings>) =>
  updateReminders({ settings: { ...current.settings, ...change } })

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}
export const useReminders = () => useSyncExternalStore(subscribe, getReminders)
