/** Life along the journey: villagers, animals and a train. They stir once when they come into view, and a tap makes them say what they are. */
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'
import { speak } from '../engine/speech'
import type { Land } from '../types'
import { calm } from './gems'
import { DEPTH, INK, WINE } from './horizon'
import { AHEAD, type Stop, type Stretch } from './journey'
import { Animal, Stitch, Zigzag } from './JourneyArt'
import { beings, TRAIN, type Being } from './journey-life'

const CHERRY = '#c4161c'
const HONEY = '#ffc917'
const OCHRE = '#cd8417'
const LINEN = '#faf3cd'
const SKIN = '#f3d3a0'

const ART = 'pointer-events-none absolute overflow-visible'

/** In Sunday costume, by turns a woman and a man. Only the arm moves. */
function Villager({ being, man }: { being: Being; man: boolean }) {
  return (
    <svg className={ART} style={{ left: being.x, bottom: 38 }} width="1" height="1" viewBox="0 -1 1 1">
      {man ? (
        <>
          <path d="M-9-28H9L8-4H1L0-18-1-4H-8Z" fill={LINEN} />
          <path d="M-9-9H-1V0H-12C-12-3-9-4-9-9ZM1-9H8V0H-1C-1-3 1-4 1-9Z" fill={INK} />
          <path d="M-12-52H12L10-26H-10Z" fill={LINEN} />
          <path d="M-12-52H-4L-3-27H-10ZM12-52H4L3-27H10Z" fill={INK} />
          <path d="M-10-31H10V-26H-10Z" fill={CHERRY} />
        </>
      ) : (
        <>
          <path d="M-5-8H-1V0H-9C-9-3-5-3-5-8ZM2-8H6V0H-2C-2-3 2-3 2-8Z" fill={INK} />
          <path d="M-8-32H8L17-6H-17Z" fill={INK} />
          <path d="M-6-32H6L10-8H-10Z" fill={LINEN} />
          <Zigzag from={-8} to={8} y={-13} step={4} color={CHERRY} width={2} />
          <path d="M-11-52H11L8-31H-8Z" fill={CHERRY} />
          <path d="M-4-52H4L0-42Z" fill={LINEN} />
        </>
      )}
      <path d="M-11-51-17-33" stroke={LINEN} strokeWidth="7" strokeLinecap="round" />
      <circle cx="-17.500" cy="-30" r="3.200" fill={SKIN} />
      <g data-being={being.key} data-kind={being.kind} style={{ transformOrigin: '11px -50px' }}>
        <path d="M11-50 17-33" stroke={LINEN} strokeWidth="7" strokeLinecap="round" />
        <circle cx="18" cy="-30" r="3.200" fill={SKIN} />
      </g>
      <circle cy="-62" r="10" fill={SKIN} />
      <path d="M-4-63V-61M4-63V-61" stroke={INK} strokeWidth="2.200" strokeLinecap="round" />
      <path d="M-3-57Q0-54 3-57" fill="none" stroke={WINE} strokeWidth="1.600" strokeLinecap="round" />
      {man ? (
        <>
          <path d="M-9-68C-9-80 9-80 9-68ZM-15-68H15V-65H-15Z" fill={INK} />
          <path d="M6-70 14-83 10-69Z" fill={CHERRY} />
        </>
      ) : <path d="M-11-60C-13-78 13-78 11-60 8-68 3-70 0-70-3-70-8-68-11-60Z" fill={HONEY} />}
    </svg>
  )
}

/** The villagers stand among the houses, so they are drawn in that layer. */
export const Villagers = ({ stretch, land }: { stretch: Stretch; land: Land }) => (
  <Villager being={beings(stretch, land).find((b) => b.kind === 'villager')!} man={stretch.index % 2 === 0} />
)

