import { useEffect, useState } from 'react'
import type { Progress } from '../types'
import { DamagedSave, RestoreButton } from './Backup'
import { Bar } from './Bar'
import { bigKey, hills, paint } from './colors'
import { DAILY_GOALS, STREAK_GOALS } from './helpers'
import { BackIcon } from './Icons'
import { Cottage, Tatras } from './Scenery'
import { Banner, Scene } from './LessonArt'
import { Stork } from './Stork'

function Options({ options, value, onPick }: {
  options: { value: number; title: string; detail: string; side: string }[]
  value: number
  onPick(v: number): void
}) {
  return (
    <div className="grid gap-3 short:gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onPick(o.value)}
          className="tile flex items-center justify-between gap-3 rounded-2xl px-5 py-3 text-left short:min-h-12 short:px-4 short:py-1.5"
        >
          <span className="short:flex short:flex-wrap short:items-baseline short:gap-x-2.5">
            <span className="block text-xl font-bold leading-tight">{o.title}</span>
            <span className="block text-[15px] font-semibold text-soft">{o.detail}</span>
          </span>
          <span className="text-lg font-bold">{o.side}</span>
        </button>
      ))}
    </div>
  )
}

export function Onboarding(props: { progress: Progress; onDone(): void }) {
  const { progress, onDone } = props
  const [step, setStep] = useState<0 | 1 | 2>(0)
  const [dailyGoal, setDailyGoal] = useState<number>(progress.dailyGoal || 20)
  const [streakGoal, setStreakGoal] = useState<number>(7)

  // On a small phone the last step may have been scrolled.
  useEffect(() => { window.scrollTo(0, 0) }, [step])

  function finish() {
    progress.setDailyGoal(dailyGoal)
    progress.setStreakGoal(streakGoal)
    onDone()
  }

  if (step === 0) {
    return (
      <section
        aria-label="Welcome to Ahoj"
        style={hills}
        className="relative flex min-h-dvh flex-col overflow-hidden bg-cream"
      >
        <div className="px-6 pt-14 text-center short:pt-7 text-wine">
          <h1 className="animate-pop text-[5.5rem] font-extrabold leading-none">Ahoj!</h1>
          <p className="mx-auto mt-1 max-w-72 text-balance text-xl font-extrabold leading-snug">Learn Slovak in a few minutes a day.</p>
        </div>
        <div className="relative mt-auto">
          <Tatras className="h-72 short:h-56" />
          <Cottage className="absolute bottom-10 left-2 h-28 short:bottom-7 short:h-24" />
          <Stork pose="wave" className="absolute bottom-4 right-5 h-64 short:bottom-2 short:h-54" />
        </div>
        <div className="bg-[color-mix(in_srgb,var(--c)_82%,white)] px-4 pb-8 pt-2 short:pb-2">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={bigKey}
            style={paint('wine')}
          >
            Get started
          </button>
          <RestoreButton progress={progress} className="mt-3 w-full py-2 text-lg short:mt-1 font-bold text-wine">I have a backup</RestoreButton>
          <DamagedSave progress={progress} />
        </div>
      </section>
    )
  }

  return (
    <section aria-label="Set your goals" className="flex min-h-dvh flex-col px-4 pt-5 short:pt-2">
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Back" onClick={() => setStep(step === 1 ? 0 : 1)} className="-ml-2 grid h-11 w-11 shrink-0 place-items-center text-soft">
          <BackIcon />
        </button>
        <Bar value={step} max={3} label="Setup progress" />
      </div>

      <div className="mb-7 mt-5 short:my-2">
        <Scene pose={step === 1 ? 'stand' : 'cheer'}><Banner>
          <h1 className="text-[28px] leading-tight short:text-2xl">
            {step === 1 ? 'How much Slovak a day?' : 'How long a streak?'}
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-soft">
            {step === 1 ? 'You can change this in the Shop.' : 'One lesson a day keeps it alive.'}
          </p>
        </Banner></Scene>
      </div>

      {step === 1 ? (
        <Options
          options={DAILY_GOALS.map((g) => ({ value: g.xp, title: g.label, detail: g.detail, side: `${g.xp} XP` }))}
          value={dailyGoal}
          onPick={setDailyGoal}
        />
      ) : (
        <Options
          options={STREAK_GOALS.map((g) => ({ value: g.days, title: `${g.days} days`, detail: g.detail, side: g.label }))}
          value={streakGoal}
          onPick={setStreakGoal}
        />
      )}

      <div className="sticky bottom-0 mt-auto bg-cream pb-8 pt-5 short:pb-4 short:pt-3">
        <button type="button" onClick={step === 1 ? () => setStep(2) : finish} className={bigKey} style={paint('wine')}>
          {step === 1 ? 'Continue' : 'Start my first lesson'}
        </button>
      </div>
    </section>
  )
}
