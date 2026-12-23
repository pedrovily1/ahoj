// Owned by Claude (lead): wires the modules together.
import { useState } from 'react'
import { sections } from './content'
import { poolsBefore, slotIds } from './course'
import { buildLesson, canRecognise, lacksSlovakVoice, LessonPlayer, unlockSpeech } from './engine'
import { useProgress } from './progress'
import { useSetting } from './settings'
import { AfterLesson, Home, Onboarding, Shell } from './ui'
import type { Lesson, LessonResult, PathNode, Quest, StreakStatus, Unit } from './types'

interface AfterLessonSnapshot {
  streak: number
  streakStatus: StreakStatus
  quests: Quest[]
}

export default function App() {
  const progress = useProgress()
  const dev = useSetting('dev')
  // devNode: set when the lesson was opened from developer mode, which saves nothing.
  const [playing, setPlaying] = useState<{ lesson: Lesson; devNode?: string } | null>(null)
  const [returnTo, setReturnTo] = useState<string>()
  const [afterLesson, setAfterLesson] = useState<AfterLessonSnapshot | null>(null)

  /** `devSlot` opens that exact lesson without touching progress. */
  function start(node: PathNode, unit: Unit, devSlot?: string) {
    const slots = slotIds(node)
    const slotId = devSlot ?? slots.find((s) => !progress.completed.includes(s)) ?? slots[slots.length - 1]
    if (node.kind === 'chest') {
      if (!devSlot) progress.openChest(slotId)
      return
    }
    unlockSpeech()
    const earlier = poolsBefore(sections, node.id)
    const canListen = !lacksSlovakVoice()
    const lesson = buildLesson({
      slotId, node, unit, mistakes: progress.mistakes, earlier, canListen, canSpeak: canListen && canRecognise(),
    })
    setPlaying({ lesson, devNode: devSlot && node.id })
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

  function closeLesson() {
    setReturnTo(playing?.devNode)
    setPlaying(null)
  }

  function finishLesson(result: LessonResult) {
    if (!playing?.devNode) {
      setAfterLesson({
        streak: progress.streak,
        streakStatus: progress.streakStatus,
        quests: progress.quests.map((q) => ({ ...q })),
      })
      progress.record(result)
    }
    closeLesson()
  }

  const needsOnboarding = progress.streakGoal === null
  const hideNav = Boolean(needsOnboarding || playing || afterLesson)

  return (
    <Shell progress={progress} sections={sections} hideNav={hideNav}>
      {needsOnboarding ? (
        <Onboarding progress={progress} onDone={startFirstLesson} />
      ) : playing ? (
        <LessonPlayer
          key={playing.lesson.id}
          lesson={playing.lesson}
          dev={playing.devNode !== undefined}
          onFinish={finishLesson}
          onExit={closeLesson}
        />
      ) : afterLesson ? (
        <AfterLesson
          before={afterLesson}
          progress={progress}
          onDone={() => setAfterLesson(null)}
        />
      ) : (
        <Home sections={sections} progress={progress} dev={dev} returnTo={returnTo} onStart={start} />
      )}
      {dev && (
        <span className="pointer-events-none fixed right-0 top-1/2 z-40 rounded-l-lg bg-ink px-1.5 py-1 text-xs font-extrabold text-white">DEV</span>
      )}
    </Shell>
  )
}
