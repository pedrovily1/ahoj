import { useState, type ReactNode } from 'react'
import { setSetting, useSetting } from '../settings'
import { hints } from '../engine/vocab'
import type { Achievement, Progress, Section } from '../types'
import { BackupCard } from './Backup'
import { Bar } from './Bar'
import { paint, type Color } from './colors'
import { computeWeeklyChart } from './helpers'
import { BackIcon, CalendarIcon, CapIcon, CrownIcon, FlameIcon, LearnIcon, LightningIcon, MedalIcon, TargetIcon } from './Icons'
import { InstallCard } from './InstallCard'
import { PostcardAlbum, PostcardsPreview } from './Postcards'
import { Tatras } from './Scenery'
import { Stork } from './Stork'
import { StreakCalendar } from './StreakCalendar'
import { Tappable } from './Tappable'

type Icon = (p: { className?: string }) => ReactNode

const BADGES: Record<string, { color: Color; Icon: Icon }> = {
  flame: { color: 'berry', Icon: FlameIcon },
  sage: { color: 'leaf', Icon: CapIcon },
  diligent: { color: 'sky', Icon: LearnIcon },
  sharpshooter: { color: 'plum', Icon: TargetIcon },
  weekender: { color: 'ember', Icon: CalendarIcon },
  champion: { color: 'sky', Icon: CrownIcon },
}

function AchievementRow({ item }: { item: Achievement }) {
  const { color, Icon } = BADGES[item.id] ?? { color: 'leaf', Icon: MedalIcon }
  return (
    <li className="flex items-center gap-4 p-4">
      <span
        className="relative flex h-24 w-20 shrink-0 flex-col items-center justify-between overflow-hidden rounded-2xl pb-2 pt-3 text-white"
        style={{ ...paint(color), background: 'var(--c)', boxShadow: 'inset 0 -5px 0 var(--d)' }}
      >
        <span className="folk absolute inset-0 opacity-15" aria-hidden="true" />
        <Icon className="relative h-11 w-11" />
        <span className="relative font-display text-[15px] font-bold leading-5">{item.level > 0 ? `Level ${item.level}` : 'New'}</span>
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xl font-extrabold leading-tight"><Tappable parts={hints(item.title)} /></h3>
          <span className="shrink-0 text-[15px] font-bold text-soft">
            {Math.min(item.progress, item.goal)}/{item.goal}
          </span>
        </div>
        <div className="my-1.5 flex">
          <Bar value={item.progress} max={item.goal} label={item.title} />
        </div>
        <p className="text-[15px] font-semibold leading-snug text-soft">{item.description}</p>
      </div>
    </li>
  )
}

const achievementList = 'divide-y-2 divide-line rounded-3xl border-2 border-line'

function Switch({ setting, title, detail }: { setting: 'dev' | 'sounds'; title: string; detail: string }) {
  const on = useSetting(setting)
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setSetting(setting, !on)}
      className="flex w-full items-center justify-between gap-4 p-4 text-left"
    >
      <span>
        <span className="block font-display text-xl font-bold leading-tight">{title}</span>
        <span className="block text-[15px] font-semibold leading-snug text-soft">{detail}</span>
      </span>
      <span aria-hidden="true" className={`flex h-8 w-14 shrink-0 rounded-full p-1 transition-colors ${on ? 'bg-leaf' : 'bg-[#8fa3b3]'}`}>
        <span className={`h-6 w-6 rounded-full bg-white transition-transform ${on ? 'translate-x-6' : ''}`} />
      </span>
    </button>
  )
}

