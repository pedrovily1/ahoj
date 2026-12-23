import type { Exercise } from '../types'
import { advance, dailyGoals, freshState, MAX_MISTAKES, shift, streakGoals, type ProgressState } from './progress'

export const STORAGE_KEY = 'ahoj.progress.v2'
type Store = Pick<Storage, 'getItem' | 'setItem'>

const strings = (v: unknown) => Array.isArray(v) && v.every(x => typeof x === 'string')
const count = (v: number) => Number.isSafeInteger(v) && v >= 0
const day = (v: string) => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && shift(v, 0) === v

function exercise(e: Exercise) {
  switch (e.kind) {
    case 'choice': return typeof e.prompt === 'string' && strings(e.choices) && count(e.answer) && e.answer < e.choices.length
    case 'match': return Array.isArray(e.pairs) && e.pairs.length > 0 && e.pairs.every(p => strings(p) && p.length === 2)
    case 'translate': return typeof e.prompt === 'string' && ['sk','en'].includes(e.from) && strings(e.answers) && e.answers.length > 0
    case 'listen': return typeof e.sk === 'string' && strings(e.answers) && e.answers.length > 0
    case 'speak': return typeof e.sk === 'string' && typeof e.en === 'string'
    default: return false
  }
}

function valid(s: ProgressState) {
  const t = s.today
  const r = s.repair
  return [s.best, s.lessonsDone, s.perfectLessons, s.weekends, s.gems, s.freezes, s.boost, t.lessons].every(count)
    && s.freezes <= 2 && s.boost < 8640000000000000 && s.perfectLessons <= s.lessonsDone
    && dailyGoals.includes(s.dailyGoal) && (s.streakGoal === null || streakGoals.includes(s.streakGoal))
    && day(t.day) && strings(t.claimed)
    && [s.usedFreeze,t.high,t.flawless,t.practice,t.morning,t.evening].every(x => typeof x === 'boolean')
    && typeof s.days === 'object' && !Array.isArray(s.days)
    && Object.entries(s.days).every(([d,xp]) => day(d) && (xp === -1 || count(xp)))
    && (r === null || (count(r.lost) && r.lost > 0 && day(r.firstMiss) && r.until === shift(r.firstMiss, 3)
      && [1,2,3].includes(r.lessonsLeft)))
}

/** Saved text (version 2, or the older version 1) as progress, or null when it is damaged or not ours. */
function parse(text: string, version: 1 | 2, now: Date): ProgressState | null {
  const fresh = freshState(now)
  try {
    const { v, ...s } = JSON.parse(text)
    if (v !== version || !count(s.xp) || !count(s.streak) || !strings(s.completed)
      || !(s.lastDay === null ? !s.streak : day(s.lastDay))) return null
    if (v === 1) s.mistakes ??= []
    if (!Array.isArray(s.mistakes) || !s.mistakes.every(exercise)) return null
    s.completed = [...new Set(s.completed)]
    s.mistakes = s.mistakes.slice(0, MAX_MISTAKES)
    if (v === 2) return valid(s as ProgressState) ? advance(s as ProgressState, now) : null
    const { xp, streak, lastDay, completed, mistakes } = s
    // v1 had consecutive lesson days but no itemized XP history.
    const migrated = { ...fresh, xp, streak, lastDay, completed, mistakes, best: streak }
    for (let i = 0; i < Math.min(streak, 35); i++) {
      const d = shift(lastDay, -i)
      if (d >= shift(fresh.today.day, -34)) migrated.days[d] = 0
    }
    return advance(migrated, now)
  } catch {
    return null
  }
}

export function load(now: Date, store?: Store): ProgressState {
  try {
    store ??= globalThis.localStorage
    const raw = store?.getItem(STORAGE_KEY)
    const saved = raw == null ? parse(store?.getItem('ahoj.progress.v1') ?? '', 1, now) : parse(raw, 2, now)
    if (saved) return saved
  } catch {
    // Storage blocked: start fresh.
  }
  return freshState(now)
}

/** The text that is stored on the device, and in a backup file. */
export const serialize = (state: ProgressState) => JSON.stringify({ ...state, v: 2 })

/** A backup file's text as progress, or null when it is not an Ahoj backup. */
export const readBackup = (text: string, now: Date) => parse(text, 2, now)

export function save(state: ProgressState, store?: Store) {
  try {
    (store ?? globalThis.localStorage)?.setItem(STORAGE_KEY, serialize(state))
  } catch {
    // Quota or private mode: keep progress in memory.
  }
}
