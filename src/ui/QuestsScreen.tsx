import { useEffect, useState } from 'react'
import type { Progress } from '../types'
import { formatRemainingTime } from './helpers'
import { GemIcon } from './Icons'
import { ChestIcon } from './NodeIcons'

export function QuestsScreen({ progress }: { progress: Progress }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!progress.timedChest) return
    const id = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(id)
  }, [progress.timedChest])

  const goalPct = Math.min(100, Math.round((progress.todayXp / (progress.dailyGoal || 1)) * 100))
  const chestRemaining = progress.timedChest ? formatRemainingTime(progress.timedChest.until, now) : null

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Quests</h1>
        <p className="mt-1 text-sm font-medium text-slate-600">
          Finish daily quests to earn gems and bonus freezes.
        </p>
      </header>

      <section
        aria-labelledby="daily-goal-heading"
        className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="daily-goal-heading" className="text-base font-extrabold text-emerald-950">
            Daily XP goal
          </h2>
          <span className="text-sm font-extrabold text-emerald-700">
            {progress.todayXp} / {progress.dailyGoal} XP
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Daily XP goal"
          aria-valuemin={0}
          aria-valuemax={progress.dailyGoal}
          aria-valuenow={Math.min(progress.todayXp, progress.dailyGoal)}
          className="mt-2.5 h-3.5 overflow-hidden rounded-full bg-white ring-1 ring-emerald-200"
        >
          <div
            className="h-full rounded-full bg-emerald-500 transition-[width] motion-reduce:transition-none"
            style={{ width: `${goalPct}%` }}
          />
        </div>
      </section>

      <section aria-labelledby="daily-quests-heading" className="space-y-3">
        <h2
          id="daily-quests-heading"
          className="text-xs font-extrabold uppercase tracking-wider text-slate-500"
        >
          Today&apos;s quests
        </h2>

        <ul className="space-y-3">
          {progress.quests.map((q) => {
            const pct = Math.min(100, Math.round((q.progress / (q.goal || 1)) * 100))
            const ready = q.progress >= q.goal && !q.claimed

            return (
              <li
                key={q.id}
                className="rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-extrabold text-slate-900">{q.label}</p>
                    <div className="mt-2 flex items-center gap-2.5">
                      <div
                        role="progressbar"
                        aria-label={q.label}
                        aria-valuemin={0}
                        aria-valuemax={q.goal}
                        aria-valuenow={Math.min(q.progress, q.goal)}
                        className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200"
                      >
                        <div
                          className={`h-full rounded-full transition-[width] motion-reduce:transition-none ${
                            q.claimed ? 'bg-emerald-500' : 'bg-amber-400'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-extrabold text-slate-600">
                        {Math.min(q.progress, q.goal)}/{q.goal}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-800 ring-1 ring-amber-200">
                      <GemIcon className="h-3.5 w-3.5 text-amber-500" />
                      +{q.reward}
                    </span>

                    {q.claimed ? (
                      <span className="text-xs font-extrabold uppercase tracking-wide text-emerald-600">
                        Claimed
                      </span>
                    ) : ready ? (
                      <button
                        type="button"
                        onClick={() => progress.claimQuest(q.id)}
                        className="rounded-2xl border-b-4 border-amber-600 bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-950 transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2"
                      >
                        Claim
                      </button>
                    ) : null}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="timed-chest-heading" className="space-y-3">
        <h2
          id="timed-chest-heading"
          className="text-xs font-extrabold uppercase tracking-wider text-slate-500"
        >
          Timed chest
        </h2>

        {progress.timedChest ? (
          <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-amber-950">
                <ChestIcon open={false} className="h-7 w-7" />
              </div>
              <div>
                <p className="text-base font-extrabold text-amber-950">
                  {progress.timedChest.kind === 'early-bird' ? 'Early Bird Chest' : 'Night Owl Chest'}
                </p>
                <p className="text-xs font-semibold text-amber-800">
                  {chestRemaining ? `Expires in ${chestRemaining}` : 'Claim before it expires'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => progress.claimTimedChest()}
              className="shrink-0 rounded-2xl border-b-4 border-amber-600 bg-amber-400 px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-amber-950 transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2"
            >
              Claim +30
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-4 text-slate-600">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <ChestIcon open={false} className="h-6 w-6" />
            </div>
            <p className="text-sm font-medium">
              Complete a lesson in the morning (06:00–12:00) or evening (18:00–24:00) to unlock a 30-gem bonus chest.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
