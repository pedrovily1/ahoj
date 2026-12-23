import { useEffect, useState, type ReactNode } from 'react'
import type { Progress } from '../types'
import { paint } from './colors'
import { DAILY_GOALS, formatRemainingTime } from './helpers'
import { FreezeIcon, GemIcon, LightningIcon } from './Icons'
import { Stork } from './Stork'

function Item({ art, tint, title, text, note, price, unavailable, onBuy }: {
  art: ReactNode
  tint: string
  title: string
  text: string
  note?: string
  price: number
  /** Why it cannot be bought right now, or null. */
  unavailable: string | null
  onBuy(): void
}) {
  return (
    <li className="flex gap-4 rounded-3xl p-4" style={{ background: tint }}>
      <span className="shrink-0">{art}</span>
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-extrabold leading-tight">{title}</h3>
        <p className="mt-0.5 text-base font-semibold leading-snug">{text}</p>
        {note && <p className="mt-1 text-[15px] font-extrabold text-sky-deep">{note}</p>}
        <button
          type="button"
          disabled={unavailable !== null}
          onClick={onBuy}
          aria-label={unavailable ? `${title}: ${unavailable}` : `Buy ${title} for ${price} gems`}
          className="key mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2 font-display text-lg font-bold leading-6 text-white"
          style={paint('sky')}
        >
          {!unavailable && <GemIcon className="h-6 w-6" />}
          {unavailable ?? price}
        </button>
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
  const missing = (price: number) => (progress.gems < price ? `${price - progress.gems} more gems needed` : null)

  return (
    <>
      <header className="overflow-hidden bg-[#ffd9bd]">
        {/* Market stall awning */}
        <div aria-hidden="true" className="flex">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={`h-14 flex-1 rounded-b-full ${i % 2 ? 'bg-white' : 'bg-ember'}`} />
          ))}
        </div>
        <div className="flex items-end justify-between px-4">
          <div className="pb-6">
            <h1 className="text-4xl font-extrabold leading-none">Shop</h1>
            <p className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 font-display text-2xl font-extrabold leading-none text-berry-deep">
              <GemIcon className="h-8 w-8" />
              {progress.gems}
              <span className="sr-only">gems</span>
            </p>
          </div>
          <Stork className="-mb-1 mr-8 mt-1 h-40 shrink-0" />
        </div>
        <div aria-hidden="true" className="h-3 bg-[#a4623a]" />
      </header>

      <div className="space-y-7 px-4 py-6">
        <section aria-labelledby="shop-items-heading">
          <h2 id="shop-items-heading" className="mb-2 text-2xl font-extrabold">Power-ups</h2>
          <ul className="grid gap-4">
            <Item
              art={<FreezeIcon className="h-18 w-18" />}
              tint="#d6edff"
              title="Streak freeze"
              text="Saves your streak on a day you miss."
              note={`You have ${progress.freezes} of 2`}
              price={200}
              unavailable={progress.freezes >= 2 ? 'Fully stocked' : missing(200)}
              onBuy={() => progress.buy('freeze')}
            />
            <Item
              art={<LightningIcon className="h-18 w-18" />}
              tint="#fff0c2"
              title="Double XP"
              text="Twice the XP on every lesson for 15 minutes."
              price={100}
              unavailable={boostRemaining ? `Active, ${boostRemaining} left` : missing(100)}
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
                <span className="block font-display text-xl font-bold leading-tight">{g.label}</span>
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
