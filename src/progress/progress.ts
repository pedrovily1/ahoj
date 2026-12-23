// Pure progress logic: reducer, streak rules, persistence. No React here.
import type { Exercise, LessonResult } from '../types'

export interface ProgressState {
  xp: number
  streak: number
  completed: string[]
  lastDay: string | null // YYYY-MM-DD local, last day a lesson was finished
  mistakes: Exercise[] // most recent first, unique, capped at MAX_MISTAKES
}

export const MAX_MISTAKES = 50
export const CHEST_XP = 20

export const STORAGE_KEY = 'ahoj.progress.v1'
const VERSION = 1

export const freshState = (): ProgressState => ({ xp: 0, streak: 0, completed: [], lastDay: null, mistakes: [] })

/** Local calendar date as YYYY-MM-DD. */
export function localDay(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

/** The day before a YYYY-MM-DD date (UTC math, so no DST surprises). */
export function dayBefore(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10)
}

export function applyResult(state: ProgressState, result: LessonResult, today: string): ProgressState {
  const perfect = result.total > 0 && result.correct === result.total
  const xp = state.xp + 10 + result.correct + (perfect ? 5 : 0)
  const streak =
    state.lastDay === today ? state.streak : state.lastDay === dayBefore(today) ? state.streak + 1 : 1
  const completed = state.completed.includes(result.lessonId)
    ? state.completed
    : [...state.completed, result.lessonId]
  return { xp, streak, completed, lastDay: today, mistakes: mergeMistakes(result.mistakes ?? [], state.mistakes) }
}

/** Newest first, no duplicates, capped. */
function mergeMistakes(fresh: Exercise[], old: Exercise[]): Exercise[] {
  const seen = new Set<string>()
  return [...fresh, ...old]
    .filter((e) => {
      const k = JSON.stringify(e)
      return seen.has(k) ? false : (seen.add(k), true)
    })
    .slice(0, MAX_MISTAKES)
}

/** Opening a chest completes its slot once and awards CHEST_XP; it does not touch the streak. */
export function applyChest(state: ProgressState, slotId: string): ProgressState {
  if (state.completed.includes(slotId)) return state
  return { ...state, xp: state.xp + CHEST_XP, completed: [...state.completed, slotId] }
}

/** Streak to show: 0 once a whole day has been missed. */
export function currentStreak(state: ProgressState, today: string): number {
  return state.lastDay === today || state.lastDay === dayBefore(today) ? state.streak : 0
}

export function isUnlocked(lessonId: string, orderedLessonIds: string[], completed: string[]): boolean {
  const i = orderedLessonIds.indexOf(lessonId)
  if (i === 0) return true
  return i > 0 && completed.includes(orderedLessonIds[i - 1])
}

type Store = Pick<Storage, 'getItem' | 'setItem'>

const defaultStore = (): Store | undefined => {
  try {
    return globalThis.localStorage
  } catch {
    return undefined // access itself can throw (e.g. blocked storage)
  }
}

const isDay = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)
const isCount = (v: unknown) => typeof v === 'number' && Number.isInteger(v) && v >= 0

export function load(store: Store | undefined = defaultStore()): ProgressState {
  try {
    const d = JSON.parse(store?.getItem(STORAGE_KEY) ?? 'null')
    if (
      d?.v === VERSION &&
      isCount(d.xp) &&
      isCount(d.streak) &&
      Array.isArray(d.completed) &&
      d.completed.every((id: unknown) => typeof id === 'string') &&
      (d.lastDay === null || isDay(d.lastDay))
    ) {
      const mistakes = Array.isArray(d.mistakes) ? d.mistakes.filter((e: unknown) => typeof (e as Exercise)?.kind === 'string') : []
      return { xp: d.xp, streak: d.streak, completed: [...new Set<string>(d.completed)], lastDay: d.lastDay, mistakes }
    }
  } catch {
    // corrupt JSON or storage error: fall through to fresh state
  }
  return freshState()
}

export function save(state: ProgressState, store: Store | undefined = defaultStore()): void {
  try {
    store?.setItem(STORAGE_KEY, JSON.stringify({ v: VERSION, ...state }))
  } catch {
    // quota/private mode: progress stays in memory for this session
  }
}
