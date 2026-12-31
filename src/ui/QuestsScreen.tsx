import { useEffect, useState } from 'react'
import type { Progress, Quest } from '../types'
import { Bar } from './Bar'
import { Chest } from './Chest'
import { paint } from './colors'
import { useSetting } from '../settings'
import { useGemTest } from './gems'
import { formatRemainingTime } from './helpers'
import { CheckIcon, GemIcon } from './Icons'
import { PageScene } from './LessonArt'

const claimKey = 'key min-h-11 shrink-0 rounded-xl px-4 py-2 text-base font-extrabold text-ink'

const testKey = 'min-h-11 shrink-0 rounded-xl border-2 border-ink px-3 py-1.5 text-base font-extrabold'

/** One quest: the chest holds its reward. `testGems` (developer mode) adds a button that only plays the reward. */
export function QuestRow({ quest: q, onClaim, testGems }: { quest: Quest; onClaim(): void; testGems?: number }) {
  const { testing, test } = useGemTest(testGems ?? 0)
  const ready = q.progress >= q.goal && !q.claimed
  return (
    <li className="flex items-center gap-3 py-4">
      <Chest open={q.claimed || testing} className="h-14 w-14 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-lg font-bold leading-tight">{q.label}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <Bar value={q.progress} max={q.goal} label={q.label} />
          <span aria-hidden="true" className="shrink-0 font-mono text-[14px] text-soft">{Math.min(q.progress, q.goal)}/{q.goal}</span>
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
        <span className="flex w-14 items-center gap-1 text-lg font-bold text-berry-deep">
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

  const goalDone = progress.todayXp >= progress.dailyGoal
  const allClaimed = progress.quests.every((q) => q.claimed)
  const chest = progress.timedChest
  const chestRemaining = chest ? formatRemainingTime(chest.until, now) : null

  return (
    <>
      <PageScene title="Quests" pose={goalDone ? 'cheer' : 'stand'}>
        <h2 className="text-2xl leading-tight">{goalDone ? 'Daily goal done!' : 'Daily goal'}</h2>
        <div className="mt-2 flex"><Bar value={progress.todayXp} max={progress.dailyGoal} label="Daily XP goal" /></div>
        <p className="mt-1 font-mono text-[14px]">{progress.todayXp} of {progress.dailyGoal} XP</p>
      </PageScene>

      <div className="space-y-7 px-4 py-6">
        <section aria-labelledby="daily-quests-heading">
          <h2 id="daily-quests-heading" className="text-2xl font-extrabold">Today&apos;s quests</h2>
          <p className="mb-3 mt-1 text-[15px] font-semibold leading-snug text-soft">
            {allClaimed ? 'All done! Three new ones come tomorrow.' : 'Finish them for gems. New ones every day.'}
          </p>
          <ul className="seamed">
            {progress.quests.map((q) => (
              <QuestRow key={q.id} quest={q} onClaim={() => progress.claimQuest(q.id)} testGems={dev ? progress.gems : undefined} />
            ))}
          </ul>
          {dev && <p className="mt-2 text-[15px] font-bold">Developer mode: Test plays a reward without saving it.</p>}
        </section>

        <section aria-labelledby="timed-chest-heading">
          <h2 id="timed-chest-heading" className="mb-2 text-2xl font-extrabold">Bonus chest</h2>
          <div className="seamed"><div className="flex items-center gap-4 py-4">
            <Chest open={testing} dim={!chest && !testing} className={`h-20 w-20 shrink-0 ${chest ? 'animate-bob' : ''}`} />
            {chest ? (
              <div>
                <p className="text-xl font-bold leading-tight">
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
          </div></div>
        </section>
      </div>
    </>
  )
}
