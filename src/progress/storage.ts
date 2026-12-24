import { sections } from '../content'
import { slotIds } from '../course'
import type { Exercise } from '../types'
import { advance, dailyGoals, freshState, MAX_MISTAKES, shift, streakGoals, type ProgressState } from './progress'

export const STORAGE_KEY = 'ahoj.progress.v2'
/** The untouched text of a damaged save, kept until the learner deletes it. */
export const ORIGINAL_KEY = 'ahoj.progress.original'
type Store = Pick<Storage, 'getItem' | 'setItem'>

/** The browser's storage, or nothing where it is blocked. */
function device(): Storage | undefined {
  try {
    return globalThis.localStorage
  } catch {
    return undefined
  }
}

function read(key: string, store: Store | undefined) {
  try {
    return store?.getItem(key) ?? null
  } catch {
    return null
  }
}

/** False when the browser refuses, for example because it is full. */
function write(key: string, text: string, store: Store | undefined) {
  try {
    store?.setItem(key, text)
    return !!store
  } catch {
    return false
  }
}

const strings = (v: unknown) => Array.isArray(v) && v.every(x => typeof x === 'string')
const count = (v: number) => Number.isSafeInteger(v) && v >= 0
const flag = (v: boolean) => typeof v === 'boolean'
const day = (v: string) => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && shift(v, 0) === v
const activeDay = ([d, xp]: [string, number]) => day(d) && (xp === -1 || count(xp))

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

/** What each saved field must look like. */
const checks: { [K in keyof ProgressState]: (v: ProgressState[K]) => boolean } = {
  xp: count, streak: count, best: count, gems: count, weekends: count, lessonsDone: count, perfectLessons: count,
  freezes: v => count(v) && v <= 2,
  boost: v => count(v) && v < 8640000000000000,
  lastDay: v => v === null || day(v),
  usedFreeze: flag,
  dailyGoal: v => dailyGoals.includes(v),
  streakGoal: v => v === null || streakGoals.includes(v),
  completed: strings,
  mistakes: v => Array.isArray(v) && v.every(exercise),
  days: v => typeof v === 'object' && !Array.isArray(v) && Object.entries(v).every(activeDay),
  today: t => day(t.day) && count(t.lessons) && strings(t.claimed) && [t.high, t.flawless, t.practice, t.morning, t.evening].every(flag),
  repair: r => r === null || (count(r.lost) && r.lost > 0 && day(r.firstMiss) && r.until === shift(r.firstMiss, 3)
    && [1,2,3].includes(r.lessonsLeft)),
}

/** A damaged list loses only its bad entries. */
const goodEntries: { [K in keyof ProgressState]?: (v: ProgressState[K]) => ProgressState[K] } = {
  completed: v => v.filter(id => typeof id === 'string'),
  mistakes: v => v.filter(e => attempt(() => exercise(e))),
  days: v => Object.fromEntries(Object.entries(v).filter(d => attempt(() => activeDay(d)))),
}

/** Damaged data can break a check itself; that counts as a no. */
function attempt<T>(ask: () => T): T | undefined {
  try {
    return ask()
  } catch {
    return undefined
  }
}

/** How many lessons each of a unit's two levels had until 0.3.0, in the order of that time: s1u1 to s1u16, s2u1 to s2u40, s3u1 to s3u32. */
const OLD_LESSONS = [
  4,5,4,4,4,5,6,6,6,5,7,7,5,5,6,5,
  9,4,6,9,4,7,9,6,4,7,6,9,5,6,7,4,7,5,6,5,9,5,6,4,4,6,5,5,4,5,5,7,5,8,4,6,6,4,6,4,
  7,6,7,6,4,9,9,6,6,6,4,4,6,7,8,9,7,5,10,5,4,4,4,4,4,4,4,9,4,8,8,5,
]

/**
 * Finished lessons under their current names. Until 0.3.0 a unit had five to seven numbered stops, such as s2u19-n1;
 * now they are named by what they are. Finished levels stay finished, and a won trophy keeps its whole unit finished,
 * also when the unit gets more lessons later.
 */
