// Owned by the Claude worker. Stub: replace with the real progress store.
import { useState } from 'react'
import type { LessonResult, Progress } from '../types'

export function useProgress(): Progress {
  const [completed, setCompleted] = useState<string[]>([])
  const [xp, setXp] = useState(0)
  return {
    xp,
    streak: 0,
    completed,
    record(r: LessonResult) {
      setXp((x) => x + 10)
      setCompleted((c) => (c.includes(r.lessonId) ? c : [...c, r.lessonId]))
    },
  }
}
