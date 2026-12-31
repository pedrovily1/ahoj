/** Everything drawn along the journey. The ground is y = 0 and up is negative, so pieces stand where they are put. */
import { CREAM, DEPTH, INK, WINE } from './horizon'
import type { Crossing, Stretch } from './journey'
import type { Beast } from './journey-life'
import { ROOM, type LandLook } from './journey-lands'
import { Home, LeafTree } from './JourneyWorld'
import { stitches, zigzag, type Pattern } from './stitch'

const CHERRY = '#c4161c'
const HONEY = '#ffc917'
const OCHRE = '#cd8417'
const LINEN = '#faf3cd'

export function Stitch({ pattern, size, x = 0, y = 0, color, bold = 0.36 }: {
  pattern: Pattern
  size: number
  x?: number
  y?: number
  color: string
  bold?: number
}) {
  return <path d={stitches(pattern, size, x, y)} fill="none" stroke={color} strokeWidth={bold * size} strokeLinecap="square" />
}

/** A stitched sign for menus and buttons, in the colour of the text. */
export const StitchIcon = ({ pattern, className = 'h-7 w-7' }: { pattern: Pattern; className?: string }) => (
  <svg viewBox="-7 -7 14 14" className={className} aria-hidden="true"><Stitch pattern={pattern} size={1} color="currentColor" bold={0.4} /></svg>
)

export const Zigzag = ({ from, to, y, step, color, width }: { from: number; to: number; y: number; step: number; color: string; width: number }) => (
  <path d={zigzag(from, to, y, step)} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
)

export type FlagState = 'completed' | 'current' | 'locked'
const FLAG: Record<FlagState, [cloth: string, pattern: string, edge: string]> = {
  completed: [WINE, LINEN, HONEY],
  current: [HONEY, WINE, WINE],
  locked: ['#fffdf6', '#c4b076', '#d8c78e'],
}

