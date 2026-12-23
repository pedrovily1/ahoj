import { useEffect, useRef } from 'react'
import type { Progress } from '../types'
import { formatRemainingTime } from './helpers'
import { Bar } from './Bar'
import { CloseIcon, FlameIcon, FreezeIcon, ShieldIcon } from './Icons'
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
  const earnBackRemaining = progress.earnBack ? formatRemainingTime(progress.earnBack.until) : null

  const statusText =
    progress.streakStatus === 'extended'
      ? 'Extended today'
      : progress.streakStatus === 'at-risk'
        ? 'Do a lesson today to keep it alive'
        : progress.streakStatus === 'repairable'
          ? 'Your streak is on hold'
          : 'Start your streak today'

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 sm:items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="streak-panel-title"
        className="max-h-[92dvh] w-full max-w-lg animate-sheet overflow-y-auto rounded-t-[2rem] bg-white sm:rounded-[2rem]"
      >
        <div className="relative overflow-hidden bg-ember px-5 pb-6 pt-7 text-white">
          <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close streak panel"
            className="absolute right-4 top-4 z-10 rounded-xl p-2 focus-visible:outline-white"
          >
            <CloseIcon />
          </button>
          <div className="relative flex items-center justify-between gap-3 pr-8">
            <div>
              <p aria-hidden="true" className="font-display text-7xl font-extrabold leading-[0.9]">{progress.streak}</p>
              <h2 id="streak-panel-title" className="text-3xl font-extrabold leading-tight">
                <span className="sr-only">{progress.streak} </span>day streak
              </h2>
              <p className="mt-1 text-[17px] font-bold leading-snug">{statusText}</p>
            </div>
            <FlameIcon className="h-32 w-32 shrink-0" halo={progress.perfect} />
          </div>
        </div>

        <div className="space-y-6 px-5 py-6">
          {progress.earnBack && (
            <div className="flex items-center gap-3 rounded-2xl bg-[#ffdce6] p-4">
              <ShieldIcon className="h-12 w-12 shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-xl font-bold leading-tight">Earn your streak back</p>
                <p className="text-[15px] font-semibold leading-snug">
                  Finish {progress.earnBack.lessonsLeft} more{' '}
                  {progress.earnBack.lessonsLeft === 1 ? 'lesson' : 'lessons'}
                  {earnBackRemaining ? ` within ${earnBackRemaining}` : ''}.
                </p>
              </div>
            </div>
          )}

          {goal !== null && (
            <div>
              <div className="mb-1.5 flex justify-between font-display text-xl font-bold">
                <h3>Streak goal</h3>
                <span className="text-ember-deep">
                  {Math.min(progress.streak, goal)} of {goal} days
                </span>
              </div>
              <div className="flex">
                <Bar value={progress.streak} max={goal} label="Streak goal progress" color="var(--color-ember)" className="h-5" />
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 rounded-2xl bg-[#d6edff] p-4">
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-bold leading-tight">{progress.freezes} of 2 streak freezes</h3>
              <p className="text-[15px] font-semibold leading-snug">Used for you if you miss a day.</p>
            </div>
            {[0, 1].map((i) => (
              <FreezeIcon key={i} className="h-12 w-12 shrink-0" dim={i >= progress.freezes} />
            ))}
          </div>

          <div>
            <h3 className="mb-2 text-xl font-bold">Last 35 days</h3>
            <StreakCalendar calendar={progress.calendar} perfect={progress.perfect} />
          </div>
        </div>
      </div>
    </div>
  )
}