/** Both wait behind the river or the mountain, which hides them. */
const Fish = () => (
  <svg viewBox="-24 -14 48 28" width="48" height="28" className="block overflow-visible">
    <path d="M22 0C12-14-6-13-12-2L-23-11-20 0-23 11-12 2C-6 13 12 14 22 0Z" fill={CHERRY} />
    <path d="M12-8C8-3 8 3 12 8" fill="none" stroke={LINEN} strokeWidth="2" />
    <circle cx="16" cy="-2" r="1.800" fill={LINEN} />
    <Zigzag from={-8} to={6} y={2} step={3.5} color={HONEY} width={1.800} />
  </svg>
)
const Marmot = () => (
  <svg viewBox="-20 -52 40 52" width="40" height="52" className="block overflow-visible">
    <path d="M-15 0C-18-22-15-34-11-39L-12-47-5-49C-1-51 5-51 8-48L13-47 12-39C17-32 18-18 15 0Z" fill={OCHRE} />
    <path d="M-7 0C-10-16-6-27 0-27S10-16 7 0Z" fill={LINEN} />
    <path d="M-5-41V-39M6-41V-39" stroke={INK} strokeWidth="3.200" strokeLinecap="round" />
    <path d="M-3-36H4L.5-32.500Z" fill={INK} />
    <path d="M-1-31.500H2.500V-27H-1Z" fill="#fffdf2" />
  </svg>
)

/** Out of sight, or in view for good where nothing may move. */
const REST: Partial<Record<Being['kind'], [string, string]>> = {
  fish: ['none', 'translateY(-26px) rotate(-62deg)'],
  marmot: ['translateY(52px)', 'none'],
}

const TRAIN_LENGTH = 236
const Wheel = ({ x }: { x: number }) => (
  <svg viewBox="-9 -9 18 18" width="18" height="18" className="train-wheel absolute bottom-0" style={{ left: x }}>
    <circle r="7.500" fill={HONEY} stroke={INK} strokeWidth="3" /><path d="M-6 0H6M0-6V6" stroke={INK} strokeWidth="2" />
  </svg>
)
/** The forest railway: an engine with two carriages, coming from the right. */
const TrainArt = () => (
  <span className="relative block -scale-x-100">
    {[0, 1, 2].map((i) => <span key={i} className="train-smoke absolute h-5 w-5 rounded-full bg-[#fffdf2]" style={{ left: 205, bottom: 56, animationDelay: `${i * -0.8}s` }} />)}
    <svg viewBox={`0 -56 ${TRAIN_LENGTH} 56`} width={TRAIN_LENGTH} height="56" className="block">
      <path d="M60-12H160" stroke={INK} strokeWidth="4" />
      {[2, 78].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M0-42H70V-9H0Z" fill={i ? CHERRY : OCHRE} />
          <path d="M-2-46C10-52 60-52 72-46V-41H-2Z" fill={INK} />
          <path d="M6-37H20V-24H6ZM28-37H42V-24H28ZM50-37H64V-24H50Z" fill={HONEY} />
          <Zigzag from={5} to={65} y={-16} step={5} color={LINEN} width={2} />
          <path d="M8-6a6 6 0 1 0 12 0a6 6 0 1 0-12 0M50-6a6 6 0 1 0 12 0a6 6 0 1 0-12 0" fill={INK} />
        </g>
      ))}
      <path d="M156-46H184V-9H156Z" fill={WINE} />
      <path d="M152-52H188V-46H152Z" fill={INK} />
      <path d="M162-41H178V-27H162Z" fill={HONEY} />
      <path d="M184-32H222C228-32 230-28 230-22S228-9 222-9H184Z" fill={INK} />
      <path d="M206-54H224L220-46V-30H210V-46Z" fill={INK} />
      <path d="M196-32V-9M202-32V-9" stroke={HONEY} strokeWidth="2" />
      <Stitch pattern="heart" size={1.200} x={170} y={-17} color={LINEN} bold={0.45} />
      <path d="M156-12H226L236-2H224L218-9H156Z" fill={CHERRY} />
    </svg>
    <Wheel x={163} />
    <Wheel x={200} />
  </span>
)

