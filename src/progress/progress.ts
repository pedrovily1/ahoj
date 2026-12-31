import { REVIEW_ID } from '../course'
import type { Achievement, LessonResult, Progress, Quest, ShopItem, TimedChest, WordPlan } from '../types'

/** Days until a word comes back, by how often it was remembered in time. */
export const INTERVALS = [1, 3, 7, 16, 35, 90]
const milestones = [7, 14, 30, 50, 100, 200, 365]
export const dailyGoals = [10, 20, 30, 50]
export const streakGoals = [7, 14, 30]

export function localDay(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}

// Shift calendar labels in UTC so daylight saving never changes the day count.
export function shift(day: string, days: number) {
  return new Date(Date.parse(day) + days * 86400000).toISOString().slice(0, 10)
}

function localTime(date: Date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, -1)
}

function daily(day: string) {
  return { day, lessons: 0, high: false, flawless: false, practice: false,
    claimed: [] as string[], morning: false, evening: false }
}

export function freshState(now: Date) {
  return {
    xp: 0, streak: 0, best: 0, lastDay: null as string | null, usedFreeze: false,
    repair: null as { lost: number; firstMiss: string; until: string; lessonsLeft: number } | null,
    completed: [] as string[], words: {} as Record<string, WordPlan>, wordsAdded: true,
    days: {} as Record<string, number>, // XP per active day, -1 for a freeze
    today: daily(localDay(now)), freezes: 1, gems: 0, boost: 0,
    dailyGoal: 20, streakGoal: null as number | null,
    lessonsDone: 0, perfectLessons: 0, weekends: 0,
  }
}
export type ProgressState = ReturnType<typeof freshState>

export function advance(state: ProgressState, now: Date): ProgressState {
  const day = localDay(now)
  const s = { ...state }
  if (s.boost <= now.getTime()) s.boost = 0
  if (s.today.day !== day) {
    s.today = daily(day)
    const start = shift(day, -34)
    s.days = Object.fromEntries(Object.entries(s.days).filter(([d]) => d >= start))
  }
  if (s.repair && day >= s.repair.until) s.repair = null
  if (!s.lastDay || !s.streak) return s
  let missed = shift(s.lastDay, 1)
  if (missed >= day) return s
  s.days = { ...s.days }
  while (missed < day && s.freezes) {
    s.freezes--
    s.usedFreeze = true
    if (missed >= shift(day, -34)) s.days[missed] = -1
    s.lastDay = missed
    missed = shift(missed, 1)
  }
  if (missed < day) {
    // Loss occurs at midnight after the first uncovered day.
    const until = shift(missed, 3)
    s.repair = day < until ? { lost: s.streak, firstMiss: missed, until, lessonsLeft: 3 } : null
    s.streak = 0
    s.usedFreeze = false
  }
  return s
}

export function setGoal(state: ProgressState, key: 'dailyGoal' | 'streakGoal', value: number, now: Date) {
  const s = advance(state, now)
  const allowed = key === 'dailyGoal' ? dailyGoals : streakGoals
  if (allowed.includes(value)) s[key] = value
  return s
}

function grantFreeze(s: ProgressState) {
  s.freezes = Math.min(2, s.freezes + 1)
}

export function applyResult(state: ProgressState, result: LessonResult, now: Date, practice = false) {
  const s = advance(state, now)
  const day = s.today.day
  const first = s.lastDay !== day
  const perfect = result.total > 0 && result.correct === result.total
  const xp = (10 + result.correct + (perfect ? 5 : 0)) * (s.boost ? 2 : 1)
  s.xp += xp
  s.days = { ...s.days, [day]: (s.days[day] ?? 0) + xp }
  s.lessonsDone++
  if (perfect) s.perfectLessons++
  if (first) {
    if (now.getDay() === 0 && s.days[shift(day, -1)] >= 0) s.weekends++
    s.streak++
    s.lastDay = day
  }
  if (s.repair) s.repair = { ...s.repair, lessonsLeft: s.repair.lessonsLeft - 1 }
  const previous = s.repair?.lost ?? state.streak
  if (s.repair?.lessonsLeft === 0) {
    for (let d = s.repair.firstMiss; d < day; d = shift(d, 1)) s.days[d] ??= -1
    s.streak += s.repair.lost
    s.usedFreeze = true
    s.repair = null
  }
  s.best = Math.max(s.best, s.streak)
  for (const milestone of milestones) {
    if (previous < milestone && milestone <= s.streak) {
      s.gems += Math.ceil(milestone / 2)
      grantFreeze(s)
    }
  }
  if (result.lessonId !== REVIEW_ID && !s.completed.includes(result.lessonId)) s.completed = [...s.completed, result.lessonId]
  s.words = { ...s.words }
  for (const [key, right] of Object.entries(result.words)) s.words[key] = plan(s.words[key], right, day)

  const t = s.today = { ...s.today }
  t.lessons++
  t.high ||= result.total > 0 && result.correct >= 0.85 * result.total // one mistake in a full lesson
  t.flawless ||= perfect
  t.practice ||= practice
  const hour = now.getHours()
  t.morning ||= hour >= 6 && hour < 12
  t.evening ||= hour >= 18
  return s
}

