import { useState } from 'react'
import type { Progress } from '../types'
import { DAILY_GOALS, STREAK_GOALS } from './helpers'
import { FlameIcon } from './Icons'
import { StorkMascot } from './StorkMascot'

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

  return (
    <section
      aria-label="Welcome to Ahoj"
      className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-between py-6"
    >
      <div className="flex items-center justify-center gap-2" aria-label={`Step ${step + 1} of 3`}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-2.5 rounded-full transition-all motion-reduce:transition-none ${
              i === step ? 'w-8 bg-emerald-500' : i < step ? 'w-3 bg-emerald-300' : 'w-3 bg-slate-200'
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <div className="my-8 flex flex-col items-center text-center">
          <StorkMascot className="h-28 w-28" />
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
            Ahoj! Let&apos;s learn Slovak
          </h1>
          <p className="mt-3 max-w-xs text-base font-medium text-slate-600">
            Short, friendly lessons you can finish in a few minutes a day.
          </p>
        </div>
      )}

      {step === 1 && (
        <div className="my-6 space-y-4">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Pick a daily goal
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-600">
              You can change this anytime in the Shop.
            </p>
          </div>
          <div className="space-y-2.5">
            {DAILY_GOALS.map((g) => {
              const selected = dailyGoal === g.xp
              return (
                <button
                  key={g.xp}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setDailyGoal(g.xp)}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2 ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <p className="text-base font-extrabold">{g.label}</p>
                    <p className="text-xs font-medium text-slate-500">{g.detail}</p>
                  </div>
                  <span className="text-sm font-extrabold text-emerald-700">{g.xp} XP / day</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="my-6 space-y-4">
          <div className="flex flex-col items-center text-center">
            <FlameIcon className="h-14 w-14 text-orange-500" />
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
              Commit to a streak goal
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-600">
              Learners who set a streak goal are much more likely to stick with Slovak.
            </p>
          </div>
          <div className="space-y-2.5">
            {STREAK_GOALS.map((g) => {
              const selected = streakGoal === g.days
              return (
                <button
                  key={g.days}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setStreakGoal(g.days)}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2 ${
                    selected
                      ? 'border-orange-500 bg-orange-50 text-orange-950'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <p className="text-base font-extrabold">{g.days} day streak</p>
                    <p className="text-xs font-medium text-slate-500">{g.detail}</p>
                  </div>
                  <span className="text-sm font-extrabold text-orange-600">{g.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {step < 2 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 0 ? 1 : 2))}
            className="w-full rounded-2xl border-b-4 border-emerald-700 bg-emerald-500 px-5 py-3.5 text-base font-extrabold uppercase tracking-wide text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2"
          >
            {step === 0 ? 'Get started' : 'Continue'}
          </button>
        ) : (
          <button
            type="button"
            onClick={finish}
            className="w-full rounded-2xl border-b-4 border-emerald-700 bg-emerald-500 px-5 py-3.5 text-base font-extrabold uppercase tracking-wide text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2"
          >
            Commit &amp; start first lesson
          </button>
        )}
      </div>
    </section>
  )
}
