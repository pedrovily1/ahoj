// Owned by the Claude worker.
import { useEffect, useState } from 'react'
import type { LessonResult, Progress } from '../types'
import { applyResult, currentStreak, load, localDay, save } from './progress'

export { isUnlocked } from './progress'

export function useProgress(): Progress {
  const [state, setState] = useState(load)
  useEffect(() => save(state), [state])
  return {
    xp: state.xp,
    streak: currentStreak(state, localDay()),
    completed: state.completed,
    record(r: LessonResult) {
      setState((s) => applyResult(s, r, localDay()))
    },
  }
}
