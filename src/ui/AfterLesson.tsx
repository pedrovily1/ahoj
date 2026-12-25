import { useEffect, useMemo, useRef, useState } from 'react'
import type { Progress, Quest, StreakStatus } from '../types'
import { Chest } from './Chest'
import { bigKey, face, paint } from './colors'
import { flyGems } from './gems'
import { computeAfterLessonSteps, milestoneRewardGems } from './helpers'
import { CheckIcon, FlameIcon, FreezeIcon, GemIcon } from './Icons'
import { LandmarkFigure } from './Landmark'
import { QuestRow } from './QuestsScreen'
import { Confetti } from './Scenery'
import { Stork } from './Stork'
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
  const [steps] = useState(() => computeAfterLessonSteps(before, progress))
  const [index, setIndex] = useState(0)
  const week = useMemo(() => progress.calendar.slice(-7), [progress.calendar])

  useEffect(() => {
    if (steps.length === 0) onDone()
  }, [steps.length, onDone])

  // A lesson or a long postcard may have left the page scrolled down.
  // The braces matter: newer browsers return a promise here, and React would call it as a cleanup and crash.
  useEffect(() => { window.scrollTo(0, 0) }, [index])

  const current = steps[index]

  // A milestone's gems were counted with the lesson, so here they only need to be seen arriving.
  const present = useRef<HTMLSpanElement>(null)
  const { gems, streak } = progress
  useEffect(() => {
    if (current !== 'milestone') return
    const timer = setTimeout(() => {
      const box = present.current?.getBoundingClientRect()
      if (box) flyGems(gems - milestoneRewardGems(streak), gems, box.x + box.width / 2, box.y + box.height / 2)
    }, 500)
    return () => clearTimeout(timer)
  }, [current, gems, streak])

  if (!current) return null

  const color = current === 'streak' ? 'ember' : current === 'milestone' ? 'plum' : null

  return (
    <section
      aria-label="Lesson rewards"
      style={color ? { background: `var(--color-${color})` } : undefined}
      className={`relative flex min-h-dvh flex-col px-4 pb-8 pt-10 ${color ? 'text-white' : ''}`}
    >
      {color && <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />}

      {current === 'postcard' && before.postcard && (
        <div className="relative my-auto text-center" style={paint('sky')}>
          <Confetti />
          <h1 className="text-4xl font-extrabold leading-tight">New postcard!</h1>
          <p className="mb-5 mt-1 text-lg font-bold">You finished the unit. Find it in your album on the Profile tab.</p>
          <div className="mx-auto max-w-sm animate-pop overflow-clip rounded-3xl border-4 border-white text-left shadow-[0_6px_24px_rgb(35_54_74/0.25)]">
            <LandmarkFigure unitId={before.postcard} />
            <Story unitId={before.postcard} />
          </div>
        </div>
      )}

      {current === 'streak' && (
        <div className="relative my-auto flex flex-col items-center text-center">
          <div className="relative animate-pop">
            <FlameIcon className="h-56 w-56" halo={progress.perfect} />
            <span className="absolute inset-x-0 bottom-7 font-display text-7xl font-extrabold leading-none text-ember-deep">
              {progress.streak}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-none">
            {progress.streak === 1 ? 'Your streak has begun!' : `${progress.streak} day streak!`}
          </h1>
          <ol className="mt-7 flex w-full max-w-sm justify-between rounded-3xl bg-white p-4 text-ink">
            {week.map((d) => (
              <li key={d.day} className="flex flex-col items-center gap-1.5 text-sm font-extrabold">
                {weekday(d.day)}
                <span
                  className={`grid h-9 w-9 place-items-center rounded-full text-white ${d.status === 'done' ? 'bg-ember' : 'bg-line'}`}
                >
                  {d.status === 'done' && <CheckIcon className="h-5 w-5" />}
                  {d.status === 'frozen' && <FreezeIcon className="h-8 w-8" />}
                  <span className="sr-only">{d.status}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-lg font-bold">Come back tomorrow to keep it burning.</p>
        </div>
      )}

      {current === 'milestone' && (
        <div className="relative my-auto flex flex-col items-center text-center">
          <Confetti />
          <Chest open className="h-48 w-48 animate-pop" />
          <h1 className="mt-4 text-4xl font-extrabold leading-tight">{progress.streak} days in a row!</h1>
          <p className="mt-1 text-lg font-bold">That earns you a present.</p>
          <div className="mt-6 flex gap-3 font-display text-xl font-extrabold text-ink">
            <span ref={present} className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3">
              <GemIcon className="h-9 w-9" />
              {milestoneRewardGems(progress.streak)} gems
            </span>
            <span className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3">
              <FreezeIcon className="h-9 w-9" />1 freeze
            </span>
          </div>
        </div>
      )}

      {current === 'quests' && (
        <div className="my-auto">
          <Stork pose="cheer" className="mx-auto h-48" />
          <h1 className="mb-5 mt-3 text-center text-4xl font-extrabold leading-none">Quest progress</h1>
          <ul className="divide-y-2 divide-line rounded-3xl border-2 border-line">
            {progress.quests.map((q) => (
              <QuestRow key={q.id} quest={q} onClaim={() => progress.claimQuest(q.id)} />
            ))}
          </ul>
        </div>
      )}

      {/* A postcard is longer than the screen, so there the button stays in view. */}
      <div className={`z-20 mt-8 ${current === 'postcard' ? 'sticky bottom-0 -mx-4 -mb-8 border-t-2 border-line bg-white px-4 pb-8 pt-4' : 'relative'}`}>
        <button
          type="button"
          onClick={() => (index + 1 < steps.length ? setIndex(index + 1) : onDone())}
          className={bigKey}
          style={color
            ? { ...face('#fff', `var(--color-${color}-deep)`), color: `var(--color-${color}-deep)` }
            : paint('leaf')}
        >
          Continue
        </button>
      </div>
    </section>
  )
}
