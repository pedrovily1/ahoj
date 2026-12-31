/** What a region looks like close by: its houses, its trees, and the plants that pass in front of the path. As in JourneyArt, the ground is y = 0. */
import { AHEAD, type Stretch } from './journey'
import { FRONT, type HomeKind, type LandLook, type PlantKind, type TreeKind } from './journey-lands'
import { zigzag } from './stitch'

const INK = '#1a0b0a'
const WINE = '#8c0000'
const CHERRY = '#c4161c'
const HONEY = '#ffc917'
const OCHRE = '#cd8417'
const LINEN = '#faf3cd'

const Sewn = ({ d, color, width = 1.8 }: { d: string; color: string; width?: number }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
)
const windows = (xs: number[], y: number, color: string, w = 8, h = 11) => xs.map((x) => <rect key={x} x={x} y={y} width={w} height={h} rx="1" fill={color} />)

const GABLES = [[WINE, HONEY, LINEN], ['#f0cf8a', WINE, WINE], [LINEN, WINE, CHERRY], [OCHRE, INK, LINEN]]

export function Home({ kind, x, n, colors: [wall, roof, trim] }: { kind: Exclude<HomeKind, 'town'>; x: number; n: number; colors: LandLook['cottage'] }) {
  const draw = {
    /** A city church. */
    tower: () => <>
      <path d="M0 6V-112H34V6Z" fill={LINEN} />
      <path d="M24 6V-112H34V6Z" fill="#ecd9a0" />
      <path d="M-3-112H37C37-128 24-126 22-140L17-164 12-140C10-126-3-128-3-112Z" fill={WINE} />
      <circle cx="17" cy="-94" r="8" fill={HONEY} /><path d="M17-99V-94H21" stroke={WINE} strokeWidth="2" fill="none" />
      <path d="M11-46v-20a6 7 0 0 1 12 0v20Z" fill={WINE} />
      <Sewn d={zigzag(3, 31, -26, 4)} color={CHERRY} />
    </>,
    /** Low and long, with a pattern sewn along the wall. */
    cottage: () => <>
      <path d="M0 6V-34H82V6Z" fill={wall} />
      <path d="M-6-32 9-66H73L88-32Z" fill={roof} />
      <Sewn d={zigzag(12, 70, -42, 4)} color={trim} />
      <path d="M36 6V-21H49V6Z" fill={trim} />
      {windows([10, 62], -24, trim, 11, 12)}
      <Sewn d={zigzag(3, 31, -4, 4)} color={trim} /><Sewn d={zigzag(53, 79, -4, 4)} color={trim} />
      {n % 2 === 0 && <path d="M58-62V-78H67V-60Z" fill={roof} />}
    </>,
    /** A Tatra house, nearly all roof. */
    chalet: () => <>
      <path d="M8 6V-46H68V6Z" fill={wall} />
      <path d="M12-46 38-100 64-46Z" fill={trim} />
      <path d="M38-86V-46M24-62H52M27-46 38-62 49-46" stroke={roof} strokeWidth="4" fill="none" />
      <path d="M38-114 82-34 73-30 38-92 3-30-6-34Z" fill={roof} />
      {windows([16, 33, 50], -36, HONEY, 11, 14)}
      <Sewn d={zigzag(10, 66, -8, 4)} color={LINEN} />
    </>,
    /** A merchant's house in a Spiš square. */
    gable: () => {
      const [front, step, light] = GABLES[n % GABLES.length]
      return <>
        <path d="M0 6V-86H6V-98H13V-110H19V-120H29V-110H35V-98H42V-86H48V6Z" fill={front} />
        <path d="M-1-86H7V-90H-1ZM5-98H14V-102H5ZM12-110H20V-114H12ZM18-120H30V-124H18ZM28-110H36V-114H28ZM34-98H43V-102H34ZM41-86H49V-90H41Z" fill={step} />
        {windows([8, 20, 32], -76, light)}{windows([8, 32], -50, light)}{windows([20], -98, light)}
        <path d="M15 6V-16a9 9 0 0 1 18 0V6Z" fill={step} />
      </>
    },
    /** A wooden church of the east: three towers, lower and lower. */
    church: () => <>
      <path d="M0 6V-30H88V6Z" fill="#8a3a05" />
      <path d="M-6-27 5-52H92L95-27Z" fill={INK} />
      {[[17, 72, 1], [48, 58, 0.85], [76, 46, 0.7]].map(([cx, h, s]) => (
        <g key={cx} transform={`translate(${cx} ${-h})`}>
          <path d={`M${-11 * s} 0H${11 * s}V${h - 44}H${-11 * s}Z`} fill="#a5640c" />
          <g transform={`scale(${s})`}>
            <path d="M-17 2-9-11H9L17 2Z" fill={INK} />
            <path d="M-6-11C-16-22-3-26-1-36H1C3-26 16-22 6-11Z" fill={CHERRY} />
            <path d="M0-35V-52M-5-46H5M-3.500-41H3.500" stroke={HONEY} strokeWidth="2.400" />
          </g>
        </g>
      ))}
      <path d="M11 6V-18H23V6Z" fill={INK} />{windows([42, 66], -20, HONEY, 9, 9)}
      <Sewn d={zigzag(28, 84, -4, 4)} color={HONEY} />
    </>,
    /** The winding tower of a mine. */
    mine: () => <>
      <path d="M18 6 34-92H44L60 6H51L39-72 27 6Z" fill={INK} />
      <path d="M25-30H53M22-8H56M29-54H49" stroke={INK} strokeWidth="4" />
      <circle cx="39" cy="-96" r="13" fill={LINEN} stroke={WINE} strokeWidth="5" />
      <path d="M39-108V-84M27-96H51" stroke={WINE} strokeWidth="2.500" />
      <path d="M46 6V-24L60-36 74-24V6Z" fill={WINE} />{windows([56], -18, HONEY, 9, 10)}
    </>,
    /** Hay drying round a pole. */
    hay: () => <>
      <path d="M20-68V0" stroke={INK} strokeWidth="3" />
      <path d="M0 4C0-26 12-34 20-58 28-34 40-26 40 4Z" fill="#dc9b2e" />
      <Sewn d="M11-20 14-29M21-26V-38M28-14 26-24M12-3 13-11M25 0 25-8" color="#fbe3a6" width={2.5} />
    </>,
  }
  return <g transform={`translate(${x} 0)`}>{draw[kind]()}</g>
}

