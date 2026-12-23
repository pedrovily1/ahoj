import { useEffect, useState } from 'react'
import type { Progress } from '../types'
import { DAILY_GOALS, formatRemainingTime } from './helpers'
import { GemIcon, LightningIcon, SnowflakeIcon } from './Icons'

export function ShopScreen({ progress }: { progress: Progress }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!progress.boostUntil) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [progress.boostUntil])

  const boostRemaining = formatRemainingTime(progress.boostUntil, now)
  const canBuyFreeze = progress.gems >= 200 && progress.freezes < 2
  const canBuyBoost = progress.gems >= 100 && !boostRemaining

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Shop</h1>
          <p className="mt-1 text-sm font-medium text-slate-600">Spend gems on streak protection and XP boosts.</p>
        </div>
        <div
          className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-amber-300 bg-amber-50 px-3.5 py-2 text-base font-extrabold text-amber-900"
          aria-label={`${progress.gems} gems`}
        >
          <GemIcon className="h-5 w-5 text-amber-500" />
          <span>{progress.gems}</span>
        </div>
      </header>

      <section aria-labelledby="shop-items-heading" className="space-y-3">
        <h2
          id="shop-items-heading"
          className="text-xs font-extrabold uppercase tracking-wider text-slate-500"
        >
          Power-ups
        </h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-slate-200 bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                <SnowflakeIcon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Streak Freeze</h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  Protects your streak if you miss a day. Held: <strong>{progress.freezes} / 2</strong>
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={!canBuyFreeze}
              onClick={() => progress.buy('freeze')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl border-b-4 border-sky-700 bg-sky-500 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-500"
            >
              <GemIcon className="h-4 w-4" />
              <span>{progress.freezes >= 2 ? 'Full' : '200'}</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-slate-200 bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <LightningIcon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Double XP (15 min)</h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  {boostRemaining
                    ? `Active now — ${boostRemaining} remaining`
                    : 'Earn 2× XP on every lesson for 15 minutes.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={!canBuyBoost}
              onClick={() => progress.buy('boost')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl border-b-4 border-amber-600 bg-amber-400 px-4 py-2 text-sm font-extrabold text-amber-950 transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-500"
            >
              <GemIcon className="h-4 w-4" />
              <span>{boostRemaining ? 'Active' : '100'}</span>
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="daily-goal-setting-heading" className="space-y-3">
        <h2
          id="daily-goal-setting-heading"
          className="text-xs font-extrabold uppercase tracking-wider text-slate-500"
        >
          Daily XP goal
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {DAILY_GOALS.map((g) => {
            const selected = progress.dailyGoal === g.xp
            return (
              <button
                key={g.xp}
                type="button"
                aria-pressed={selected}
                onClick={() => progress.setDailyGoal(g.xp)}
                className={`rounded-2xl border-2 border-b-4 p-3.5 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2 ${
                  selected
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                }`}
              >
                <p className="text-base font-extrabold">{g.label}</p>
                <p className="text-sm font-bold text-emerald-700">{g.xp} XP / day</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{g.detail}</p>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