export function currentLessons(completed: string[]) {
  const done = new Set(completed.filter(id => !/-n\d+-\d+$/.test(id)))
  for (const unit of sections.flatMap(s => s.units)) {
    const [, section, n] = unit.id.match(/^s(\d)u(\d+)$/)!.map(Number)
    const number = [0, 16, 56][section - 1] + n // 1 to 88, in the old order
    const long = number > 3 && number % 3 === 0 // a chest between the levels, and another before the trophy
    const had = (stop: number, lesson: number) => completed.includes(`${unit.id}-n${stop}-${lesson}`)
    const won = had(number <= 3 ? 5 : long ? 7 : 6, 1) || done.has(`${unit.id}-trophy-1`)
    const levels = unit.nodes.filter(node => node.kind === 'level')
    const finished = won ? unit.nodes : levels.filter((_, i) => had(i && long ? 3 : i + 1, OLD_LESSONS[number - 1]))
    for (const id of finished.flatMap(slotIds)) done.add(id)
  }
  return [...done]
}

/**
 * Saved text (version 2, or the older version 1) as progress. Every good part is kept and a damaged one starts over,
 * in which case `intact` is false. Null when nothing in it is readable.
 */
function parse(text: string, version: 1 | 2, now: Date): { state: ProgressState; intact: boolean } | null {
  const saved = attempt(() => JSON.parse(text) as ProgressState & { v: number })
  if (saved?.v !== version) return null
  const fresh = freshState(now)
  const { v: _, ...s } = saved
  // Later versions add fields, so a missing one is not damage. These were always there.
  let intact = s.xp !== undefined && s.streak !== undefined && s.lastDay !== undefined && s.completed !== undefined

  function restore<K extends keyof ProgressState>(key: K) {
    if (s[key] === undefined) s[key] = fresh[key]
    else if (!attempt(() => checks[key](s[key]))) {
      s[key] = attempt(() => goodEntries[key]?.(s[key])) ?? fresh[key]
      intact = false
    }
  }
  for (const key of Object.keys(fresh) as (keyof ProgressState)[]) restore(key)
  if (s.streak && !s.lastDay) {
    s.streak = 0
    intact = false
  }
  if (s.perfectLessons > s.lessonsDone) {
    s.lessonsDone = s.perfectLessons
    intact = false
  }

  s.completed = currentLessons(s.completed)
  s.mistakes = s.mistakes.slice(0, MAX_MISTAKES)
  if (version === 1) {
    // v1 had consecutive lesson days but no itemized XP history.
    s.best = s.streak
    for (let i = 0; i < Math.min(s.streak, 35); i++) {
      const d = shift(s.lastDay!, -i)
      if (d >= shift(fresh.today.day, -34)) s.days[d] = 0
    }
  }
  return { state: advance(s, now), intact }
}

/** The progress saved on this device, or a fresh start. A damaged save is set aside whole before anything replaces it. */
export function load(now: Date, store: Store | undefined = device()): ProgressState {
  const raw = read(STORAGE_KEY, store)
  const text = raw ?? read('ahoj.progress.v1', store)
  if (!text) return freshState(now)
  const saved = parse(text, raw === null ? 1 : 2, now)
  // The longer text holds more progress, if this happens twice.
  if (!saved?.intact && text.length > (read(ORIGINAL_KEY, store)?.length ?? 0)) write(ORIGINAL_KEY, text, store)
  return saved?.state ?? freshState(now)
}

/** The text that is stored on the device, and in a backup file. */
export const serialize = (state: ProgressState) => JSON.stringify({ ...state, v: 2 })

/** A backup file's text as progress, or null when it is damaged or not an Ahoj backup. */
export function readBackup(text: string, now: Date) {
  const saved = parse(text, 2, now)
  return saved?.intact ? saved.state : null
}

/** False when the browser refuses (full, or private mode): progress then lasts until the window closes. */
export const save = (state: ProgressState, store: Store | undefined = device()) => write(STORAGE_KEY, serialize(state), store)

/**
 * One window's view of the progress. Several can be open, so every change starts from the newest save: a window that
 * was left open must never write its old state over lessons finished in another one.
 */
export function openProgress(now: Date, store: Store | undefined = device()) {
  let text = read(STORAGE_KEY, store) // the save as this window last read or wrote it
  let state = load(now, store)
  return {
    state: () => state,
    update(rule: (s: ProgressState, now: Date) => ProgressState, now: Date) {
      const saved = read(STORAGE_KEY, store)
      if (saved !== null && saved !== text) {
        text = saved
        state = load(now, store)
      }
      const before = state
      state = rule(before, now)
      const next = serialize(state)
      if (next !== text && save(state, store)) text = next
      return { before, state }
    },
  }
}

/** The text of a damaged save that was set aside, if there is one. */
export const readOriginal = () => read(ORIGINAL_KEY, device())
export const deleteOriginal = () => attempt(() => device()?.removeItem(ORIGINAL_KEY))
