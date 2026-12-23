// Owned by the Claude worker.
import { useEffect, useState } from 'react'
import type { LessonResult, Progress } from '../types'
import { applyChest, applyResult, currentStreak, load, localDay, save } from './progress'

export { isUnlocked } from './progress'

export function useProgress(): Progress {
  const [state, setState] = useState(load)
  useEffect(() => save(state), [state])
  return {
    xp: state.xp,
    streak: currentStreak(state, localDay()),
    // Interim values until the mechanics in docs/course/app-mechanics.md are implemented.
    streakStatus: state.lastDay === localDay() ? 'extended' : currentStreak(state, localDay()) > 0 ? 'at-risk' : 'none',
    calendar: [],
    perfect: false,
    earnBack: null,
    streakGoal: 7,
    setStreakGoal() {},
    freezes: 0,
    gems: 0,
    dailyGoal: 20,
    todayXp: 0,
    quests: [],
    timedChest: null,
    boostUntil: null,
    setDailyGoal() {},
    claimQuest() {},
    claimTimedChest() {},
    buy: () => false,
    history: [],
    lessonsDone: 0,
    perfectLessons: 0,
    achievements: [],
    completed: state.completed,
    mistakes: state.mistakes,
    record(r: LessonResult) {
      setState((s) => applyResult(s, r, localDay()))
    },
    openChest(slotId: string) {
      setState((s) => applyChest(s, slotId))
    },
  }
}
