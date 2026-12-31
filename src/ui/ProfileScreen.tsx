import { useState, type ReactNode } from 'react'
import { device } from '../reminders'
import { setSetting, useSetting } from '../settings'
import { hints } from '../engine/vocab'
import type { Achievement, Progress, Section } from '../types'
import { BackupCard } from './Backup'
import { Bar } from './Bar'
import { paint, type Color } from './colors'
import { closestAchievement, computeWeeklyChart } from './helpers'
import { CalendarIcon, CapIcon, CrownIcon, FlameIcon, LearnIcon, MedalIcon, TargetIcon } from './Icons'
import { InstallCard } from './InstallCard'
import { Numbers, PageScene } from './LessonArt'
import { PostcardAlbum, PostcardsPreview } from './Postcards'
import { StreakPanel } from './StreakPanel'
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

/** A level still to reach hangs as bare linen. */
function Pennant({ item, small }: { item: Achievement; small?: boolean }) {
  const { color, Icon } = BADGES[item.id] ?? { color: 'leaf', Icon: MedalIcon }
  const won = item.level > 0
  return (
    <span className="block">
      <span aria-hidden="true" className="block h-1.5 rounded-full bg-ink" />
      <span className={`cloth flex flex-col items-center pt-2 ${won ? 'bg-(--c) text-white' : 'bg-line text-soft'} ${small ? 'mx-0.5 h-19' : 'mx-1.5 h-24'}`} style={paint(color)}>
        <span className={won ? '' : 'opacity-45 grayscale'}><Icon className={small ? 'h-8 w-8' : 'h-11 w-11'} /></span>
        <span className="font-mono text-[13px] leading-5">
          {small ? <><span className="sr-only">{item.title}, level </span>{item.level}</> : `Level ${item.level}`}
        </span>
      </span>
    </span>
  )
}

function AchievementRow({ item, bare }: { item: Achievement; bare?: boolean }) {
  const top = item.progress >= item.goal
  return (
    <li className="flex items-center gap-4 py-4">
      {!bare && <span className="w-20 shrink-0"><Pennant item={item} /></span>}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xl font-extrabold leading-tight"><Tappable parts={hints(item.title)} /></h3>
          {!top && (
            <span className="shrink-0 font-mono text-[14px] text-soft">
              {item.progress.toLocaleString('en')}/{item.goal.toLocaleString('en')}
            </span>
          )}
        </div>
        <div className="my-1.5 flex">
          <Bar value={item.progress} max={item.goal} label={item.title} />
        </div>
        <p className="text-[15px] font-semibold leading-snug text-soft">{top ? 'Every level reached!' : item.description.replace(/\d{4,}/, (n) => Number(n).toLocaleString('en'))}</p>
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
  const [streakOpen, setStreakOpen] = useState(false)
  const next = closestAchievement(progress.achievements)
  const chart = computeWeeklyChart(progress.history)

  function show(to: typeof page) {
    setPage(to)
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
      <PageScene title="Profile">
        <h2 className="flex items-center gap-2 text-[34px] leading-[1.2]">
          <FlameIcon className="h-9 w-9" halo={progress.perfect} />{progress.streak}<span className="sr-only"> </span>
        </h2>
        <p className="font-mono text-[14px]">day streak</p>
      </PageScene>

      <div className="space-y-8 px-4 py-6">
        <Numbers of={[
          { label: 'Total XP', look: 'text-ochre', value: progress.xp.toLocaleString('en') },
          { label: 'Lessons', look: 'text-wine', value: progress.lessonsDone.toLocaleString('en') },
          { label: 'Perfect', look: 'text-leaf', value: progress.perfectLessons.toLocaleString('en') },
        ]} />

        <PostcardsPreview sections={sections} completed={progress.completed} onOpen={() => show('postcards')} />

        <section aria-labelledby="weekly-xp-heading" className="pb-7">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 id="weekly-xp-heading" className="text-2xl font-extrabold">Last 7 days</h2>
            <span className="mr-auto font-mono text-[15px] text-soft">
              {chart.points.reduce((sum, p) => sum + p.xp, 0)} XP
            </span>
            <button type="button" onClick={() => setStreakOpen(true)} className="-my-2 min-h-11 text-lg font-bold text-wine">Calendar</button>
          </div>
          {chart.points.length ? (
            <div role="img" aria-label={`XP per day: ${chart.points.map((p) => `${p.label} ${p.xp}`).join(', ')}`} className="grid grid-cols-7 border-b-2 border-line text-center text-[13px]">
              {chart.points.map((p, i) => {
                const today = i === chart.points.length - 1
                return (
                  <span key={p.day} className="flex flex-col items-center">
                    <span className="flex h-28 w-full flex-col items-center justify-end gap-1">
                      {p.xp > 0 && <b className={today ? 'text-ink' : 'text-soft'}>{p.xp}</b>}
                      <span className={`w-6 rounded-t-md ${today ? 'bg-ochre' : 'bg-wine'}`} style={{ height: `${p.height * 0.8}%` }} />
                    </span>
                    <span className={`-mb-7 mt-1.5 ${today ? 'font-bold text-ink' : 'text-soft'}`}>{today ? 'Today' : p.label}</span>
                  </span>
                )
              })}
            </div>
          ) : (
            <p className="py-6 text-center font-semibold text-soft">Finish a lesson to start your chart.</p>
          )}
        </section>

        <section aria-labelledby="achievements-heading">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 id="achievements-heading" className="text-2xl font-extrabold">Achievements</h2>
            <button type="button" onClick={() => show('achievements')} className="-my-2 min-h-11 text-lg font-bold text-wine">View all</button>
          </div>
          <button type="button" onClick={() => show('achievements')} className="grid w-full grid-cols-6 gap-2">
            {progress.achievements.map((a) => <Pennant key={a.id} item={a} small />)}
          </button>
          {next && <ul><AchievementRow item={next} bare /></ul>}
        </section>

        <InstallCard />
        <BackupCard progress={progress} />

        <section aria-labelledby="settings-heading">
          <h2 id="settings-heading" className="mb-2 text-2xl font-extrabold">Settings</h2>
          <div className="seamed">
            {device() && <RowLink title="Reminders" detail="When and how your stork calls, the app icon and the widget." onOpen={() => show('reminders')} />}
            <Switch setting="sounds" title="Lesson sounds" detail="Short sounds for right and wrong answers." />
          </div>
        </section>

        <section aria-labelledby="testers-heading">
          <h2 id="testers-heading" className="mb-1 font-mono text-[14px] normal-case text-soft">For testers</h2>
          <div className="seamed">
            <Switch setting="dev" title="Developer mode" detail="Open any lesson or postcard, see all answers and test the chests. None of that is saved." />
            {dev && <RowLink title="Test reminders" detail="Every message, mood, app icon and widget." onOpen={() => show('tests')} />}
          </div>
        </section>
      </div>

      {streakOpen && <StreakPanel progress={progress} onClose={() => setStreakOpen(false)} />}
    </>
  )
}
