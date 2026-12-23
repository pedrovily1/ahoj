import { useEffect, useMemo, useState } from 'react'
import type { Progress, Quest, StreakStatus } from '../types'
import { computeAfterLessonSteps, milestoneRewardGems } from './helpers'
import { FlameIcon, GemIcon, SnowflakeIcon } from './Icons'
import { ChestIcon } from './NodeIcons'

export function AfterLesson(props: {
  before: { streak: number; streakStatus: StreakStatus; quests: Quest[] }
  progress: Progress
  onDone(): void
}) {
  const { before, progress, onDone } = props
  const steps = useMemo(() => computeAfterLessonSteps(before, progress), [before, progress])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (steps.length === 0) onDone()
  }, [steps.length, onDone])

  const current = steps[index]
  if (!current) return null

  function next() {
    if (index + 1 < steps.length) setIndex(index + 1)
    else onDone()
  }

  return (
    <section
      aria-label="Lesson rewards"
      className="mx-auto flex min-h-[72vh] max-w-md flex-col justify-between py-6"
    >
      {current === 'streak' && (
        <div className="my-auto flex flex-col items-center text-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-orange-100 motion-safe:animate-bounce">
            <FlameIcon className="h-18 w-18 text-orange-500" halo={progress.perfect} />
          </div>
          <p className="mt-6 text-5xl font-extrabold text-orange-500">{progress.streak}</p>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
            {progress.streak === 1 ? 'Day 1 streak started!' : 'Day streak extended!'}
          </h1>
          <p className="mt-2 max-w-xs text-sm font-medium text-slate-600">
            Great work practicing Slovak today. Come back tomorrow to keep your flame burning.
          </p>
        </div>
      )}

      {current === 'milestone' && (
        <div className="my-auto flex flex-col items-center text-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-3xl border-2 border-amber-300 bg-amber-100 text-amber-700">
            <ChestIcon open className="h-16 w-16" />
          </div>
          <p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-amber-600">
            Streak milestone
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            {progress.streak} days strong!
          </h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-2 text-sm font-extrabold text-amber-900">
              <GemIcon className="h-4 w-4 text-amber-500" />+{milestoneRewardGems(progress.streak)} gems
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-sky-200 bg-sky-50 px-4 py-2 text-sm font-extrabold text-sky-900">
              <SnowflakeIcon className="h-4 w-4 text-sky-500" />
              +1 freeze
            </span>
          </div>
        </div>
      )}

      {current === 'quests' && (
        <div className="my-auto space-y-4">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-slate-900">Quest progress</h1>
            <p className="mt-1 text-sm font-medium text-slate-600">
              Every lesson moves you closer to today&apos;s rewards.
            </p>
          </div>
          <ul className="space-y-3">
            {progress.quests.map((q) => {
              const pct = Math.min(100, Math.round((q.progress / (q.goal || 1)) * 100))
              const ready = q.progress >= q.goal && !q.claimed
              return (
                <li
                  key={q.id}
                  className="rounded-2xl border-2 border-slate-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-slate-900">{q.label}</span>
                    {ready ? (
                      <button
                        type="button"
                        onClick={() => progress.claimQuest(q.id)}
                        className="rounded-xl border-b-2 border-amber-600 bg-amber-400 px-3 py-1 text-xs font-extrabold uppercase text-amber-950 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                      >
                        Claim +{q.reward}
                      </button>
                    ) : (
                      <span className="text-xs font-extrabold text-slate-500">
                        {q.claimed ? 'Claimed' : `${Math.min(q.progress, q.goal)}/${q.goal}`}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-[width] motion-reduce:transition-none ${
                        q.claimed ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <button
        type="button"
        onClick={next}
        className="mt-6 w-full rounded-2xl border-b-4 border-emerald-700 bg-emerald-500 px-5 py-3.5 text-base font-extrabold uppercase tracking-wide text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2"
      >
        {index + 1 < steps.length ? 'Continue' : 'Back to Learn'}
      </button>
    </section>
  )
}
