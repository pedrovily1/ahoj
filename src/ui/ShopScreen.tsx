import { useEffect, useState, type ReactNode } from 'react'
import type { Progress } from '../types'
import { Bar } from './Bar'
import { paint } from './colors'
import { DAILY_GOALS, formatRemainingTime } from './helpers'
import { CheckIcon, FreezeIcon, GemIcon, LightningIcon } from './Icons'
import { PageScene } from './LessonArt'

function Item({ art, title, text, note, price, gems, status, onBuy }: {
  art: ReactNode
  title: string
  text: string
  note?: string
  price: number
  gems: number
  /** Why it is not for sale right now, whatever the learner has. */
  status: string | null
  onBuy(): void
}) {
  return (
    <li className="flex gap-4 py-5">
      <span className="shrink-0">{art}</span>
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-extrabold leading-tight">{title}</h3>
        <p className="mt-0.5 text-base font-semibold leading-snug">{text}</p>
        {note && <p className="mt-1 font-mono text-[14px] text-soft">{note}</p>}
        {status ? (
          <p className="mt-2 flex items-center gap-1.5 text-base font-bold text-leaf-deep"><CheckIcon className="h-5 w-5 shrink-0" />{status}</p>
        ) : gems >= price ? (
          <button
            type="button"
            onClick={onBuy}
            aria-label={`Buy ${title} for ${price} gems`}
            className="key mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2 text-lg font-bold leading-6 text-white"
            style={paint('wine')}
          >
            Buy for <GemIcon className="h-6 w-6" />{price}
          </button>
        ) : (
          <div className="mt-2">
            <p className="flex items-center gap-1.5 text-base font-bold">
              <GemIcon className="h-6 w-6" />{price}<span className="sr-only"> gems.</span>
              <span className="ml-1 font-mono text-[14px] font-medium text-soft">{price - gems} more to go</span>
            </p>
            <div className="mt-1 flex"><Bar value={gems} max={price} label={`Gems saved for ${title}`} /></div>
          </div>
        )}
      </div>
    </li>
  )
}

export function ShopScreen({ progress }: { progress: Progress }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!progress.boostUntil) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [progress.boostUntil])

  const boostRemaining = formatRemainingTime(progress.boostUntil, now)

  return (
    <>
      {/* Market stall awning */}
      <div aria-hidden="true" className="flex">
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className={`h-6 flex-1 rounded-b-full ${i % 2 ? 'bg-sand' : 'bg-wine'}`} />
        ))}
      </div>
      <PageScene title="Shop">
        <h2 className="text-2xl leading-tight">Your gems</h2>
        <p className="mt-0.5 flex items-center gap-2 font-folk text-[34px] leading-[1.2] text-wine">
          <GemIcon className="h-9 w-9" />
          {progress.gems.toLocaleString('en')}
        </p>
      </PageScene>

      <div className="space-y-7 px-4 py-6">
        <section aria-labelledby="shop-items-heading">
          <h2 id="shop-items-heading" className="mb-2 text-2xl font-extrabold">Power-ups</h2>
          <ul className="seamed">
            <Item
              art={<FreezeIcon className="h-18 w-18" />}
              title="Streak freeze"
              text="Saves your streak on a day you miss."
              note={`You have ${progress.freezes} of 2`}
              price={200}
              gems={progress.gems}
              status={progress.freezes >= 2 ? 'Fully stocked' : null}
              onBuy={() => progress.buy('freeze')}
            />
            <Item
              art={<LightningIcon className="h-18 w-18" />}
              title="Double XP"
              text="Twice the XP on every lesson for 15 minutes."
              price={100}
              gems={progress.gems}
              status={boostRemaining ? `Active, ${boostRemaining} left` : null}
              onBuy={() => progress.buy('boost')}
            />
          </ul>
        </section>

        <section aria-labelledby="daily-goal-setting-heading">
          <h2 id="daily-goal-setting-heading" className="mb-2 text-2xl font-extrabold">Daily goal</h2>
          <div className="grid grid-cols-2 gap-3">
            {DAILY_GOALS.map((g) => (
              <button
                key={g.xp}
                type="button"
                aria-pressed={progress.dailyGoal === g.xp}
                onClick={() => progress.setDailyGoal(g.xp)}
                className="tile rounded-2xl px-4 py-3 text-left"
              >
                <span className="block text-xl font-bold leading-tight">{g.label}</span>
                <span className="block text-base font-bold">{g.xp} XP</span>
                <span className="block text-sm font-semibold text-soft">{g.detail}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
