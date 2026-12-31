import { useState, type ReactNode } from 'react'
import { device } from '../reminders'
import { setSetting, useSetting } from '../settings'
import { hints } from '../engine/vocab'
import type { Achievement, Progress, Section } from '../types'
import { BackupCard } from './Backup'
import { Bar } from './Bar'
import { paint, type Color } from './colors'
import { CHART_ROWS, computeWeeklyChart } from './helpers'
import { CalendarIcon, CapIcon, CrownIcon, FlameIcon, LearnIcon, MedalIcon, TargetIcon } from './Icons'
import { InstallCard } from './InstallCard'
import { Numbers, PageScene } from './LessonArt'
import { PostcardAlbum, PostcardsPreview } from './Postcards'
import { StreakCalendar } from './StreakCalendar'
import { RemindersScreen } from './RemindersScreen'
import { ReminderTests } from './ReminderTests'
import { Tappable } from './Tappable'
import { PageHeading, RowLink, Toggle } from './Toggle'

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
    <li className="flex items-center gap-4 py-4">
      <span className="w-20 shrink-0">
        <span aria-hidden="true" className="block h-1.5 rounded-full bg-ink" />
        <span className="cloth mx-1.5 flex h-24 flex-col items-center bg-(--c) pt-2 text-white" style={paint(color)}>
          <Icon className="h-11 w-11" />
          <span className="font-mono text-[13px] leading-5">{item.level > 0 ? `Level ${item.level}` : 'New'}</span>
        </span>
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xl font-extrabold leading-tight"><Tappable parts={hints(item.title)} /></h3>
          <span className="shrink-0 font-mono text-[14px] text-soft">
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

const achievementList = 'seamed'

function Switch({ setting, ...text }: { setting: 'dev' | 'sounds'; title: string; detail: string }) {
  return <Toggle on={useSetting(setting)} onChange={(on) => setSetting(setting, on)} {...text} />
}

export function ProfileScreen({ progress, sections }: { progress: Progress; sections: Section[] }) {
  const [page, setPage] = useState<'achievements' | 'postcards' | 'reminders' | 'tests' | null>(null)
  const dev = useSetting('dev')
  const chart = computeWeeklyChart(progress.history)

  function show(next: typeof page) {
    setPage(next)
    window.scrollTo(0, 0)
  }

  if (page === 'postcards') return <PostcardAlbum sections={sections} completed={progress.completed} onBack={() => show(null)} />

  if (page === 'reminders') return <RemindersScreen onBack={() => show(null)} />
  if (page === 'tests' && dev) return <ReminderTests progress={progress} sections={sections} onBack={() => show(null)} />

  if (page === 'achievements') {
    return (
      <div className="px-4 py-5">
        <PageHeading title="Achievements" onBack={() => show(null)} />
        <ul className={achievementList}>
          {progress.achievements.map((a) => <AchievementRow key={a.id} item={a} />)}
        </ul>
      </div>
    )
  }

  return (
    <>
      <PageScene title="Profile" detail="Your journey so far.">
        <h2 className="flex items-center gap-2 text-[38px] leading-[1.2]">
          <FlameIcon className="h-10 w-10" halo={progress.perfect} />{progress.streak}<span className="sr-only"> </span>
        </h2>
        <p className="font-mono text-[14px]">day streak</p>
      </PageScene>

      <div className="space-y-8 px-4 py-6">
        <Numbers of={[
          { label: 'Total XP', look: 'text-ochre', value: progress.xp },
          { label: 'Lessons', look: 'text-wine', value: progress.lessonsDone },
          { label: 'Perfect', look: 'text-leaf', value: progress.perfectLessons },
        ]} />

        <PostcardsPreview sections={sections} completed={progress.completed} onOpen={() => show('postcards')} />

        <section aria-labelledby="weekly-xp-heading" >
          <div className="mb-3 flex items-baseline justify-between">
            <h2 id="weekly-xp-heading" className="text-2xl font-extrabold">XP this week</h2>
            <span className="font-mono text-[15px] text-soft">
              {chart.points.reduce((sum, p) => sum + p.xp, 0)} XP
            </span>
          </div>
          {chart.points.length ? (
            <div role="img" aria-label={`XP per day: ${chart.points.map((p) => `${p.label} ${p.xp}`).join(', ')}`} className="flex justify-between">
              {chart.points.map((p, i) => (
                <span key={p.day} className="flex flex-col items-center gap-1 font-mono text-[13px] text-soft">
                  <span className="relative w-[30px]" style={{ height: CHART_ROWS * 10 }}>
                    <span className="crosses absolute inset-0 bg-line" />
                    <span className={`crosses absolute inset-x-0 bottom-0 ${i === chart.points.length - 1 ? 'bg-ochre' : 'bg-wine'}`} style={{ height: p.rows * 10 }} />
                  </span>
                  {p.label}
                </span>
              ))}
            </div>
          ) : (
            <p className="py-6 text-center font-semibold text-soft">Finish a lesson to start your chart.</p>
          )}
        </section>

        <section aria-labelledby="achievements-heading">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 id="achievements-heading" className="text-2xl font-extrabold">Achievements</h2>
            {progress.achievements.length > 3 && (
              <button type="button" onClick={() => show('achievements')} className="text-lg font-bold text-wine">
                View all
              </button>
            )}
          </div>
          <ul className={achievementList}>
            {progress.achievements.slice(0, 3).map((a) => <AchievementRow key={a.id} item={a} />)}
          </ul>
        </section>

        <section aria-labelledby="profile-calendar-heading">
          <h2 id="profile-calendar-heading" className="mb-3 text-2xl font-extrabold">Streak calendar</h2>
          <StreakCalendar calendar={progress.calendar} perfect={progress.perfect} />
        </section>

        <InstallCard />
        <BackupCard progress={progress} />

        <section aria-labelledby="settings-heading">
          <h2 id="settings-heading" className="mb-2 text-2xl font-extrabold">Settings</h2>
          <div className="seamed">
            {device() && <RowLink title="Reminders" detail="When and how your stork calls, the app icon and the widget." onOpen={() => show('reminders')} />}
            <Switch setting="sounds" title="Lesson sounds" detail="Short sounds for right and wrong answers." />
            <Switch setting="dev" title="Developer mode" detail="Open any lesson or postcard, see all answers and test the chests. None of that is saved." />
            {dev && <RowLink title="Test reminders" detail="Every message, mood, app icon and widget." onOpen={() => show('tests')} />}
          </div>
        </section>
      </div>
    </>
  )
}
