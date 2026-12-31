import { useEffect, useMemo, useRef, useState } from 'react'
import type { Progress, Quest, StreakStatus } from '../types'
import { Chest } from './Chest'
import { bigKey, paint } from './colors'
import { clearFlights, flyGems } from './gems'
import { computeAfterLessonSteps, milestoneRewardGems } from './helpers'
import { FlameIcon, FreezeIcon, GemIcon } from './Icons'
import { Flag } from './JourneyArt'
import { LandmarkFigure } from './Landmark'
import { Finale, thread } from './LessonArt'
import { QuestRow } from './QuestsScreen'
import { Confetti } from './Scenery'
import { Story } from './Story'

function weekday(day: string) {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en', { weekday: 'short' })
}

export function AfterLesson(props: {
  before: { streak: number; streakStatus: StreakStatus; quests: Quest[]; postcard?: string }
  progress: Progress
  onDone(): void
}) {
  const { before, progress, onDone } = props
  // Fixed on arrival, so claiming a quest here cannot reshuffle the steps.
  const [all] = useState(() => computeAfterLessonSteps(before, progress))
  // The present for a milestone belongs to the news of the streak, so both share one screen.
  const [steps] = useState(() => all.filter((s) => s !== 'milestone'))
  const milestone = all.includes('milestone')
  const [gemsWaiting] = useState(() => progress.quests.some((q) => q.progress >= q.goal && !q.claimed))
  const [index, setIndex] = useState(0)
  const week = useMemo(() => progress.calendar.slice(-7), [progress.calendar])

  useEffect(() => {
    if (steps.length === 0) onDone()
  }, [steps.length, onDone])

  // A lesson or a long postcard may have left the page scrolled down.
  // The braces matter: newer browsers return a promise here, and React would call it as a cleanup and crash.
  useEffect(() => {
    window.scrollTo(0, 0)
    return clearFlights
  }, [index])

  const current = steps[index]

  // A milestone's gems were counted with the lesson, so here they only need to be seen arriving.
  const present = useRef<HTMLDivElement>(null)
  const [presentOpen, setPresentOpen] = useState(false)
  const { gems, streak } = progress
  useEffect(() => {
    if (current !== 'streak' || !milestone) return
    const timer = setTimeout(() => {
      setPresentOpen(true)
      const box = present.current?.getBoundingClientRect()
      if (box) flyGems(gems - milestoneRewardGems(streak), gems, box.x + box.width / 2, box.y + box.height * 0.35)
    }, 500)
    return () => clearTimeout(timer)
  }, [current, milestone, gems, streak])

  if (!current) return null

  const next = () => (index + 1 < steps.length ? setIndex(index + 1) : onDone())

  if (current === 'postcard') {
    return (
      <section aria-label="Lesson rewards" style={paint('sky')} className="flex min-h-dvh flex-col px-4 pt-10 text-center short:pt-5">
        <Confetti />
        <h1 className="relative z-20 animate-pop text-[46px] leading-[1.1] text-wine max-[359px]:text-[40px]">New postcard!</h1>
        <p className="relative z-20 mb-5 mt-1 text-balance text-lg font-semibold leading-snug">You finished the unit. Find it in your album on the Profile tab.</p>
        {before.postcard && (
          <div className="mx-auto max-w-sm animate-pop overflow-clip border-6 border-white text-left shadow-[0_6px_24px_rgb(26_11_10/0.25)]">
            <LandmarkFigure unitId={before.postcard} />
            <Story unitId={before.postcard} />
          </div>
        )}
        {/* A postcard is longer than the screen, so the button stays in view. */}
        <div className="sticky bottom-0 z-20 -mx-4 mt-auto border-t-2 border-line bg-cream px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 short:pb-5 short:pt-3">
          <button type="button" onClick={next} className={bigKey} style={paint('wine')}>Continue</button>
        </div>
      </section>
    )
  }

  return (
    <section aria-label="Lesson rewards">
      {current === 'streak' && (
        <Finale
          key="streak"
          confetti={milestone}
          gems={milestone}
          title={progress.streak === 1 ? 'Your streak has begun!' : `${progress.streak} day streak!`}
          detail={milestone ? 'That earns you a present.' : 'Come back tomorrow to keep it burning.'}
          prop={milestone ? (
            <div ref={present}><Chest key={String(presentOpen)} open={presentOpen} className="h-36 w-36 animate-pop max-[359px]:h-28 max-[359px]:w-28" /></div>
          ) : <div className="animate-pop">
            <FlameIcon className="h-40 w-40 max-[359px]:h-30 max-[359px]:w-30" halo={progress.perfect} />
            <span className="absolute inset-x-0 bottom-[12%] text-center font-folk text-5xl leading-none text-wine max-[359px]:text-4xl">{progress.streak}</span>
          </div>}
          onNext={next}
        >
          <ol className="mt-6 flex justify-between short:mt-3">
            {week.map((d, i) => (
              <li key={d.day} className="flex flex-col items-center gap-1 font-mono text-[14px] text-soft">
                <span className="relative block h-16 w-10">
                  <Flag pattern={thread(i)} state={d.status === 'done' ? 'completed' : 'locked'} turn={i === week.length - 1} />
                  {d.status === 'frozen' && <FreezeIcon className="absolute left-1.5 top-1 h-7 w-7" />}
                </span>
                {weekday(d.day)}
                <span className="sr-only">{d.status}</span>
              </li>
            ))}
          </ol>
          {milestone && (
            <div className="mt-6 flex gap-6 whitespace-nowrap font-folk text-[28px] leading-none max-[359px]:gap-4 max-[359px]:text-2xl short:mt-2">
              <span className="flex items-center gap-2"><GemIcon className="h-10 w-10 short:h-8 short:w-8" />{milestoneRewardGems(progress.streak)} gems</span>
              <span className="flex items-center gap-2"><FreezeIcon className="h-10 w-10 short:h-8 short:w-8" />1 freeze</span>
            </div>
          )}
        </Finale>
      )}

      {current === 'quests' && (
        <Finale key="quests" low gems={gemsWaiting} title="Quest progress" onNext={next}>
          <ul className="seamed mt-4 short:mt-2">
            {progress.quests.map((q) => (
              <QuestRow key={q.id} quest={q} onClaim={() => progress.claimQuest(q.id)} />
            ))}
          </ul>
        </Finale>
      )}
    </section>
  )
}