function hash(key: string) {
  let value = 0
  for (const c of key) value = (value * 31 + c.charCodeAt(0)) >>> 0
  return value
}

/** Right when due: the next, longer wait. Right too early changes nothing, so cramming can't push words away. */
function plan(old: WordPlan | undefined, right: boolean, today: string): WordPlan {
  if (old && right && old.due > today) return old
  const step = old && right ? Math.min(old.step + 1, INTERVALS.length - 1) : 0
  return { step, due: shift(today, INTERVALS[step]) }
}

/** The words of lessons finished before words were tracked. Spread over two weeks, so they don't all come at once. */
export function addWords(state: ProgressState, keys: string[], now: Date) {
  const s = advance(state, now)
  const missing = [...new Set(keys)].filter(key => !(key in s.words))
  const added = missing.map((key, i) => [key, { step: 1, due: shift(s.today.day, i % 14) }])
  return { ...s, words: { ...s.words, ...Object.fromEntries(added) }, wordsAdded: true }
}

/** Words that no lesson has any more, after the course changed, must not stay due forever. */
export function postpone(state: ProgressState, keys: string[], now: Date) {
  const s = advance(state, now)
  const due = shift(s.today.day, INTERVALS[INTERVALS.length - 1])
  const later = keys.filter(key => key in s.words).map(key => [key, { ...s.words[key], due }])
  return { ...s, words: { ...s.words, ...Object.fromEntries(later) } }
}

export function applyChest(state: ProgressState, id: string, now: Date) {
  const s = advance(state, now)
  if (!s.completed.includes(id)) {
    s.completed = [...s.completed, id]
    s.gems += 20 + hash(id) % 21
  }
  return s
}

function quests(s: ProgressState): Quest[] {
  const t = s.today
  const options: [string, string, number, number][] = [
    ['xp', `Earn ${s.dailyGoal} XP`, s.days[t.day] ?? 0, s.dailyGoal],
    ['lessons', 'Complete 2 lessons', t.lessons, 2],
    ['high', 'Score 85% or more in a lesson', Number(t.high), 1],
    ['perfect', 'Finish a lesson with no mistakes', Number(t.flawless), 1],
    ['practice', 'Complete a review or practice', Number(t.practice), 1],
  ]
  let seed = hash(t.day)
  return [10, 15, 20].map(reward => {
    const [key, label, progress, goal] = options.splice(seed % options.length, 1)[0]
    seed = Math.floor(seed / (options.length + 1))
    const id = t.day + '-' + key
    return { id, label, progress: Math.min(progress, goal), goal, reward, claimed: t.claimed.includes(id) }
  })
}

export function claimQuest(state: ProgressState, id: string, now: Date) {
  const s = advance(state, now)
  const q = quests(s).find(q => q.id === id)
  if (q && !q.claimed && q.progress >= q.goal) {
    s.gems += q.reward
    s.today = { ...s.today, claimed: [...s.today.claimed, id] }
    if (quests(s).every(q => q.claimed)) grantFreeze(s)
  }
  return s
}

