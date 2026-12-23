import { useState } from 'react'
import type { Achievement, Progress } from '../types'
import { computeWeeklyChart } from './helpers'
import { BadgeIcon, FlameIcon, LightningIcon } from './Icons'
import { CheckIcon, StarIcon } from './NodeIcons'
import { StreakCalendar } from './StreakCalendar'

function AchievementCard({ item }: { item: Achievement }) {
  const pct = Math.min(100, Math.round((item.progress / (item.goal || 1)) * 100))
  return (
    <li className="flex items-center gap-3.5 rounded-2xl border-2 border-slate-200 bg-white p-3.5">
      <BadgeIcon level={item.level} className="h-12 w-12 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate text-base font-extrabold text-slate-900">{item.title}</h3>
          <span className="shrink-0 text-xs font-extrabold text-slate-500">
            {Math.min(item.progress, item.goal)}/{item.goal}
          </span>
        </div>
        <p className="mt-0.5 text-xs font-medium text-slate-600">{item.description}</p>
        <div
          role="progressbar"
          aria-label={item.title}
          aria-valuemin={0}
          aria-valuemax={item.goal}
          aria-valuenow={Math.min(item.progress, item.goal)}
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200"
        >
          <div
            className="h-full rounded-full bg-amber-400 transition-[width] motion-reduce:transition-none"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </li>
  )
}

export function ProfileScreen({ progress }: { progress: Progress }) {
  const [showAllAchievements, setShowAllAchievements] = useState(false)
  const chart = computeWeeklyChart(progress.history)

  if (showAllAchievements) {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Achievements</h1>
          <button
            type="button"
            onClick={() => setShowAllAchievements(false)}
            className="rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500"
          >
            Back
          </button>
        </div>

        <ul className="space-y-3">
          {progress.achievements.map((a) => (
            <AchievementCard key={a.id} item={a} />
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Profile</h1>
        <p className="mt-1 text-sm font-medium text-slate-600">Your Slovak learning progress.</p>
      </header>

      <section aria-labelledby="stats-heading" className="space-y-3">
        <h2 id="stats-heading" className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          Statistics
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-3.5">
            <FlameIcon className="h-7 w-7 shrink-0 text-orange-500" halo={progress.perfect} />
            <div>
              <p className="text-lg font-extrabold text-slate-900">{progress.streak}</p>
              <p className="text-xs font-bold text-slate-500">Day streak</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-3.5">
            <LightningIcon className="h-7 w-7 shrink-0 text-amber-500" />
            <div>
              <p className="text-lg font-extrabold text-slate-900">{progress.xp}</p>
              <p className="text-xs font-bold text-slate-500">Total XP</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-lg font-extrabold text-slate-900">{progress.lessonsDone}</p>
              <p className="text-xs font-bold text-slate-500">Lessons done</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-3.5">
            <StarIcon className="h-7 w-7 shrink-0 text-sky-500" />
            <div>
              <p className="text-lg font-extrabold text-slate-900">{progress.perfectLessons}</p>
              <p className="text-xs font-bold text-slate-500">Perfect lessons</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="weekly-xp-heading" className="rounded-2xl border-2 border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="weekly-xp-heading" className="text-base font-extrabold text-slate-900">
            XP this week
          </h2>
          <span className="text-xs font-bold text-slate-500">
            {chart.points.reduce((sum, p) => sum + p.xp, 0)} XP total
          </span>
        </div>

        {chart.points.length > 0 ? (
          <svg
            viewBox="0 0 280 132"
            className="h-36 w-full"
            role="img"
            aria-label={`XP earned over the last ${chart.points.length} days`}
          >
            <line x1="18" y1="96" x2="262" y2="96" className="stroke-slate-200" strokeWidth="1.5" />
            <polyline
              fill="none"
              points={chart.polyline}
              className="stroke-emerald-500"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {chart.points.map((p) => (
              <g key={p.day}>
                <circle cx={p.x} cy={p.y} r="4.5" className="fill-emerald-500 stroke-white" strokeWidth="2" />
                <text x={p.x} y="118" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">
                  {p.label}
                </text>
              </g>
            ))}
          </svg>
        ) : (
          <p className="py-6 text-center text-sm text-slate-500">Complete a lesson to see your weekly chart.</p>
        )}
      </section>

      <section aria-labelledby="profile-calendar-heading" className="rounded-2xl border-2 border-slate-200 bg-white p-4">
        <h2 id="profile-calendar-heading" className="mb-3 text-base font-extrabold text-slate-900">
          Streak calendar
        </h2>
        <StreakCalendar calendar={progress.calendar} perfect={progress.perfect} />
      </section>

      <section aria-labelledby="achievements-preview-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="achievements-preview-heading" className="text-base font-extrabold text-slate-900">
            Achievements
          </h2>
          {progress.achievements.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAllAchievements(true)}
              className="text-xs font-extrabold uppercase tracking-wide text-sky-600 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              View all
            </button>
          )}
        </div>

        <ul className="space-y-3">
          {progress.achievements.slice(0, 3).map((a) => (
            <AchievementCard key={a.id} item={a} />
          ))}
        </ul>
      </section>
    </div>
  )
}
