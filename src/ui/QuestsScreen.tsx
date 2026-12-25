import { useEffect, useState } from 'react'
import type { Progress, Quest } from '../types'
import { Bar } from './Bar'
import { Chest } from './Chest'
import { paint } from './colors'
import { useSetting } from '../settings'
import { useGemTest } from './gems'
import { formatRemainingTime } from './helpers'
import { CheckIcon, GemIcon, TargetIcon } from './Icons'
import { Stork } from './Stork'

const claimKey = 'key shrink-0 rounded-xl px-4 py-2 font-display text-base font-extrabold text-[#5a3b00]'

const testKey = 'shrink-0 rounded-xl border-2 border-ink px-3 py-1.5 font-display text-base font-extrabold'

/** One quest: its bar runs into the chest that holds the reward. `testGems` (developer mode) adds a button that only plays the reward. */
export function QuestRow({ quest: q, onClaim, testGems }: { quest: Quest; onClaim(): void; testGems?: number }) {
  const { testing, test } = useGemTest(testGems ?? 0)
  const ready = q.progress >= q.goal && !q.claimed
  return (
    <li className="flex items-center gap-3 p-4">
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg font-bold leading-tight">{q.label}</p>
        <div className="mt-1 flex items-center">
          <div className="relative flex flex-1">
            <Bar value={q.progress} max={q.goal} label={q.label} className="h-6" />
            <span aria-hidden="true" className="absolute inset-0 text-center text-[15px] font-extrabold leading-6">
              {Math.min(q.progress, q.goal)} / {q.goal}
            </span>
          </div>
          <Chest open={q.claimed || testing} className="relative -ml-3 h-12 w-12 shrink-0" />
        </div>
      </div>
      {testGems !== undefined && !ready ? (
        <button type="button" onClick={(e) => test(e, q.reward)} className={testKey}>
          Test {q.reward}
        </button>
      ) : q.claimed ? (
        <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-white">
          <CheckIcon className="h-5 w-5" />
          <span className="sr-only">Claimed</span>
        </span>
      ) : ready ? (
        <button type="button" onClick={onClaim} className={claimKey} style={paint('gold')}>
          Claim {q.reward}
        </button>
      ) : (
        <span className="flex w-14 items-center gap-1 font-display text-lg font-bold text-berry-deep">
          <GemIcon className="h-6 w-6" />
          {q.reward}
          <span className="sr-only">gems</span>
        </span>
      )}
    </li>
  )
}

export function QuestsScreen({ progress }: { progress: Progress }) {
  const dev = useSetting('dev')
  const { testing, test } = useGemTest(progress.gems)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!progress.timedChest) return
    const id = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(id)
  }, [progress.timedChest])

  const chest = progress.timedChest
  const chestRemaining = chest ? formatRemainingTime(chest.until, now) : null

  return (
    <>
      <header className="relative overflow-hidden bg-plum text-white">
        <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />
        <div className="relative flex items-end justify-between gap-2 px-4 pt-5">
          <div className="pb-7">
            <h1 className="text-4xl font-extrabold leading-none">Quests</h1>
            <p className="mt-2 max-w-52 text-[17px] font-bold leading-snug">Three new ones every day. Finish them for gems.</p>
          </div>
          <div className="relative mr-6 shrink-0 pt-6">
            <Chest open className="absolute -left-10 top-0 h-18 w-18 -rotate-12 max-[359px]:hidden" />
            <Stork pose="cheer" className="-mb-1 h-40" />
          </div>
        </div>
      </header>

      <div className="space-y-7 px-4 py-6">
        <section aria-labelledby="daily-goal-heading" className="flex items-center gap-3 rounded-3xl bg-[#d3f3e2] p-4">
          <TargetIcon className="h-13 w-13 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between font-display font-bold">
              <h2 id="daily-goal-heading" className="text-xl">
                {progress.todayXp >= progress.dailyGoal ? 'Daily goal done!' : 'Daily goal'}
              </h2>
              <span className="text-lg text-leaf-deep">
                {progress.todayXp} / {progress.dailyGoal} XP
              </span>
            </div>
            <div className="mt-1 flex">
              <Bar value={progress.todayXp} max={progress.dailyGoal} label="Daily XP goal" color="var(--color-leaf)" className="h-5" />
            </div>
          </div>
        </section>

        <section aria-labelledby="daily-quests-heading">
          <h2 id="daily-quests-heading" className="mb-2 text-2xl font-extrabold">Today&apos;s quests</h2>
          <ul className="divide-y-2 divide-line rounded-3xl border-2 border-line">
            {progress.quests.map((q) => (
              <QuestRow key={q.id} quest={q} onClaim={() => progress.claimQuest(q.id)} testGems={dev ? progress.gems : undefined} />
            ))}
          </ul>
          {dev && <p className="mt-2 text-[15px] font-bold">Developer mode: Test plays a reward without saving it.</p>}
        </section>

        <section aria-labelledby="timed-chest-heading">
          <h2 id="timed-chest-heading" className="mb-2 text-2xl font-extrabold">Bonus chest</h2>
          <div className="flex items-center gap-4 rounded-3xl bg-[#fff0c2] p-4">
            <Chest open={testing} dim={!chest && !testing} className={`h-20 w-20 shrink-0 ${chest ? 'animate-bob' : ''}`} />
            {chest ? (
              <div>
                <p className="font-display text-xl font-bold leading-tight">
                  {chest.kind === 'early-bird' ? 'Early bird chest' : 'Night owl chest'}
                </p>
                <p className="mb-2 text-[15px] font-bold">{chestRemaining ? `${chestRemaining} left` : 'Claim it before it goes'}</p>
                <button type="button" onClick={() => progress.claimTimedChest()} className={claimKey} style={paint('gold')}>
                  Claim 30 gems
                </button>
              </div>
            ) : (
              <div>
                <p className="text-base font-bold leading-snug">
                  Do a lesson in the morning (6:00 to 12:00) or evening (18:00 to midnight) to win 30 gems.
                </p>
                {dev && <button type="button" onClick={(e) => test(e, 30)} className={`mt-2 ${testKey}`}>Test 30</button>}
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
