import { describe, expect, it } from 'vitest'
import type { CalendarDay, Quest } from '../types'
import {
  computeAfterLessonSteps,
  begunWeeks,
  closestAchievement,
  computeCalendarRows,
  computeWeeklyChart,
  formatRemainingTime,
  isStreakMilestone,
  milestoneRewardGems,
} from './helpers'

describe('UI v3 helpers', () => {
  it('detects streak milestones and calculates reward gems', () => {
    expect(isStreakMilestone(7)).toBe(true)
    expect(isStreakMilestone(30)).toBe(true)
    expect(isStreakMilestone(365)).toBe(true)
    expect(isStreakMilestone(6)).toBe(false)
    expect(isStreakMilestone(15)).toBe(false)

    expect(milestoneRewardGems(7)).toBe(4)
    expect(milestoneRewardGems(14)).toBe(7)
    expect(milestoneRewardGems(365)).toBe(183)
  })

  it('formats remaining time and returns null when expired', () => {
    const now = Date.parse('2026-12-23T10:00:00')
    expect(formatRemainingTime('2026-12-23T10:14:05', now)).toBe('14:05')
    expect(formatRemainingTime('2026-12-23T11:30:00', now)).toBe('1h 30m')
    expect(formatRemainingTime('2026-12-23T09:59:59', now)).toBeNull()
    expect(formatRemainingTime(null, now)).toBeNull()
  })

  it('computes after-lesson steps for streak, milestone, and quests', () => {
    const q1: Quest = { id: 'q1', label: 'Earn 20 XP', progress: 0, goal: 20, reward: 10, claimed: false }
    const q1After: Quest = { ...q1, progress: 20 }

    expect(
      computeAfterLessonSteps(
        { streak: 6, streakStatus: 'at-risk', quests: [q1] },
        { streak: 7, streakStatus: 'extended', quests: [q1After] },
      ),
    ).toEqual(['streak', 'milestone', 'quests'])

    expect(
      computeAfterLessonSteps(
        { streak: 7, streakStatus: 'extended', quests: [], postcard: 's1u1' },
        { streak: 7, streakStatus: 'extended', quests: [] },
      ),
    ).toEqual(['postcard'])

    expect(
      computeAfterLessonSteps(
        { streak: 7, streakStatus: 'extended', quests: [q1After] },
        { streak: 7, streakStatus: 'extended', quests: [{ ...q1After, claimed: true }] },
      ),
    ).toEqual([])
  })

  it('computes weekly chart points for the last 7 days', () => {
    const history = [
      { day: '2026-12-17', xp: 10 },
      { day: '2026-12-18', xp: 20 },
      { day: '2026-12-19', xp: 0 },
      { day: '2026-12-20', xp: 40 },
      { day: '2026-12-21', xp: 30 },
      { day: '2026-12-22', xp: 20 },
      { day: '2026-12-23', xp: 50 },
    ]
    const chart = computeWeeklyChart(history)
    expect(chart.points).toHaveLength(7)
    expect(chart.maxXp).toBe(50)
    expect(chart.points[6].xp).toBe(50)
    expect(chart.points[6].height).toBe(100)
    expect(computeWeeklyChart([{ day: '2026-12-01', xp: 0 }, { day: '2026-12-02', xp: 1 }, { day: '2026-12-03', xp: 900 }]).points.map((p) => p.height)).toEqual([0, 8, 100])
    expect(computeWeeklyChart([]).points).toEqual([])
  })

  it('shows only the weeks since the first day, and always this one', () => {
    const month = (done: number[]): CalendarDay[] => Array.from({ length: 35 }, (_, i) => ({ day: `d${i}`, status: done.includes(i) ? 'done' : 'none' }))
    const weeks = (done: number[]) => begunWeeks(computeCalendarRows(month(done), false)).length
    expect([weeks([]), weeks([34]), weeks([22, 34]), weeks([0])]).toEqual([1, 1, 2, 5])
  })

  it('finds the achievement closest to its next level', () => {
    const a = (id: string, progress: number, goal: number) => ({ id, title: id, description: '', level: 0, progress, goal })
    expect(closestAchievement([a('x', 1, 10), a('y', 8, 10), a('done', 10, 10)])?.id).toBe('y')
    expect(closestAchievement([a('x', 0, 3), a('y', 0, 9)])?.id).toBe('x')
    expect(closestAchievement([a('done', 12, 10)])).toBeUndefined()
  })

  it('marks perfect streak continuous bar cells in calendar rows', () => {
    const days: CalendarDay[] = Array.from({ length: 14 }, (_, i) => ({
      day: `2026-12-${String(i + 1).padStart(2, '0')}`,
      status: i >= 7 ? 'done' : 'none',
    }))
    const rows = computeCalendarRows(days, true)
    expect(rows).toHaveLength(2)
    expect(rows[0].every((c) => !c.inPerfectBar)).toBe(true)
    expect(rows[1].every((c) => c.inPerfectBar)).toBe(true)
    expect(rows[1][0].perfectStart).toBe(true)
    expect(rows[1][6].perfectEnd).toBe(true)
  })
})
