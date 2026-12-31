import type { Progress } from '../types'
import { formatRemainingTime } from './helpers'
import { Bar } from './Bar'
import { CloseIcon, FlameIcon, FreezeIcon, ShieldIcon } from './Icons'
import { Modal } from './Modal'
import { StreakCalendar } from './StreakCalendar'

interface StreakPanelProps {
  progress: Progress
  onClose(): void
}

export function StreakPanel({ progress, onClose }: StreakPanelProps) {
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
    <Modal label="Your streak" onClose={onClose}>
      <div className="relative overflow-hidden bg-gold-pale px-5 pb-6 pt-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close streak panel"
          className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-xl"
        >
          <CloseIcon />
        </button>
        <div className="relative flex items-center justify-between gap-3 pr-8">
          <div>
            <p aria-hidden="true" className="font-folk text-7xl leading-[1.05] text-wine">{progress.streak}</p>
            <h2 className="text-3xl font-extrabold leading-tight">
              <span className="sr-only">{progress.streak} </span>day streak
            </h2>
            <p className="mt-1 text-[17px] font-bold leading-snug">{statusText}</p>
          </div>
          <FlameIcon className="h-32 w-32 shrink-0 max-[359px]:h-24 max-[359px]:w-24" halo={progress.perfect} />
        </div>
      </div>

      <div className="space-y-6 px-5 py-6">
        {progress.earnBack && (
          <div className="flex items-center gap-3 rounded-2xl bg-berry-pale p-4">
            <ShieldIcon className="h-12 w-12 shrink-0" />
            <div className="min-w-0">
              <p className="text-xl font-bold leading-tight">Earn your streak back</p>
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
            <div className="mb-1.5 flex justify-between text-xl font-bold">
              <h3>Streak goal</h3>
              <span className="text-ember-deep">
                {progress.streak >= goal ? `${goal} days reached!` : `${progress.streak} of ${goal} days`}
              </span>
            </div>
            <div className="flex">
              <Bar value={progress.streak} max={goal} label="Streak goal progress" color="var(--color-ember)" />
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 border-y-2 border-dashed border-seam py-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-bold leading-tight">{progress.freezes} of 2 streak freezes</h3>
            <p className="text-[15px] font-semibold leading-snug">Used for you if you miss a day.</p>
          </div>
          {[0, 1].map((i) => (
            <FreezeIcon key={i} className="h-12 w-12 shrink-0" dim={i >= progress.freezes} />
          ))}
        </div>

        <div>
          <h3 className="mb-2 folk-type text-xl">Your days</h3>
          <StreakCalendar calendar={progress.calendar} perfect={progress.perfect} />
        </div>
      </div>
    </Modal>
  )
}
