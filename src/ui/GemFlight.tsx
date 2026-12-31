import { useEffect, useRef } from 'react'
import { ChestOpening } from './ChestOpening'
import { calm, gemsToDraw, landing, useFlights, type Flight } from './gems'
import { GemIcon } from './Icons'

const TARGET = '[data-gem-counter]'

/** The gem counter of a screen: gems fly to it, and it counts up as they land. */
export function GemCount({ gems }: { gems: number }) {
  const { flights, shown } = useFlights()
  return (
    <>
      <span data-gem-counter className="grid"><GemIcon className="h-8 w-8" /></span>
      <span className="tabular-nums">{flights.length ? shown : gems}</span>
    </>
  )
}

function Gems({ flight }: { flight: Flight }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (calm()) return
    const target = [...document.querySelectorAll(TARGET)].at(-1) // the full-screen chest has its own, on top
    const end = target?.getBoundingClientRect()
    if (!target || !end) return
    const dx = end.x + end.width / 2 - flight.x
    const dy = end.y + end.height / 2 - flight.y
    const [plus, ...gems] = [...(box.current?.children ?? [])]
    const land = landing(flight.big)
    const widest = Math.min(innerWidth / 2 - 30, 230)
    const playing = gems.flatMap((gem, i) => {
      const angle = (i / gems.length) * 2 * Math.PI
      const out = widest * (1 - (i % 3) * 0.25)
      // A small chest stands beside words, so its gems jump straight up instead of all around.
      const [bx, by] = flight.big ? [Math.cos(angle) * out, Math.sin(angle) * out - 50] : [((i % 3) - 1) * 22, -34 - (i % 2) * 16]
      const delay = i * 40
      return [
        gem.animate([
          { transform: 'translate(-50%, -50%) scale(0.2)', opacity: 0, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' },
          { transform: `translate(-50%, -50%) translate(${bx}px, ${by}px) scale(1.15) rotate(${(i % 5) * 12 - 24}deg)`, opacity: 1, offset: 0.4, easing: 'cubic-bezier(0.6, 0, 0.8, 0.5)' },
          { transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(0.75)`, opacity: 1 },
        ], { duration: land, delay }),
        // The counter jumps a little for every gem that lands.
        target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 160, delay: delay + land }),
      ]
    })
    if (plus && !flight.big) {
      playing.push(plus.animate([
        { transform: 'translate(-50%, -50%) scale(0.5)', opacity: 0 },
        { transform: 'translate(-50%, -20%) scale(1.1)', opacity: 1, offset: 0.2 },
        { transform: 'translate(-50%, -20%) scale(1)', opacity: 1, offset: 0.85 },
        { transform: 'translate(-50%, -20%) scale(1)', opacity: 0 },
      ], { duration: 1200 }))
    }
    const late = performance.now() - flight.at
    if (late > 100) playing.forEach((a) => { a.currentTime = late })
    return () => playing.forEach((a) => a.cancel())
  }, [flight])

  return (
    <div ref={box} className="absolute" style={{ left: flight.x, top: flight.y }}>
      <span className="absolute z-10 whitespace-nowrap rounded-full bg-white px-3 py-1 font-folk text-2xl font-extrabold leading-none text-berry-deep opacity-0 shadow-[0_2px_10px_rgb(26_11_10/0.3)]">
        +{flight.amount}
      </span>
      {Array.from({ length: gemsToDraw(flight.amount, flight.big) }, (_, i) => (
        <span key={i} className="absolute opacity-0"><GemIcon className={flight.big ? 'h-13 w-13' : 'h-9 w-9'} /></span>
      ))}
    </div>
  )
}

/** Drawn over every screen. Screens without a gem counter get one in the top corner, clear of the title, while gems arrive. */
export function GemFlights({ gems, counter }: { gems: number; counter: boolean }) {
  const { flights, total, chest } = useFlights()
  const last = flights.at(-1)
  const drawn = (
    <>
      <p role="status" className="sr-only">{last && `${last.amount} gems collected. You have ${total}.`}</p>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {counter && last && !chest && (
          <div className="absolute inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] mx-auto flex max-w-lg justify-end px-4">
            <span className="flex animate-pop items-center gap-2 rounded-full bg-white px-4 py-2 font-folk text-2xl font-extrabold leading-none text-ink shadow-[0_3px_16px_rgb(26_11_10/0.35)]">
              <GemCount gems={gems} />
            </span>
          </div>
        )}
        {flights.map((f) => <Gems key={f.id} flight={f} />)}
      </div>
    </>
  )
  // A dialog covers everything else, so the gems have to fly inside it.
  return chest ? <ChestOpening {...chest}>{drawn}</ChestOpening> : drawn
}
