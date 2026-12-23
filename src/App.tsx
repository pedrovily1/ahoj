// Owned by Claude (lead): wires the modules together.
import { useState } from 'react'
import { units } from './content'
import { LessonPlayer } from './engine'
import { useProgress } from './progress'
import { Home, Shell } from './ui'
import type { Lesson } from './types'

export default function App() {
  const progress = useProgress()
  const [lesson, setLesson] = useState<Lesson | null>(null)
  return (
    <Shell progress={progress}>
      {lesson ? (
        <LessonPlayer
          lesson={lesson}
          onFinish={(r) => { progress.record(r); setLesson(null) }}
          onExit={() => setLesson(null)}
        />
      ) : (
        <Home units={units} progress={progress} onStart={setLesson} />
      )}
    </Shell>
  )
}
