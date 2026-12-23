// Owned by Claude (lead): wires the modules together.
import { useState } from 'react'
import { sections } from './content'
import { poolsBefore, slotIds } from './course'
import { buildLesson, LessonPlayer } from './engine'
import { useProgress } from './progress'
import { Home, Shell } from './ui'
import type { Lesson, PathNode, Unit } from './types'

export default function App() {
  const progress = useProgress()
  const [lesson, setLesson] = useState<Lesson | null>(null)

  function start(node: PathNode, unit: Unit) {
    const slots = slotIds(node)
    const slotId = slots.find((s) => !progress.completed.includes(s)) ?? slots[slots.length - 1]
    if (node.kind === 'chest') return progress.openChest(slotId)
    const earlier = poolsBefore(sections, node.id)
    setLesson(buildLesson({ slotId, node, unit, mistakes: progress.mistakes, earlier }))
  }

  return (
    <Shell progress={progress}>
      {lesson ? (
        <LessonPlayer
          key={lesson.id}
          lesson={lesson}
          onFinish={(r) => { progress.record(r); setLesson(null) }}
          onExit={() => setLesson(null)}
        />
      ) : (
        <Home sections={sections} progress={progress} onStart={start} />
      )}
    </Shell>
  )
}