export function ProfileScreen({ progress, sections }: { progress: Progress; sections: Section[] }) {
  const [page, setPage] = useState<'achievements' | 'postcards' | null>(null)
  const chart = computeWeeklyChart(progress.history)
  const last = chart.points[chart.points.length - 1]

  function show(next: typeof page) {
    setPage(next)
    window.scrollTo(0, 0)
  }

  if (page === 'postcards') return <PostcardAlbum sections={sections} completed={progress.completed} onBack={() => show(null)} />

  if (page === 'achievements') {
    return (
      <div className="px-4 py-5">
        <div className="mb-4 flex items-center gap-3">
          <button type="button" aria-label="Back to profile" onClick={() => show(null)} className="p-1 text-soft">
            <BackIcon className="h-7 w-7" />
          </button>
          <h1 className="text-3xl font-extrabold leading-none">Achievements</h1>
        </div>
        <ul className={achievementList}>
          {progress.achievements.map((a) => <AchievementRow key={a.id} item={a} />)}
        </ul>
      </div>
    )
  }

  const stats: { Icon: Icon; value: number; label: string; tint: string }[] = [
    { Icon: FlameIcon, value: progress.streak, label: 'Day streak', tint: '#ffe0c9' },
    { Icon: LightningIcon, value: progress.xp, label: 'Total XP', tint: '#fff0c2' },
    { Icon: LearnIcon, value: progress.lessonsDone, label: 'Lessons', tint: '#ffdce6' },
    { Icon: TargetIcon, value: progress.perfectLessons, label: 'Perfect lessons', tint: '#d3f3e2' },
  ]

  return (
    <>
      <header className="relative h-60 overflow-hidden bg-[linear-gradient(#7c4fe0,#b79bf5)]" style={paint('plum')}>
        <Tatras className="absolute inset-x-0 bottom-0 h-36" />
        <h1 className="absolute left-4 top-5 text-4xl font-extrabold leading-none text-white">Profile</h1>
        <Stork className="absolute bottom-2 left-1/2 h-48 -translate-x-1/2" />
      </header>

      <div className="space-y-7 px-4 py-6">
        <section aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="mb-2 text-2xl font-extrabold">Statistics</h2>
          <dl className="grid grid-cols-2 gap-3">
            {stats.map(({ Icon, value, label, tint }) => (
              <div key={label} className="flex items-center gap-2.5 rounded-2xl p-3" style={{ background: tint }}>
                <Icon className="h-11 w-11 shrink-0" />
                <div className="flex min-w-0 flex-col-reverse">
                  <dt className="text-sm font-bold leading-tight">{label}</dt>
                  <dd className="font-display text-2xl font-extrabold leading-none">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        <PostcardsPreview sections={sections} completed={progress.completed} onOpen={() => show('postcards')} />

        <section aria-labelledby="weekly-xp-heading" className="rounded-3xl border-2 border-line p-4">
          <div className="mb-1 flex items-baseline justify-between">
            <h2 id="weekly-xp-heading" className="text-2xl font-extrabold">XP this week</h2>
            <span className="font-display text-lg font-bold text-sky-deep">
              {chart.points.reduce((sum, p) => sum + p.xp, 0)} XP
            </span>
          </div>
          {last ? (
            <svg
              viewBox="0 0 280 122"
              className="w-full"
              role="img"
              aria-label={`XP per day: ${chart.points.map((p) => `${p.label} ${p.xp}`).join(', ')}`}
            >
              {[14, 55, 96].map((y) => (
                <path key={y} d={`M10 ${y}h260`} stroke="var(--color-line)" strokeWidth="1.5" />
              ))}
              <polygon
                points={`${chart.points[0].x},96 ${chart.polyline} ${last.x},96`}
                fill="var(--color-sky)"
                opacity="0.15"
              />
              <polyline
                points={chart.polyline}
                fill="none"
                stroke="var(--color-sky)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {chart.points.map((p) => (
                <g key={p.day}>
                  <circle cx={p.x} cy={p.y} r="5" fill="var(--color-sky)" stroke="#fff" strokeWidth="2" />
                  <text x={p.x} y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-soft)">
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          ) : (
            <p className="py-6 text-center font-semibold text-soft">Finish a lesson to start your chart.</p>
          )}
        </section>

        <section aria-labelledby="achievements-heading">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 id="achievements-heading" className="text-2xl font-extrabold">Achievements</h2>
            {progress.achievements.length > 3 && (
              <button type="button" onClick={() => show('achievements')} className="font-display text-lg font-bold text-sky-deep">
                View all
              </button>
            )}
          </div>
          <ul className={achievementList}>
            {progress.achievements.slice(0, 3).map((a) => <AchievementRow key={a.id} item={a} />)}
          </ul>
        </section>

        <section aria-labelledby="profile-calendar-heading" className="rounded-3xl border-2 border-line p-4">
          <h2 id="profile-calendar-heading" className="mb-3 text-2xl font-extrabold">Streak calendar</h2>
          <StreakCalendar calendar={progress.calendar} perfect={progress.perfect} />
        </section>

        <InstallCard />
        <BackupCard progress={progress} />

        <section aria-labelledby="settings-heading">
          <h2 id="settings-heading" className="mb-2 text-2xl font-extrabold">Settings</h2>
          <div className="divide-y-2 divide-line rounded-3xl border-2 border-line">
            <Switch setting="sounds" title="Lesson sounds" detail="Short sounds for right and wrong answers." />
            <Switch setting="dev" title="Developer mode" detail="Open any lesson or postcard, see all answers and test the chests. None of that is saved." />
          </div>
        </section>
      </div>
    </>
  )
}
