// Owned by Claude (lead): wires the modules together.
import { useEffect, useState } from 'react'
import { loadUnit, sections } from './content'
import { slotIds, unitFinishedBy, unitPool, unitsBefore } from './course'
import { buildLesson, canRecognise, lacksSlovakVoice, LessonPlayer, unlockSpeech } from './engine'
import { useProgress } from './progress'
import { useSetting } from './settings'
import { AfterLesson, Home, Loading, Onboarding, Shell } from './ui'
import type { Lesson, LessonResult, PathNode, Quest, StreakStatus, Unit } from './types'

interface AfterLessonSnapshot {
  streak: number
  streakStatus: StreakStatus
  quests: Quest[]
  postcard?: string // the unit this lesson finished
}

/** How many earlier units a lesson looks back on for the words the learner knows. */
const LOOK_BACK = 3

export default function App() {
  const progress = useProgress()
  const dev = useSetting('dev')
  // devNode: set when the lesson was opened from developer mode, which saves nothing.
  const [playing, setPlaying] = useState<{ lesson: Lesson; devNode?: string } | null>(null)
  const [returnTo, setReturnTo] = useState<string>()
  const [afterLesson, setAfterLesson] = useState<AfterLessonSnapshot | null>(null)

  const [loading, setLoading] = useState<{ failed: boolean; retry(): void } | null>(null)

  // Fetch the learner's current unit and the one after it ahead of time.
  const written = sections.flatMap((s) => s.units).filter((u) => u.ready)
  const current = written.findIndex((u) => u.nodes.flatMap(slotIds).some((id) => !progress.completed.includes(id)))
  useEffect(() => {
    if (current < 0) return
    for (const u of written.slice(current, current + 2)) loadUnit(u.id).catch(() => {}) // tried again when opened
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `written` never changes
  }, [current])

  /** Downloads units, then hands them over; shows the loading screen meanwhile and a retry if it fails. */
  async function withUnits(ids: string[], onReady: (units: Unit[]) => void) {
    const retry = () => void withUnits(ids, onReady)
    setLoading({ failed: false, retry })
    try {
      const units = await Promise.all(ids.map(loadUnit))
      setLoading(null)
      onReady(units)
    } catch {
      setLoading({ failed: true, retry })
    }
  }

  /** `devSlot` opens that exact lesson without touching progress. */
  function start(node: PathNode, unit: Unit, devSlot?: string) {
    const slots = slotIds(node)
    const slotId = devSlot ?? slots.find((s) => !progress.completed.includes(s)) ?? slots[slots.length - 1]
    if (node.kind === 'chest') {
      if (!devSlot) progress.openChest(slotId)
      return
    }
    unlockSpeech()
    const ids = [unit, ...unitsBefore(sections, unit.id, LOOK_BACK)].map((u) => u.id)
    void withUnits(ids, ([full, ...before]) => {
      const canListen = !lacksSlovakVoice()
      const lesson = buildLesson({
        slotId, node: full.nodes.find((n) => n.id === node.id) ?? node, unit: full, mistakes: progress.mistakes,
        again: !devSlot && progress.completed.includes(slotId),
        earlier: before.flatMap(unitPool), canListen, canSpeak: canListen && canRecognise() && navigator.onLine,
      })
      setPlaying({ lesson, devNode: devSlot && node.id })
    })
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
        postcard: unitFinishedBy(sections, progress.completed, result.lessonId)?.id,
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
        <Home sections={sections} progress={progress} dev={dev} returnTo={returnTo} onStart={start}
          loadGuidebook={(unit, show) => void withUnits([unit.id], ([full]) => show(full))} />
      )}
      {loading && <Loading {...loading} onCancel={() => setLoading(null)} />}
      {dev && (
        <span className="pointer-events-none fixed right-0 top-1/2 z-40 rounded-l-lg bg-ink px-1.5 py-1 text-xs font-extrabold text-white">DEV</span>
      )}
    </Shell>
  )
}
