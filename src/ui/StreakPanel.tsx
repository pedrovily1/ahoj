import { useEffect, useRef } from 'react'
import type { Progress } from '../types'
import { formatRemainingTime } from './helpers'
import { FlameIcon, ShieldIcon, SnowflakeIcon } from './Icons'
import { StreakCalendar } from './StreakCalendar'

interface StreakPanelProps {
  progress: Progress
  onClose(): void
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function StreakPanel({ progress, onClose }: StreakPanelProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      prev?.focus()
    }
  }, [onClose])

  const goal = progress.streakGoal
  const goalPct = goal ? Math.min(100, Math.round((progress.streak / goal) * 100)) : 0
  const earnBackRemaining = progress.earnBack ? formatRemainingTime(progress.earnBack.until) : null

  const statusText =
    progress.streakStatus === 'extended'
      ? 'Extended today'
      : progress.streakStatus === 'at-risk'
        ? 'Do a lesson today to keep it alive'
        : progress.streakStatus === 'repairable'
          ? 'Streak paused — earn it back!'
          : 'Start your streak today'

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 sm:items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="streak-panel-title"
        className="flex max-h-[88vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-orange-500 px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <FlameIcon className="h-9 w-9 text-amber-200" halo={progress.perfect} />
            <div>
              <h2 id="streak-panel-title" className="text-xl font-extrabold leading-tight">
                {progress.streak} day streak
              </h2>
              <p className="text-xs font-bold text-orange-100">{statusText}</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close streak panel"
            className="rounded-xl bg-white/15 px-2.5 py-1.5 text-sm font-bold text-white transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto px-5 py-4">
          {progress.earnBack && (
            <div className="flex items-start gap-3 rounded-2xl border-2 border-rose-300 bg-rose-50 p-3.5 text-rose-950">
              <ShieldIcon className="mt-0.5 h-6 w-6 shrink-0 text-rose-500" />
              <div className="min-w-0">
                <p className="text-sm font-extrabold">Earn Back your streak</p>
                <p className="mt-0.5 text-xs font-semibold text-rose-800">
                  Finish {progress.earnBack.lessonsLeft} more{' '}
                  {progress.earnBack.lessonsLeft === 1 ? 'lesson' : 'lessons'}
                  {earnBackRemaining ? ` within ${earnBackRemaining}` : ''} to restore your streak.
                </p>
              </div>
            </div>
          )}

          {goal !== null && (
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm font-extrabold text-slate-800">
                <span>Streak goal</span>
                <span className="text-orange-600">
                  {Math.min(progress.streak, goal)} / {goal} days
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Streak goal progress"
                aria-valuemin={0}
                aria-valuemax={goal}
                aria-valuenow={Math.min(progress.streak, goal)}
                className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200"
              >
                <div
                  className="h-full rounded-full bg-orange-500 transition-[width] motion-reduce:transition-none"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between rounded-2xl border-2 border-sky-200 bg-sky-50 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <SnowflakeIcon className="h-6 w-6 text-sky-500" />
              <div>
                <p className="text-sm font-extrabold text-slate-900">Streak freezes</p>
                <p className="text-xs font-medium text-slate-600">Applied automatically if you miss a day</p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-xl bg-white px-3 py-1 text-sm font-extrabold text-sky-700 ring-1 ring-sky-200">
              {progress.freezes} / 2
            </span>
          </div>

          <div className="rounded-2xl border-2 border-slate-200 bg-white p-4">
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Last 35 days
            </h3>
            <StreakCalendar calendar={progress.calendar} perfect={progress.perfect} />
          </div>
        </div>
      </div>
    </div>
  )
}