function timedChest(s: ProgressState, now: Date): TimedChest | null {
  const h = now.getHours()
  const t = s.today
  if (h >= 6 && h < 12 && t.morning && !t.claimed.includes('early-bird'))
    return { kind: 'early-bird', until: t.day + 'T12:00:00' }
  if (h >= 18 && t.evening && !t.claimed.includes('night-owl'))
    return { kind: 'night-owl', until: shift(t.day, 1) + 'T00:00:00' }
  return null
}

export function claimTimedChest(state: ProgressState, now: Date) {
  const s = advance(state, now)
  const chest = timedChest(s, now)
  if (chest) {
    s.gems += 30
    s.today = { ...s.today, claimed: [...s.today.claimed, chest.kind] }
  }
  return s
}

export function buy(state: ProgressState, item: ShopItem, now: Date) {
  const s = advance(state, now)
  if (item === 'freeze' && s.freezes < 2 && s.gems >= 200) {
    s.gems -= 200
    grantFreeze(s)
  } else if (item === 'boost' && s.gems >= 100) {
    s.gems -= 100
    s.boost = Math.max(now.getTime(), s.boost) + 15 * 60000
  }
  return s
}

function achievements(s: ProgressState, trophies: string[]): Achievement[] {
  const trophyCount = trophies.filter(id => s.completed.includes(id)).length
  function badge(id: string, title: string, progress: number, levels: number[], unit: string): Achievement {
    const level = levels.filter(n => n <= progress).length
    const goal = levels[level] ?? levels[levels.length - 1]
    return { id, title, progress, level, goal, description: unit.replace('#', String(goal)) }
  }
  return [
    badge('flame', 'Plameň', s.best, [3, 7, 14, 30, 60, 100, 365], 'Reach a #-day streak'),
    badge('sage', 'Mudrc', s.xp, [100, 500, 1000, 2500, 5000, 10000], 'Earn # XP'),
    badge('diligent', 'Usilovný', s.lessonsDone, [10, 50, 100, 250, 500], 'Finish # lessons'),
    badge('sharpshooter', 'Ostrostrelec', s.perfectLessons, [5, 20, 50, 100], 'Finish # perfect lessons'),
    badge('weekender', 'Víkendár', s.weekends, [1, 5, 10], s.weekends ? 'Study both days on # weekends' : 'Study both days of a weekend'),
    badge('champion', 'Šampión', trophyCount, [1, 5, 10, 25, 50],
      trophyCount ? 'Earn # unit trophies' : 'Earn a unit trophy'),
  ]
}

export function snapshot(state: ProgressState, now: Date, trophies: string[]) {
  const s = advance(state, now)
  const today = s.today.day
  const calendar = Array.from({ length: 35 }, (_, i): Progress['calendar'][number] => {
    const day = shift(today, i - 34)
    return { day, status: s.days[day] === -1 ? 'frozen' : day in s.days ? 'done' : 'none' }
  })
  const streakStatus: Progress['streakStatus'] = s.repair ? 'repairable' : !s.streak ? 'none'
    : s.lastDay === today ? 'extended' : 'at-risk'
  return {
    xp: s.xp, streak: s.repair ? 0 : s.streak, streakStatus, calendar,
    perfect: s.streak >= 7 && !s.usedFreeze,
    earnBack: s.repair && { lessonsLeft: s.repair.lessonsLeft, until: s.repair.until + 'T00:00:00' },
    streakGoal: s.streakGoal, freezes: s.freezes, gems: s.gems, dailyGoal: s.dailyGoal,
    todayXp: s.days[today] ?? 0, quests: quests(s), timedChest: timedChest(s, now),
    boostUntil: s.boost ? localTime(new Date(s.boost)) : null,
    completed: s.completed, words: s.words, wordsAdded: s.wordsAdded,
    due: Object.keys(s.words).filter(key => s.words[key].due <= today)
      .sort((a, b) => s.words[a].due.localeCompare(s.words[b].due)),
    history: calendar.map(({day}) => ({ day, xp: Math.max(0, s.days[day] ?? 0) })),
    lessonsDone: s.lessonsDone, perfectLessons: s.perfectLessons, achievements: achievements(s, trophies),
  }
}

export function isUnlocked(lessonId: string, orderedLessonIds: string[], completed: string[]): boolean {
  const i = orderedLessonIds.indexOf(lessonId)
  return i === 0 || (i > 0 && completed.includes(orderedLessonIds[i - 1]))
}

