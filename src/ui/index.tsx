// Owned by Antigravity (agy).
import type { ReactNode } from 'react'
import type { Lesson, Progress, Unit } from '../types'
import { computeUnitPath, formatLessonAriaLabel, type LessonState, type WindingOffset } from './path'
import { StorkMascot } from './StorkMascot'

export function Shell(props: { progress: Progress; children: ReactNode }) {
  const { progress, children } = props

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <StorkMascot className="h-9 w-9 shrink-0" />
            <span className="text-xl font-extrabold tracking-tight text-emerald-700">Ahoj</span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1 rounded-2xl border-b-2 border-amber-300 bg-amber-50 px-3 py-1 text-sm font-bold text-amber-900"
              aria-label={`Streak: ${progress.streak} days`}
            >
              <span aria-hidden="true">🔥</span>
              <span>{progress.streak}</span>
            </span>

            <span
              className="inline-flex items-center gap-1 rounded-2xl border-b-2 border-sky-300 bg-sky-50 px-3 py-1 text-sm font-bold text-sky-900"
              aria-label={`${progress.xp} experience points`}
            >
              <span>{progress.xp}</span>
              <span className="text-xs font-extrabold uppercase tracking-wide text-sky-700">XP</span>
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 pb-16 pt-6">{children}</main>
    </div>
  )
}

const OFFSET_CLASS: Record<WindingOffset, string> = {
  center: 'translate-x-0',
  right: 'translate-x-10',
  left: '-translate-x-10',
}

function NodeIcon({ state }: { state: LessonState }) {
  if (state === 'completed') {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    )
  }
  if (state === 'current') {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.8-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2.5" />
      <path strokeLinecap="round" d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export function Home(props: { units: Unit[]; progress: Progress; onStart(lesson: Lesson): void }) {
  const { units, progress, onStart } = props
  const unitPaths = computeUnitPath(units, progress.completed)

  if (unitPaths.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-600">
        No lessons available yet.
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {unitPaths.map(({ unit, nodes }, unitIndex) => {
        const isAccentUnit = unitIndex % 2 === 1
        const bannerClass = isAccentUnit
          ? 'bg-sky-600 border-sky-700'
          : 'bg-emerald-600 border-emerald-700'

        return (
          <section key={unit.id} aria-labelledby={`unit-heading-${unit.id}`} className="space-y-6">
            <div className={`rounded-2xl border-b-4 px-5 py-4 text-white shadow-sm ${bannerClass}`}>
              <p className="text-xs font-extrabold uppercase tracking-wider text-white/90">
                Unit {unitIndex + 1}
              </p>
              <h2 id={`unit-heading-${unit.id}`} className="mt-0.5 text-lg font-extrabold leading-snug">
                {unit.title}
              </h2>
              <p className="mt-1 text-sm text-white/95">{unit.description}</p>
            </div>

            <ol className="flex flex-col items-center gap-7 py-2">
              {nodes.map((node) => {
                const { lesson, globalNumber, state, offset } = node
                const isLocked = state === 'locked'
                const isCurrent = state === 'current'
                const ariaLabel = formatLessonAriaLabel(globalNumber, lesson.title, state)

                const buttonStyle =
                  state === 'completed'
                    ? 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-600 active:translate-y-0.5 active:border-b-2'
                    : state === 'current'
                      ? 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-600 active:translate-y-0.5 active:border-b-2'
                      : 'bg-slate-200 border-slate-300 text-slate-500 cursor-not-allowed'

                return (
                  <li
                    key={lesson.id}
                    className={`relative flex flex-col items-center ${OFFSET_CLASS[offset]}`}
                  >
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="mb-2 rounded-2xl border-2 border-emerald-500 bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-emerald-700 shadow-sm"
                      >
                        Start
                      </span>
                    )}

                    <div className="relative flex items-center justify-center">
                      {isCurrent && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-2 rounded-full bg-emerald-400/35 motion-safe:animate-pulse"
                        />
                      )}

                      <button
                        type="button"
                        disabled={isLocked}
                        aria-label={ariaLabel}
                        onClick={() => {
                          if (!isLocked) onStart(lesson)
                        }}
                        className={`relative flex h-18 w-18 items-center justify-center rounded-full border-b-4 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 focus-visible:ring-offset-2 ${buttonStyle}`}
                      >
                        <NodeIcon state={state} />
                      </button>
                    </div>

                    <span
                      className={`mt-2 max-w-36 text-center text-sm font-semibold leading-tight ${
                        isLocked ? 'text-slate-500' : 'text-slate-800'
                      }`}
                    >
                      {lesson.title}
                    </span>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
