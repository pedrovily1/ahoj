/** Finding your way on the journey: the gate into every unit, the numbers of the units, and the cloth between two regions. */
import type { CSSProperties, KeyboardEvent } from 'react'
import type { Unit } from '../types'
import { INK, RIBBON } from './horizon'
import { Stitch, StitchIcon } from './JourneyArt'
import { zigzag } from './stitch'

const OCHRE = '#cd8417'
const SHADE = '#a5640c'

const Pillar = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-9-134H9V4H-9Z" fill={OCHRE} />
    <path d="M3-134H9V4H3ZM-13-8H13V5H-13Z" fill={SHADE} />
    <Stitch pattern="diamond" size={1} x={-2} y={-60} color={INK} bold={0.4} />
    <Stitch pattern="diamond" size={1} x={-2} y={-84} color={INK} bold={0.4} />
    <Stitch pattern="diamond" size={1} x={-2} y={-108} color={INK} bold={0.4} />
  </g>
)

/** A carved gate with the name of what lies behind it: bare linen until the stork has come through, then in colour. */
export function Gate({ x, open, turn, over, title, place }: {
  x: number
  open: boolean
  /** The board turns round as the stork walks through. */
  turn?: boolean
  over: string
  title: string
  place: string
}) {
  return (
    <div className="pointer-events-none absolute bottom-10 h-0" style={{ left: x }} aria-hidden="true">
      <svg className="absolute bottom-0 left-0 overflow-visible" width="1" height="1" viewBox="0 -1 1 1">
        <Pillar x={-88} />
        <path d="M-118-190-88-217H-92V-222H92V-217H88L118-190V-183H-118Z" fill={INK} />
        {/* Shingles. */}
        <path d={zigzag(-98, 100, -188, 5)} fill="none" stroke={OCHRE} strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <p className="absolute bottom-[197px] left-0 w-40 -translate-x-1/2 text-center font-mono text-[15px] leading-none text-cream">{over}</p>
      <div className={`absolute bottom-[131px] -left-[98px] flex h-[54px] w-[196px] flex-col items-center justify-center border-2 px-1 text-center ${turn ? 'gate-turn' : ''} ${open ? 'border-honey bg-wine text-cream' : 'border-dashed border-seam bg-white text-soft'}`}>
        <span className={`folk-type whitespace-nowrap leading-tight ${title.length > 22 ? 'text-[16px]' : 'text-[20px]'}`}>{title}</span>
        <span className={`whitespace-nowrap font-semibold leading-tight ${place.length > 24 ? 'text-[12px]' : 'text-[14px]'}`}>{place}</span>
      </div>
    </div>
  )
}

/** The pillar on the near side. It comes after the stork in the page, so the stork walks through the gate and not past it. */
export const NearPillar = ({ x }: { x: number }) => (
  <svg className="pointer-events-none absolute bottom-10 overflow-visible" style={{ left: x }} width="1" height="1" viewBox="0 -1 1 1" aria-hidden="true"><Pillar x={88} /></svg>
)

/** The units of the region by number, in the colours of the map: gold where the stork is, red once done. A tap leads to the unit; the ring marks the one in view. */
export function UnitNumbers({ units, view, stork, done, onUnit }: {
  units: Unit[]
  view: number
  stork?: number
  done(unit: Unit): boolean
  onUnit(index: number): void
}) {
  /** One stop for Tab; arrows walk along the numbers. */
  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    const to = view + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0)
    if (to === view || !units[to]) return
    e.preventDefault()
    e.currentTarget.querySelectorAll('button')[to].focus()
    onUnit(to)
  }
  return (
    <div role="group" onKeyDown={onKeyDown} aria-label="Units of this region" className="-mx-1.5 flex max-w-sm [@media(max-height:600px)_and_(orientation:portrait)]:hidden">
      {units.map((unit, i) => (
        <button
          key={unit.id}
          type="button"
          aria-label={`Unit ${i + 1}: ${unit.title}`}
          aria-current={i === view || undefined}
          tabIndex={i === view ? 0 : -1}
          onClick={() => onUnit(i)}
          className="flex h-11 min-w-0 flex-1 items-center justify-center"
        >
          <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[14px] font-bold ${i === stork ? 'bg-honey text-ink' : done(unit) ? 'bg-wine text-cream' : 'bg-cream text-soft'} ${i === view ? 'ring-2 ring-ink ring-offset-2 ring-offset-cream' : ''}`}>
            {i + 1}
          </span>
        </button>
      ))}
    </div>
  )
}

/** A cloth with the name of the next region, drawn across the screen in the direction of travel. The scene changes behind it. */
export function Cloth({ title, places, step, only, onCovered, onDone }: {
  title: string
  places: number
  step: 1 | -1
  /** After a lesson the new scene is already there, so the cloth only has to leave. */
  only: boolean
  onCovered(): void
  onDone(): void
}) {
  const hem = { backgroundImage: RIBBON.done }
  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <div
        className={`cloth-sweep absolute inset-y-0 -inset-x-6 flex flex-col justify-center bg-wine text-center text-cream ${only ? 'cloth-leaves' : ''}`}
        style={{ '--from': `${step * 108}%`, '--to': `${step * -108}%` } as CSSProperties}
        onAnimationEnd={(e) => (e.animationName === 'cloth-in' ? onCovered() : onDone())}
      >
        {/* Torn edges, like the flags. */}
        <div className="absolute inset-y-0 left-[calc(100%-1px)] w-4 bg-[conic-gradient(from_225deg_at_100%_50%,var(--color-wine)_90deg,transparent_0)] bg-size-[16px_32px]" />
        <div className="absolute inset-y-0 right-[calc(100%-1px)] w-4 bg-[conic-gradient(from_45deg_at_0_50%,var(--color-wine)_90deg,transparent_0)] bg-size-[16px_32px]" />
        <StitchIcon pattern="star" className="mx-auto mb-8 h-24 w-24 text-honey rail:mb-4 rail:h-14 rail:w-14" />
        <div className="h-10" style={hem} />
        <p className="folk-type mt-8 text-balance px-12 text-[44px] leading-[1.1] rail:mt-4">{title}</p>
        <p className="mb-8 mt-2 font-mono text-[16px] text-gold-pale rail:mb-4">{places} units</p>
        <div className="h-10" style={hem} />
        <StitchIcon pattern="star" className="mx-auto mt-8 h-24 w-24 text-honey rail:mt-4 rail:h-14 rail:w-14" />
      </div>
    </div>
  )
}
