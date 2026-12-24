import { useState } from 'react'
import type { Progress } from '../types'
import { DamagedSave, RestoreButton } from './Backup'
import { Bar } from './Bar'
import { bigKey, face, paint } from './colors'
import { DAILY_GOALS, STREAK_GOALS } from './helpers'
import { BackIcon } from './Icons'
import { Cottage, Tatras } from './Scenery'
import { Stork, StorkSays } from './Stork'

function Options({ options, value, onPick }: {
  options: { value: number; title: string; detail: string; side: string }[]
  value: number
  onPick(v: number): void
}) {
  return (
    <div className="grid gap-3">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onPick(o.value)}
          className="tile flex items-center justify-between rounded-2xl px-5 py-3 text-left"
        >
          <span>
            <span className="block font-display text-xl font-bold leading-tight">{o.title}</span>
            <span className="block text-[15px] font-semibold text-soft">{o.detail}</span>
          </span>
          <span className="font-display text-lg font-bold">{o.side}</span>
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

  function finish() {
    progress.setDailyGoal(dailyGoal)
    progress.setStreakGoal(streakGoal)
    onDone()
  }

  if (step === 0) {
    return (
      <section
        aria-label="Welcome to Ahoj"
        style={paint('leaf')}
        className="relative flex min-h-dvh flex-col overflow-hidden bg-[linear-gradient(#1c8ee8,#8fd0ff_55%,#d9f1ff_75%)]"
      >
        <div className="px-6 pt-14 text-center text-white">
          <h1 className="animate-pop text-[5.5rem] font-extrabold leading-none">Ahoj!</h1>
          <p className="mx-auto mt-1 max-w-72 text-xl font-extrabold leading-snug">Learn Slovak in a few minutes a day.</p>
        </div>
        <div className="relative mt-auto">
          <Tatras className="h-72" />
          <Cottage className="absolute bottom-10 left-2 h-28" />
          <Stork pose="wave" className="absolute bottom-4 right-5 h-64" />
        </div>
        <div className="bg-[color-mix(in_srgb,var(--c)_82%,white)] px-4 pb-8 pt-2">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={bigKey}
            style={{ ...face('#fff', 'var(--color-leaf-deep)'), color: 'var(--color-leaf-deep)' }}
          >
            Get started
          </button>
          <RestoreButton progress={progress} className="mt-3 w-full py-2 font-display text-lg font-bold text-[#054d2f]">I have a backup</RestoreButton>
          <DamagedSave progress={progress} />
        </div>
      </section>
    )
  }

  return (
    <section aria-label="Set your goals" className="flex min-h-dvh flex-col px-4 pb-8 pt-5">
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Back" onClick={() => setStep(step === 1 ? 0 : 1)} className="p-1 text-[#8fa3b3]">
          <BackIcon />
        </button>
        <Bar value={step} max={3} label="Setup progress" />
      </div>

      <div className="my-7">
        <StorkSays pose={step === 1 ? 'stand' : 'cheer'} className="h-36">
          <h1 className="text-2xl font-bold leading-tight">
            {step === 1 ? 'How much Slovak do you want each day?' : 'How long can you keep a streak going?'}
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-soft">
            {step === 1 ? 'You can change this in the Shop.' : 'One lesson a day keeps it alive.'}
          </p>
        </StorkSays>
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

      <div className="mt-auto pt-8">
        <button type="button" onClick={step === 1 ? () => setStep(2) : finish} className={bigKey} style={paint('leaf')}>
          {step === 1 ? 'Continue' : 'Start my first lesson'}
        </button>
      </div>
    </section>
  )
}
