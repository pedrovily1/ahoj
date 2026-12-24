import type { CalendarDay, Progress, Quest, StreakStatus } from '../types'

export const STREAK_MILESTONES = [7, 14, 30, 50, 100, 200, 365] as const

export const DAILY_GOALS = [
  { xp: 10, label: 'Casual', detail: '3 min / day' },
  { xp: 20, label: 'Regular', detail: '5 min / day' },
  { xp: 30, label: 'Serious', detail: '10 min / day' },
  { xp: 50, label: 'Intense', detail: '15 min / day' },
] as const

export const STREAK_GOALS = [
  { days: 7, label: 'Good', detail: 'Build the habit' },
  { days: 14, label: 'Great', detail: 'Two full weeks' },
  { days: 30, label: 'Incredible', detail: 'Unstoppable momentum' },
] as const

export function isStreakMilestone(streak: number): boolean {
  return (STREAK_MILESTONES as readonly number[]).includes(streak)
}

export function milestoneRewardGems(streak: number): number {
  return Math.ceil(streak / 2)
}

/** Formats remaining time until an ISO datetime string; returns null if expired or invalid. */
export function formatRemainingTime(untilIso: string | null, nowMs = Date.now()): string | null {
  if (!untilIso) return null
  const target = Date.parse(untilIso)
  if (Number.isNaN(target)) return null
  const diffSec = Math.floor((target - nowMs) / 1000)
  if (diffSec <= 0) return null
  const hours = Math.floor(diffSec / 3600)
  const mins = Math.floor((diffSec % 3600) / 60)
  const secs = diffSec % 60
  if (hours > 0) return `${hours}h ${mins}m`
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export type AfterLessonStep = 'postcard' | 'streak' | 'milestone' | 'quests'

export interface AfterLessonBefore {
  streak: number
  streakStatus: StreakStatus
  quests: Quest[]
  postcard?: string // the unit this lesson finished
}

export function computeAfterLessonSteps(
  before: AfterLessonBefore,
  progress: Pick<Progress, 'streak' | 'streakStatus' | 'quests'>,
): AfterLessonStep[] {
  const steps: AfterLessonStep[] = before.postcard ? ['postcard'] : []
  const streakExtended =
    (before.streakStatus !== 'extended' && progress.streakStatus === 'extended') ||
    progress.streak > before.streak

  if (streakExtended) {
    steps.push('streak')
    if (isStreakMilestone(progress.streak)) {
      steps.push('milestone')
    }
  }

  const prevById = new Map(before.quests.map((q) => [q.id, q]))
  const hasQuestUpdate = progress.quests.some((q) => {
    const prev = prevById.get(q.id)
    if (!prev) return q.progress > 0
    return q.progress > prev.progress || (q.progress >= q.goal && !q.claimed)
  })

  if (hasQuestUpdate) {
    steps.push('quests')
  }

  return steps
}

export interface ChartPoint {
  day: string
  label: string
  xp: number
  x: number
  y: number
}

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

function shortDayLabel(isoDay: string): string {
  const parts = isoDay.split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDay.slice(-2)
  const d = new Date(parts[0], parts[1] - 1, parts[2])
  return WEEKDAY_SHORT[d.getDay()] ?? isoDay.slice(-2)
}

export function computeWeeklyChart(
  history: readonly { day: string; xp: number }[],
  width = 280,
  height = 110,
  padX = 18,
  padY = 14,
): { points: ChartPoint[]; polyline: string; maxXp: number } {
  const slice = history.slice(-7)
  if (slice.length === 0) return { points: [], polyline: '', maxXp: 0 }

  const maxXp = Math.max(20, ...slice.map((h) => h.xp))
  const innerW = Math.max(1, width - padX * 2)
  const innerH = Math.max(1, height - padY * 2)
  const stepX = slice.length > 1 ? innerW / (slice.length - 1) : 0

  const points: ChartPoint[] = slice.map((entry, idx) => {
    const x = Math.round((padX + idx * stepX) * 10) / 10
    const y = Math.round((padY + innerH * (1 - entry.xp / maxXp)) * 10) / 10
    return { day: entry.day, label: shortDayLabel(entry.day), xp: entry.xp, x, y }
  })

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ')
  return { points, polyline, maxXp }
}

export interface CalendarCell extends CalendarDay {
  dayNumber: number
  inPerfectBar: boolean
  perfectStart: boolean
  perfectEnd: boolean
}

/**
 * Prepares the last 35 calendar days in rows of 7.
 * When `perfect` is true, marks the trailing contiguous `done` run so the UI
 * can render it as one continuous bar.
 */
export function computeCalendarRows(
  calendar: readonly CalendarDay[],
  perfect: boolean,
): CalendarCell[][] {
  const days = calendar.slice(-35)
  const inPerfect = new Array<boolean>(days.length).fill(false)

  if (perfect) {
    let i = days.length - 1
    // Allow today to be 'none' if the streak is at-risk (not yet extended today).
    if (i >= 0 && days[i].status === 'none') i -= 1
    while (i >= 0 && days[i].status === 'done') {
      inPerfect[i] = true
      i -= 1
    }
  }

  const cells: CalendarCell[] = days.map((d, idx) => {
    const dayNum = Number(d.day.slice(-2)) || idx + 1
    const col = idx % 7
    const active = inPerfect[idx]
    const prevActive = col > 0 && inPerfect[idx - 1]
    const nextActive = col < 6 && idx + 1 < days.length && inPerfect[idx + 1]
    return {
      ...d,
      dayNumber: dayNum,
      inPerfectBar: active,
      perfectStart: active && !prevActive,
      perfectEnd: active && !nextActive,
    }
  })

  const rows: CalendarCell[][] = []
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(cells.slice(i, i + 7))
  }
  return rows
}

export const countWords = (n: number) => `${n} ${n === 1 ? 'word' : 'words'}`

/** When the next words come back, in the learner's own days. */
export function nextReview(days: string[], today: string): string {
  const next = days.reduce((a, b) => (a < b ? a : b))
  const wait = Math.round((Date.parse(next) - Date.parse(today)) / 86400000)
  return `${countWords(days.filter((d) => d === next).length)} ${wait <= 1 ? 'tomorrow' : `in ${wait} days`}`
}
