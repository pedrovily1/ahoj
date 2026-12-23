// Owned by Claude (lead): wires the modules together.
import { useState } from 'react'
import { sections } from './content'
import { poolsBefore, slotIds } from './course'
import { buildLesson, LessonPlayer } from './engine'
import { useProgress } from './progress'
import { AfterLesson, Home, Onboarding, Shell } from './ui'
import type { Lesson, LessonResult, PathNode, Quest, StreakStatus, Unit } from './types'

interface AfterLessonSnapshot {
  streak: number
  streakStatus: StreakStatus
  quests: Quest[]
}

export default function App() {
  const progress = useProgress()
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [afterLesson, setAfterLesson] = useState<AfterLessonSnapshot | null>(null)

  function start(node: PathNode, unit: Unit) {
    const slots = slotIds(node)
    const slotId = slots.find((s) => !progress.completed.includes(s)) ?? slots[slots.length - 1]
    if (node.kind === 'chest') return progress.openChest(slotId)
    const earlier = poolsBefore(sections, node.id)
    setLesson(buildLesson({ slotId, node, unit, mistakes: progress.mistakes, earlier }))
  }

  function startFirstLesson() {
    for (const s of sections) {
      for (const u of s.units) {
        if (!u.ready) continue
        const first = u.nodes.find((n) => n.kind !== 'chest')
        if (first) {
          start(first, u)
          return
        }
      }
    }
  }

  function finishLesson(result: LessonResult) {
    const before: AfterLessonSnapshot = {
      streak: progress.streak,
      streakStatus: progress.streakStatus,
      quests: progress.quests.map((q) => ({ ...q })),
    }
    progress.record(result)
    setLesson(null)
    setAfterLesson(before)
  }

  const needsOnboarding = progress.streakGoal === null
  const hideNav = Boolean(needsOnboarding || lesson || afterLesson)

  return (
    <Shell progress={progress} sections={sections} hideNav={hideNav}>
      {needsOnboarding ? (
        <Onboarding progress={progress} onDone={startFirstLesson} />
      ) : lesson ? (
        <LessonPlayer
          key={lesson.id}
          lesson={lesson}
          onFinish={finishLesson}
          onExit={() => setLesson(null)}
        />
      ) : afterLesson ? (
        <AfterLesson
          before={afterLesson}
          progress={progress}
          onDone={() => setAfterLesson(null)}
        />
      ) : (
        <Home sections={sections} progress={progress} onStart={start} />
      )}
    </Shell>
  )
}