const HOP: Keyframe[] = [
  { transform: 'none' }, { transform: 'scale(1.06, .88)', offset: 0.14 }, { transform: 'translateY(-20px) scale(.97, 1.05)', offset: 0.36, easing: 'ease-in' },
  { transform: 'scale(1.06, .9)', offset: 0.58 }, { transform: 'translateY(-7px)', offset: 0.76, easing: 'ease-in' }, { transform: 'none' },
]
const MOVES: Partial<Record<Being['kind'], [Keyframe[], number]>> = {
  villager: [[0, -148, -112, -148, -112, -148, 0].map((turn, i) => ({ transform: `rotate(${turn}deg)`, offset: [0, 0.2, 0.34, 0.48, 0.62, 0.76, 1][i] })), 1700],
  // Along a bow, the head always first.
  fish: [Array.from({ length: 11 }, (_, i) => {
    const t = i / 10
    return { transform: `translate(${-65 + 130 * t}px, ${12 - 460 * t * (1 - t)}px) rotate(${-68 + 136 * t}deg)`, easing: 'linear' }
  }), 1150],
  marmot: [[52, 4, 0, 0, 10, 0, 0, 52].map((y, i) => ({ transform: `translateY(${y}px)`, offset: [0, 0.14, 0.2, 0.44, 0.5, 0.56, 0.86, 1][i] })), 2300],
  landmark: [[{ transform: 'none' }, { transform: 'scale(1.03, .94)', offset: 0.25 }, { transform: 'scale(.98, 1.05)', offset: 0.55 }, { transform: 'none' }], 520],
}

function stir(el: Element) {
  if (calm() || document.hidden || el.getAnimations().length) return
  const [frames, duration] = MOVES[(el as HTMLElement).dataset.kind as Being['kind']] ?? [HOP, 800]
  el.animate(frames.map((f) => ({ easing: 'ease-in-out', ...f })), duration)
}

/** The unit the train last ran for, so that it does not run again after every lesson. */
let served: string | undefined

interface LifeProps {
  shown: Stretch[]
  land: Land
  /** The stop in the middle of the view. */
  focus: Stop
  unitId: string
  /** The middle of the view in drawing units, and the size of a unit on the screen. */
  middle: RefObject<number>
  scale: number
  viewWidth: number
  /** Land beyond both ends of the path. */
  margin: number
  /** Places to tap for what stands behind the path. The scene moves them along with it. */
  glass: RefObject<HTMLDivElement | null>
}