export function Flag({ pattern, state, turn }: { pattern: Pattern; state: FlagState; turn?: boolean }) {
  const [cloth, stitch, edge] = FLAG[state]
  return (
    <svg viewBox="-42 -136 84 136" className="block h-full w-full" overflow="visible" aria-hidden="true">
      <path d="M0 0V-132" stroke={INK} strokeWidth="5" />
      {/* Tassels: the last flag of a unit can be told from afar. */}
      {pattern === 'cup' && <path d="M-43-128V-84M43-128V-84" stroke={state === 'locked' ? '#d8c78e' : state === 'current' ? CHERRY : HONEY} strokeWidth="7" strokeDasharray="7 2.500 40" />}
      <g className={turn ? 'flag-turn' : undefined}>
        <path d="M-34-128H34V-46L22.700-56 11.300-46 0-56-11.300-46-22.700-56-34-46Z" fill={cloth} />
        <path d="M-34-122H34" stroke={edge} strokeWidth="1.600" />
        <Stitch pattern={pattern} size={3.6} y={-91} color={stitch} />
      </g>
      <path d={pattern === 'cup' ? 'M-46-130.500H46' : 'M-37-130.500H37'} stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function FolkChest({ state }: { state: FlagState }) {
  const open = state === 'completed'
  return (
    <svg data-chest viewBox="-36 -66 72 66" className="block h-full w-full" overflow="visible" aria-hidden="true">
      {/* A pale chest on the colour of the hills, so that a passing train does not show through it. */}
      {state === 'locked' && <path d="M-32 0V-32c0-26 64-26 64 0V0Z" fill="#e8bd6c" />}
      <g opacity={state === 'locked' ? 0.55 : 1}>
        {open ? <path d="M-31-30-26-58H26L31-30Z" fill="#5e0000" /> : <path d="M-32-32c0-26 64-26 64 0Z" fill={CHERRY} />}
        {open && <path d="M-22-30l8-10 7 5 7-11 8 11 7-6 7 11Z" fill={HONEY} />}
        <path d="M-32-30H32V-2a2 2 0 0 1-2 2H-30a2 2 0 0 1-2-2Z" fill={WINE} />
        <path d="M-32-35H32v5H-32Z" fill={HONEY} />
        {!open && <path d="M-7-39H7v17a2 2 0 0 1-2 2H-5a2 2 0 0 1-2-2Z" fill={HONEY} />}
        <Stitch pattern="heart" size={1.5} x={-19} y={-14} color={LINEN} bold={0.42} />
        <Stitch pattern="heart" size={1.5} x={19} y={-14} color={LINEN} bold={0.42} />
      </g>
    </svg>
  )
}

/** Turning in place, rays and all. */
export const Sun = ({ className }: { className?: string }) => (
  <svg viewBox="-40 -40 80 80" className={className} aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M-4.800-28.800 0-38.900 4.800-28.800Z" transform={`rotate(${i * 30})`} fill={WINE} />)}
    <circle r="24" fill={HONEY} />
    <circle r="15.800" fill="none" stroke={WINE} strokeWidth="2.500" strokeDasharray="4 4" />
    <circle r="7.200" fill={WINE} />
  </svg>
)

const Fir = ({ x, size }: { x: number; size: number }) => (
  <g transform={`translate(${x} 0) scale(${size})`}>
    <path d="M-2.500-12h5V0h-5Z" fill={OCHRE} />
    <path d="M0-78 24-10H-24Z" fill={INK} />
    <Zigzag from={-14} to={14} y={-18} step={4} color="#6b0d08" width={1.8} />
    <Zigzag from={-9} to={9} y={-34} step={4} color="#6b0d08" width={1.8} />
  </g>
)

const HOUSES = [[WINE, INK, HONEY], [LINEN, WINE, WINE], [OCHRE, INK, HONEY], ['#f0cf8a', WINE, WINE]]

function House({ x, width, height, look, pattern }: { x: number; width: number; height: number; look: number; pattern: Pattern }) {
  const [wall, roof, light] = HOUSES[look % HOUSES.length]
  const floors = Math.floor((height - 24) / 26)
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M0 6V${-height}H${width}V6Z`} fill={wall} />
      <path d={`M-4 ${-height} ${width / 2} ${-height - width * 0.62} ${width + 4} ${-height}Z`} fill={roof} />
      <Stitch pattern={pattern} size={1.25} x={width / 2} y={-height - width * 0.2} color={LINEN} bold={0.42} />
      {Array.from({ length: floors * 2 }, (_, i) => (
        <rect key={i} x={width * (i % 2 ? 0.58 : 0.2)} y={-height + 10 + Math.floor(i / 2) * 26} width={width * 0.22} height="14" rx="1.500" fill={light} />
      ))}
      <Zigzag from={4} to={width - 4} y={-6} step={4} color={wall === WINE || wall === OCHRE ? LINEN : WINE} width={1.6} />
    </g>
  )
}

/** Animals look to the left, towards the stork. */
export function Animal({ kind }: { kind: Beast }) {
  const eye = (x: number, y: number, white: string, dot: string) => (
    <g transform={`translate(${x} ${y})`}><path d="M-6 0-2-3.500 3-3.500 6 0 2 3.500-3 3.500Z" fill={white} /><circle r="2" fill={dot} /></g>
  )
  switch (kind) {
    case 'chamois': return (
      <g transform="scale(-0.7 0.7)">
        <path d="M-40 0-36-32-44-46C-28-58 4-54 16-58L24-84 34-90 56-72 50-63 37-63 31-36 27-28 30 0H19L13-26-16-24-24-18-27 0Z" fill={WINE} />
        <path d="M27-86C29-104 20-110 13-101M33-88C37-104 30-113 22-109" fill="none" stroke={WINE} strokeWidth="3.400" strokeLinecap="round" />
        {eye(36, -77, HONEY, INK)}
        <Stitch pattern="diamond" size={1.7} x={-10} y={-40} color={HONEY} bold={0.45} />
      </g>
    )
    case 'bear': return (
      <g transform="scale(-0.72 0.72)">
        <path d="M-54 0-56-36C-54-62-28-70-6-64L12-68 16-79 26-72C44-72 52-58 66-50L61-38 44-33 38-24 40 0H20L16-22-12-20-14 0H-32L-34-18-38 0Z" fill={INK} />
        {eye(36, -58, LINEN, INK)}
        <Stitch pattern="tulip" size={2} x={-22} y={-42} color={LINEN} bold={0.42} />
      </g>
    )
    case 'fox': return (
      <g transform="scale(-0.68 0.68)">
        <path d="M-84-20-66-46-42-42-30-34 4-36 16-54 18-68 27-59 35-68 38-53 60-41 38-33 27-22 26 0H15L11-17-20-16-26 0H-37L-36-20-52-10-72-8Z" fill={CHERRY} />
        <path d="M-84-20-66-46-58-30-72-8Z" fill={LINEN} />
        {eye(35, -47, LINEN, INK)}
        <Stitch pattern="heart" size={1.3} x={-8} y={-26} color={LINEN} bold={0.45} />
      </g>
    )
    case 'sheep': return (
      <g transform="scale(-0.68 0.68)">
        <path d="M-20-14-22 0M-8-12V0M12-12V0M22-14 25 0" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M-34-22-42-34-32-42-30-54-16-52-6-62 6-53 20-58 26-46 36-42 32-28 34-16 20-12 8-8-6-12-20-8Z" fill="#fffdf2" />
        <path d="M28-52 40-60 44-52 58-44 54-34 40-34 30-40Z" fill={INK} />
        {eye(43, -47, LINEN, INK)}
        <Zigzag from={-24} to={20} y={-40} step={4} color={CHERRY} width={2} />
        <Zigzag from={-28} to={24} y={-29} step={4} color={CHERRY} width={2} />
      </g>
    )
  }
}

const Snow = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <path d="M0 0-30 34-18 42-8 32 2 44 14 33 24 41 30 34Z" transform={`translate(${x} ${y}) scale(${size})`} fill={CREAM} />
)

function River({ crossing }: { crossing: Crossing }) {
  const width = crossing.end - crossing.x
  return (
    <g transform={`translate(${crossing.x} 0)`}>
      <path d={`M0 0H${width}V40H0Z`} fill="#2f5585" />
      <Zigzag from={2} to={width - 6} y={15} step={8} color="#7f9fc6" width={2} />
      <Zigzag from={2} to={width - 6} y={34} step={8} color="#7f9fc6" width={2} />
      {crossing.steps.map((s) => (
        <g key={s.x} transform={`translate(${s.x - crossing.x} 0)`}>
          <path d="M-36 10-27-6 25-8 36 10Z" fill={OCHRE} />
          <path d="M-36 10H36L28 26H-26Z" fill="#a5640c" />
        </g>
      ))}
    </g>
  )
}

/** The ledges of `journey.ts`, each with its edges. */
const LEDGES = [[16, 84, 44], [98, 164, 96], [182, 258, 150], [282, 348, 92], [366, 434, 42]]

function Mountain({ crossing, rock }: { crossing: Crossing; rock: LandLook['rock'] }) {
  return (
    <g transform={`translate(${crossing.x} 0)`}>
      <path d="M50 0 150-196 190-160 232-236 280-168 316-190 410 0Z" fill={rock.back} />
      {rock.snow && <><Snow x={232} y={-228} size={0.7} /><Snow x={150} y={-188} size={0.5} /></>}
      <path d={`M0 40${LEDGES.map(([a, b, y]) => `L${a} ${-y}H${b}`).join('')}L452 40Z`} fill={rock.front} />
      {LEDGES.map(([a, b, y]) => (
        <path key={a} d={`M${a - 2} ${-y}H${b + 2}L${b - 5} ${11 - y} ${b - 16} ${6 - y} ${(a + b) / 2 + 6} ${15 - y} ${(a + b) / 2 - 8} ${7 - y} ${a + 14} ${13 - y} ${a} ${7 - y}Z`} fill={rock.top} />
      ))}
      <Zigzag from={22} to={430} y={-16} step={8} color={OCHRE} width={2} />
      <Zigzag from={22} to={430} y={4} step={8} color={OCHRE} width={2} />
      {[70, 150, 226, 302, 380].map((x, i) => <Stitch key={x} pattern={i % 2 ? 'star' : 'diamond'} size={1.9} x={x} y={24} color={HONEY} />)}
    </g>
  )
}

/** What stands right on the path of one unit: trees, and the river or mountain in the middle. */
export function Path({ stretch, look }: { stretch: Stretch; look: LandLook }) {
  const { stops, crossing, index } = stretch
  const last = stops[stops.length - 1].x
  const tree = (x: number, size: number) => (look.tree === 'fir' ? <Fir x={x} size={size} /> : <LeafTree kind={look.tree} x={x} size={size} />)
  return (
    <svg className="pointer-events-none absolute left-0 overflow-visible" style={{ bottom: 40 }} width="1" height="1" viewBox="0 -1 1 1" aria-hidden="true">
      {index === 0 && tree(62, 0.8)}
      {crossing && <>{tree(crossing.x - 34, 0.85)}{tree(crossing.end + 30, 0.75)}</>}
      {/* Between two units, where the stork never stands, and past the landmark. */}
      {tree(last + 246, 0.95)}
      {crossing && (crossing.kind === 'river' ? <River crossing={crossing} /> : <Mountain crossing={crossing} rock={look.rock} />)}
    </svg>
  )
}

const AHEAD_OF_FLAG = 110
const PATTERNS: Pattern[] = ['heart', 'star', 'tulip', 'diamond']

/** The unit's landmark behind its last flags, and houses along the way. */
export function Town({ stretch, look }: { stretch: Stretch; look: LandLook }) {
  const { stops, crossing, index, unit } = stretch
  const last = stops[stops.length - 1]
  // Two villages in a unit, a longer and a shorter one, starting with another house each time.
  const homes = [stops[0].x + 20, (crossing?.end ?? last.x) + 230].flatMap((from, spot) => {
    let x = from * DEPTH.town
    return Array.from({ length: Math.min(look.homes.length, 3) - spot }, (_, i) => {
      const n = index * 5 + spot * 3 + i * 2
      const kind = look.homes[(index + spot + i) % look.homes.length]
      const home = { key: `${spot}${i}`, kind, n, x }
      x += ROOM[kind]
      return home
    })
  })
  return (
    <>
      <svg className="absolute left-0 overflow-visible" style={{ bottom: 40 }} width="1" height="1" viewBox="0 -1 1 1" aria-hidden="true">
        {homes.map(({ key, kind, n, x }) => (kind === 'town'
          ? <House key={key} x={x} width={42 + (n % 3) * 2} height={74 + ((n * 7) % 4) * 11} look={n} pattern={PATTERNS[n % 4]} />
          : <Home key={key} kind={kind} x={x} n={n} colors={look.cottage} />))}
      </svg>
      <img
        src={`${import.meta.env.BASE_URL}landmarks/folk/${unit.id}.svg`}
        alt=""
        data-being={`${unit.id}-landmark`}
        data-kind="landmark"
        width={264}
        height={220}
        className="absolute max-w-none origin-bottom"
        style={{ left: (last.x - AHEAD_OF_FLAG) * DEPTH.town, bottom: 16 }}
      />
    </>
  )
}
/** A wooden signpost to the region next door. */
export const Post = () => (
  <svg viewBox="0 0 10 100" preserveAspectRatio="none" className="absolute bottom-0 left-1/2 h-full w-2 -translate-x-1/2" aria-hidden="true"><path d="M0 0H10V100H0Z" fill={INK} /></svg>
)
