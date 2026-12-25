import { useEffect, useRef } from 'react'
import { calm, gemsToDraw, LAND, useFlights, type Flight } from './gems'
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
    const target = document.querySelector(TARGET)
    const end = target?.getBoundingClientRect()
    if (!target || !end) return
    const dx = end.x + end.width / 2 - flight.x
    const dy = end.y + end.height / 2 - flight.y
    const [plus, ...gems] = [...(box.current?.children ?? [])]
    const playing = gems.flatMap((gem, i) => {
      const angle = (i / gems.length) * 2 * Math.PI
      const out = 44 + (i % 3) * 16
      const [bx, by] = [Math.cos(angle) * out, Math.sin(angle) * out]
      const delay = i * 40
      return [
        gem.animate([
          { transform: 'translate(-50%, -50%) scale(0.2)', opacity: 0, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' },
          { transform: `translate(-50%, -50%) translate(${bx}px, ${by}px) scale(1.15) rotate(${(i % 5) * 12 - 24}deg)`, opacity: 1, offset: 0.4, easing: 'cubic-bezier(0.6, 0, 0.8, 0.5)' },
          { transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(0.75)`, opacity: 1 },
        ], { duration: LAND, delay }),
        // The counter jumps a little for every gem that lands.
        target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 160, delay: delay + LAND }),
      ]
    })
    if (plus) {
      playing.push(plus.animate([
        { transform: 'translate(-50%, -50%) scale(0.5)', opacity: 0 },
        { transform: 'translate(-50%, -110%) scale(1.1)', opacity: 1, offset: 0.2 },
        { transform: 'translate(-50%, -160%) scale(1)', opacity: 1, offset: 0.75 },
        { transform: 'translate(-50%, -220%) scale(1)', opacity: 0 },
      ], { duration: 1200 }))
    }
    return () => playing.forEach((a) => a.cancel())
  }, [flight])

  return (
    <div ref={box} className="absolute" style={{ left: flight.x, top: flight.y }}>
      <span className="absolute z-10 whitespace-nowrap rounded-full bg-white px-3 py-1 font-display text-2xl font-extrabold leading-none text-berry-deep opacity-0 shadow-[0_2px_10px_rgb(35_54_74/0.3)]">
        +{flight.amount}
      </span>
      {Array.from({ length: gemsToDraw(flight.amount) }, (_, i) => (
        <span key={i} className="absolute opacity-0"><GemIcon className="h-9 w-9" /></span>
      ))}
    </div>
  )
}

/** Drawn over every screen. Screens without a gem counter get one at the top while gems arrive. */
export function GemFlights({ gems, counter }: { gems: number; counter: boolean }) {
  const { flights, total } = useFlights()
  const last = flights.at(-1)
  return (
    <>
      <p role="status" className="sr-only">{last && `${last.amount} gems collected. You have ${total}.`}</p>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {counter && last && (
          <div className="absolute inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] flex justify-center">
            <span className="flex animate-pop items-center gap-2 rounded-full bg-white px-4 py-2 font-display text-2xl font-extrabold leading-none text-ink shadow-[0_3px_16px_rgb(35_54_74/0.35)]">
              <GemCount gems={gems} />
            </span>
          </div>
        )}
        {flights.map((f) => <Gems key={f.id} flight={f} />)}
      </div>
    </>
  )
}