export function Life({ shown, land, focus, unitId, middle, scale, viewWidth, margin, glass }: LifeProps) {
  const [said, setSaid] = useState<{ key: string; sk: string; en: string; x: number; y: number }>()
  const [train, setTrain] = useState<number>()
  const track = useRef<HTMLDivElement>(null)
  const all = shown.flatMap((s) => beings(s, land))
  const units = shown.map((s) => s.unit.id).join()
  const still = calm()
  const half = viewWidth / scale / 2
  /** The widest a word may get. */
  const wide = Math.min(300, half * 2 - 16)
  const trip = half * 2 + TRAIN_LENGTH + 240

  // Whoever comes into view stirs once. Landmarks wait for a tap.
  const watch = useRef<IntersectionObserver>(undefined)
  useEffect(() => {
    watch.current = new IntersectionObserver((seen) => {
      for (const { isIntersecting, target } of seen) if (isIntersecting) stir(target)
    }, { rootMargin: '0px -14%' })
    return () => watch.current!.disconnect()
  }, [])
  useEffect(() => {
    document.querySelectorAll('[data-being]:not([data-kind=landmark])').forEach((el) => watch.current!.observe(el))
  }, [units])

  // The land is emptiest at the river or mountain, so the train comes when the view gets there: towards the learner, who meets it either way.
  useLayoutEffect(() => {
    if (focus.node.kind !== 'chest' || served === unitId || train !== undefined || calm() || !viewWidth) return
    served = unitId
    setTrain(middle.current + half + 20)
  }, [train, focus, unitId, middle, half, viewWidth])

  function meet(e: MouseEvent<HTMLButtonElement>, { key, sk, en, height, says }: Pick<Being, 'key' | 'sk' | 'en' | 'height' | 'says'>) {
    const el = document.querySelector(`[data-being="${key}"]`)
    if (el) stir(el)
    speak(sk)
    // From the page, because the train and everything behind the path move on their own.
    const spot = e.currentTarget.getBoundingClientRect()
    const x = says?.x ?? (spot.left + spot.width / 2 - track.current!.getBoundingClientRect().left) / scale - margin
    const room = Math.max(0, half - Math.min(wide / 2, 26 + 6 * Math.max(sk.length, en.length))) // so that the word stays on the screen
    // Below the name of the place on a small phone.
    const ceiling = (e.currentTarget.closest('.journey-scroll')!.clientHeight - 135) / scale - 125
    setSaid({ key, sk, en, x: Math.min(middle.current + room, Math.max(middle.current - room, x)), y: Math.min(says?.y ?? height, ceiling) })
  }

  const place = (b: Being) => (
    <button
      key={b.key}
      type="button"
      // Tab reaches only what stands in view, or it would take a whole region to get to the button below.
      tabIndex={Math.abs((b.behind ? b.x / DEPTH.town : b.x) - focus.stand - AHEAD) < 220 ? 0 : -1}
      aria-label={`Listen to ${b.sk}`}
      onClick={(e) => meet(e, b)}
      className="absolute bottom-10 -translate-x-1/2"
      style={{ left: b.x, width: b.width, height: b.height }}
    />
  )
  return (
    <>
      <div ref={track} className="pointer-events-none absolute bottom-0 h-65 overflow-clip" style={{ left: -margin, right: -margin }}>
        {train !== undefined && (
          <button
            type="button"
            tabIndex={-1}
            aria-label={`Listen to ${TRAIN.sk}`}
            onClick={(e) => meet(e, TRAIN)}
            onAnimationEnd={(e) => { if (e.target === e.currentTarget) setTrain(undefined) }}
            className="train pointer-events-auto absolute bottom-10 block"
            style={{ left: train + margin, '--way': `${-trip}px`, animationDuration: `${trip / 95}s` } as React.CSSProperties}
          >
            <TrainArt />
          </button>
        )}
      </div>
      {all.map((b) => {
        if (b.behind) return null
        const [left, bottom] = b.kind === 'fish' ? [b.x - 24, 8] : b.kind === 'marmot' ? [b.x - b.width / 2 + 16, 84] : [b.x, 39]
        return (
          <div key={b.key} data-being={b.key} data-kind={b.kind} className="pointer-events-none absolute origin-bottom" style={{ left, bottom, transform: REST[b.kind]?.[still ? 1 : 0] }} aria-hidden="true">
            {b.kind === 'fish' ? <Fish /> : b.kind === 'marmot' ? <Marmot /> : b.kind !== 'villager' && b.kind !== 'landmark' && (
              <svg className="block overflow-visible" width="1" height="1" viewBox="0 -1 1 1"><Animal kind={b.kind} /></svg>
            )}
          </div>
        )
      })}
      <div ref={glass} className="absolute bottom-0 left-0">{all.filter((b) => b.behind).map(place)}</div>
      {all.filter((b) => !b.behind).map(place)}
      <div role="status" className="pointer-events-none absolute bottom-0 left-0 z-10">
        {said && (
          <p
            key={`${said.key}${said.x}`}
            onAnimationEnd={() => setSaid(undefined)}
            className="said absolute w-max border-y-4 border-wine bg-cream px-4 py-1 text-center leading-tight text-ink"
            style={{ left: said.x, bottom: 46 + said.y, maxWidth: wide, fontSize: Math.max(19, 16 / scale) }}
          >
            <b lang="sk" className="block">{said.sk}</b> <span className="block text-[.8em] font-semibold text-soft">{said.en}</span>
          </p>
        )}
      </div>
    </>
  )
}
