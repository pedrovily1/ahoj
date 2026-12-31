/** Finding your way on the journey: the gate into every unit, the thread that shows the whole region, and the cloth between two regions. */
import { useRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type Ref } from 'react'
import { INK, RIBBON } from './horizon'
import { knotAt, type Way } from './journey'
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

/** The whole region as one thread, a knot for each unit. Pull along it to travel; `frame` marks what is in view and is moved by the scene. */
export function Thread({ way, unitIndex, doneTo, nextAt, names, frame, onPull, onLetGo, onUnit }: {
  way: Way
  unitIndex: number
  /** How far the ribbon is stitched. */
  doneTo: number
  /** Where the next stop is, unless it is in another region. */
  nextAt?: number
  names: string[]
  frame: Ref<HTMLDivElement>
  onPull(x: number): void
  onLetGo(): void
  onUnit(index: number): void
}) {
  const at = (x: number) => `${(x / way.width) * 100}%`
  /** Where the finger came down, until it moves far enough to be more than a tap. */
  const tap = useRef<number>(undefined)
  const under = (e: PointerEvent<HTMLDivElement>) => {
    const { left, width } = e.currentTarget.getBoundingClientRect()
    return Math.min(1, Math.max(0, (e.clientX - left) / width)) * way.width
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    if (tap.current !== undefined && Math.abs(e.clientX - tap.current) < 6) return
    tap.current = undefined
    onPull(under(e))
  }
  /** A tap leads to the nearest knot: a finger is too wide to hit a single flag. */
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (tap.current === undefined) onLetGo()
    else onUnit(knotAt(way, under(e)))
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step || !way.stretches[unitIndex + step]) return
    e.preventDefault()
    onUnit(unitIndex + step)
  }
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Units of this region"
      aria-valuemin={1}
      aria-valuemax={way.stretches.length}
      aria-valuenow={unitIndex + 1}
      aria-valuetext={`Unit ${unitIndex + 1} of ${way.stretches.length}, ${names[unitIndex]}`}
      className="pointer-events-auto relative h-11 cursor-pointer [@media(max-height:600px)_and_(orientation:portrait)]:hidden short:-mt-2 rail:mt-0 touch-none"
      onKeyDown={onKeyDown}
      onPointerDown={(e) => { tap.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={onMove}
      onPointerUp={onUp}
    >
      <div className="absolute inset-x-0 top-1/2 -mt-px border-t-2 border-dashed border-ochre/60" />
      <div className="absolute left-0 top-1/2 -mt-0.5 h-1 rounded-full bg-wine" style={{ width: at(doneTo) }} />
      {way.stretches.map(({ unit, stops }) => (
        <span key={unit.id} className={`absolute top-1/2 -ml-[9px] -mt-[9px] h-[18px] w-[18px] rounded-full bg-cream ${stops[0].stand <= doneTo ? 'text-wine' : 'text-[#b39a55]'}`} style={{ left: at(stops[0].x) }}>
          <StitchIcon pattern="diamond" className="h-full w-full" />
        </span>
      ))}
      {nextAt !== undefined && (
        <svg viewBox="-9 -26 18 26" className="absolute bottom-1/2 h-[26px] w-[18px] -translate-x-1/2" style={{ left: at(nextAt) }}>
          <path d="M0 0V-24" stroke={INK} strokeWidth="2" />
          <path d="M-7-23H7V-8L3.500-11 0-8-3.500-11-7-8Z" className="fill-honey stroke-wine" strokeWidth="1.500" />
        </svg>
      )}
      {/* As wide as the thread, so that moving it by a part of its own width moves the ring by that part of the region. */}
      <div ref={frame} className="pointer-events-none absolute inset-0 will-change-transform">
        <span className="absolute left-0 top-1/2 -ml-[13px] -mt-[13px] h-[26px] w-[26px] rounded-full border-[3px] border-ink" />
      </div>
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