/** Trees of the lowlands and orchards; the spruce is drawn in JourneyArt. */
export function LeafTree({ kind, x, size }: { kind: Exclude<TreeKind, 'fir'>; x: number; size: number }) {
  return (
    <g transform={`translate(${x} 0) scale(${size})`}>
      {kind === 'poplar' ? <>
        <path d="M-2.500-14h5V0h-5Z" fill={OCHRE} />
        <path d="M0-112C15-84 16-32 0-10-16-32-15-84 0-112Z" fill={INK} />
        <Sewn d="M0-24V-92M0-40 6-48M0-40-6-48M0-58 6-66M0-58-6-66M0-76 5-83M0-76-5-83" color="#a5640c" />
      </> : <>
        <path d="M-3.500-32h7V0h-7Z" fill={INK} />
        <circle cy="-52" r="28" fill="#b9520c" />
        <path d="M9-78.500A28 28 0 0 1 0-24 34 34 0 0 0 9-78.500Z" fill="#8a3a05" />
        {[[-14, -58], [-2, -68], [-8, -42], [6, -52], [16, -62], [14, -40]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="3.600" fill={HONEY} />)}
      </>}
    </g>
  )
}

function Plant({ kind, x, flip }: { kind: PlantKind; x: number; flip: boolean }) {
  const stems = (d: string, color = INK) => <path d={d} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
  const draw = {
    poppies: () => <>
      {stems('M-30 6C-32-14-36-22-40-34M-4 6C-4-20-2-36 2-50M24 6C26-10 32-18 38-26M-16 6-22-10M12 6 18-14')}
      {[[-40, -36, 1], [2, -53, 1.200], [38, -28, 0.9]].map(([cx, cy, s]) => (
        <g key={cx} transform={`translate(${cx} ${cy}) scale(${s})`}><path d="M0 9C-20 9-17-12-9-11-5-15 5-15 9-11 17-12 20 9 0 9Z" fill={CHERRY} /><path d="M0 9C-7 7-7-2 0-2S7 7 0 9Z" fill={INK} /></g>
      ))}
    </>,
    vine: () => <>
      <path d="M-34 6V-52M36 6V-52" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {stems('M-52-34C-30-50-10-26 10-38S40-44 54-34', '#8a3a05')}
      {[[-22, -40], [22, -44], [48, -32]].map(([cx, cy]) => <path key={cx} d="M0 12-6 5-14 6-12-3-17-9-8-10-4-17 0-12 5-17 8-10 17-9 12-3 14 6 6 5Z" transform={`translate(${cx} ${cy})`} fill={OCHRE} />)}
      {[[-4, -28], [34, -26]].map(([cx, cy]) => <g key={cx} fill="#722a4c">{[[-7, 0], [0, 0], [7, 0], [-3.500, 7], [3.500, 7], [0, 14]].map(([a, c]) => <circle key={`${a} ${c}`} cx={cx + a} cy={cy + c} r="4.800" />)}</g>)}
    </>,
    wheat: () => [[-36, -40, -8], [-18, -54, -4], [0, -46, 0], [17, -58, 5], [36, -42, 10]].map(([cx, top, lean]) => (
      <g key={cx} transform={`translate(${cx} 6) rotate(${lean})`}>
        <path d={`M0 0V${top}`} stroke={OCHRE} strokeWidth="3" />
        {[0, 9, 18].map((d) => <path key={d} d={`M0 ${top + d + 6}q-9-3-7-12 7 3 7 12 0-9 7-12 2 9-7 12Z`} fill="#dc9b2e" />)}
        <path d={`M0 ${top + 2}q-5-7 0-14 5 7 0 14Z`} fill="#dc9b2e" />
      </g>
    )),
    spruce: () => <>
      <path d="M-26-60-4 8H-50ZM18-44 40 8H-4Z" fill={INK} />
      <Sewn d={`${zigzag(-38, -16, -8, 4)}${zigzag(-34, -20, -24, 4)}${zigzag(6, 28, -6, 4)}`} color={WINE} width={2.4} />
    </>,
    sunflowers: () => <>
      {stems('M-30 6V-34M4 6V-52M38 6V-28M-30-8-42-18M4-16 18-26M38-4 26-12')}
      {[[-30, -36, 1], [4, -56, 1.200], [38, -30, 0.9]].map(([cx, cy, s]) => (
        <g key={cx} transform={`translate(${cx} ${cy}) scale(${s})`}>
          {Array.from({ length: 10 }, (_, i) => <path key={i} d="M-4.500-9 0-19 4.500-9Z" transform={`rotate(${i * 36})`} fill={HONEY} />)}
          <circle r="10" fill="#5e0000" /><circle r="5" fill="none" stroke={OCHRE} strokeWidth="2" strokeDasharray="2 2.500" />
        </g>
      ))}
    </>,
    rocks: () => <>
      <path d="M-52 8-40-24-22-34-8-16 4 8Z" fill="#f0cf8a" /><path d="M-22-34-8-16 4 8H-22L-28-14Z" fill="#cf9a43" />
      <path d="M2 8 12-14 30-18 46 8Z" fill="#f0cf8a" /><path d="M30-18 46 8H26Z" fill="#cf9a43" />
      {stems('M-6 8-10-6M-2 8 2-10M4 8 10-4', WINE)}
    </>,
  }
  return <g transform={`translate(${x} 0) scale(${flip ? -1.1 : 1.1} 1.1)`}>{draw[kind]()}</g>
}

/**
 * Plants close to the viewer. Each belongs between two stops: it crosses the middle on the way from one to the other,
 * and while the view rests at either it stands at the edge, clear of the stork and the flag.
 */
export function Front({ stretch, plant }: { stretch: Stretch; plant: PlantKind }) {
  const { stops, index } = stretch
  return (
    <svg className="absolute bottom-0 left-0 overflow-visible" width="1" height="1" viewBox="0 -1 1 1">
      {stops.flatMap((s, i) => {
        const after = stops[i + 1]
        return i % 2 === index % 2 && after?.x - s.x < 200
          ? [<Plant key={s.slot} kind={plant} x={(s.stand + AHEAD) * FRONT + 112} flip={i % 4 > 1} />]
          : []
      })}
    </svg>
  )
}
