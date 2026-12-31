// The stork's moods, drawn once as plain paths: React shows them in the app, art/moods.mjs turns them into Android drawings.

export const moods = [
  // The ten feelings, in the order they follow each other
  'happy', 'encouraging', 'concerned', 'sad', 'disappointed', 'angry', 'desperate', 'giving-up', 'silent', 'welcome',
  // The widget's own, and the woolly hat for a used freeze
  'studying', 'watching', 'nervous', 'crying', 'panicking', 'relaxed', 'frozen',
] as const
export type Mood = (typeof moods)[number]

export interface Path { d: string; fill?: string; stroke?: string; width?: number; alpha?: number }
/** Children are scaled, then turned, then moved, as Android does it. */
export interface Group { x: number; y: number; turn: number; flip?: boolean; children: Path[] }
export type Shape = Path | Group

const INK = '#23364a', EDGE = '#c9d9e6', WHITE = '#ffffff', RED = '#ef4b3c', LEAF = '#079a5c', LEAF_DEEP = '#067647'
const SKY = '#1c8ee8', TEAR = '#5bb8ff', GOLD = '#ffc531', EMBER = '#ff7a1a', BERRY = '#e23d6d', BLUSH = '#ffb9ae'

/** The colour behind the stork in the widget, on app icons and in notifications. */
export const backdrop: Record<Mood, string> = {
  happy: '#fbe6a6', encouraging: '#d3e3bf', concerned: '#f7dcbb', sad: '#b9c9d6', disappointed: '#e3cdd3', angry: '#e58a70',
  desperate: '#eeb07a', 'giving-up': '#e6dcbc', silent: '#4d1934', welcome: '#ffc917', studying: '#f9d9cf', watching: '#d3e3bf',
  nervous: '#f5c876', crying: '#a3b8ca', panicking: '#df7257', relaxed: '#c5dab2', frozen: '#dbe5ec',
}

/** The sun behind the stork on app icons: [disc, rays], by mood. The normal icon wears honey on wine. */
export const suns = { normal: ['#ffc917', '#ffc917'], welcome: ['#fbf2d3', '#c4161c'], nervous: ['#fbe6a6', '#b9520c'], frozen: ['#fffdf6', '#2f5585'], sad: ['#dbe5ec', '#2f5585'], silent: ['#722a4c', '#94506d'] } as const
export const WINE = '#8c0000'

/** An embroidery sun around the middle of an icon, `size` across. */
export function sun([disc, rays]: readonly [string, string], size: number): Path[] {
  const c = size / 2, r = size * 0.235
  const at = (turn: number, far: number) => `${n(c + far * Math.cos(turn))} ${n(c + far * Math.sin(turn))}`
  return [
    { d: oval(c, c, r), fill: disc },
    { d: Array.from({ length: 16 }, (_, i) => {
      const turn = (i * Math.PI) / 8
      return `M${at(turn - 0.15, r * 1.08)}L${at(turn, r * 1.36)}L${at(turn + 0.15, r * 1.08)}Z`
    }).join(''), fill: rays },
  ]
}

const n = (v: number) => String(Math.round(v * 100) / 100)
const oval = (x: number, y: number, rx: number, ry = rx) =>
  `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`
const line = (d: string, stroke = INK, width = 5): Path => ({ d, stroke, width })
const drop = (x: number, y: number, s = 1, fill = TEAR): Path =>
  ({ d: `M${n(x)} ${n(y)}c${n(5 * s)} ${n(8 * s)} ${n(8 * s)} ${n(11 * s)} ${n(8 * s)} ${n(16 * s)}a${n(8 * s)} ${n(8 * s)} 0 0 1 ${n(-16 * s)} 0c0 ${n(-5 * s)} ${n(3 * s)} ${n(-8 * s)} ${n(8 * s)} ${n(-16 * s)}Z`, fill })
const flake = (x: number, y: number, r: number): Path =>
  line([0, 60, 120].map((a) => {
    const [c, s] = [r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)]
    return `M${n(x - c)} ${n(y - s)}L${n(x + c)} ${n(y + s)}`
  }).join(''), WHITE, 3.5)

const wing = (x: number, y: number, turn: number, flip = false): Group => ({
  x, y, turn, flip,
  children: [
    { d: 'M0 0C-20 4-44 22-58 50c14 2 24-2 30-8-2 8-1 14 2 19 9-4 15-11 17-18 2 6 6 10 11 12C12 40 14 12 0 0Z', fill: WHITE, stroke: EDGE, width: 4 },
    { d: 'M-58 50c14 2 24-2 30-8-2 8-1 14 2 19 9-4 15-11 17-18 2 6 6 10 11 12 2-5 4-10 5-16-24-8-42-6-57-2Z', fill: INK },
  ],
})
const folded = wing(108, 118, 4)
const up = wing(138, 124, -76, true)
const upBehind = wing(66, 122, 82)

type Beak = 'shut' | 'open' | 'down'
const beaks: Record<Beak, Path[]> = {
  shut: [
    { d: 'M141 38c20 3 40 10 53 20-18 7-38 8-53 5-4-8-4-18 0-25Z', fill: RED },
    { d: 'M144 41c14 2 28 6 38 11-14-1-28-3-39-4Z', fill: '#ff8574' },
  ],
  open: [
    { d: 'M142 56c14 2 26 8 36 18-14 5-28 3-38-4Z', fill: '#c9301f' },
    { d: 'M141 36c20 2 40 8 53 19-18 6-38 7-53 5-4-8-4-17 0-24Z', fill: RED },
    { d: 'M144 41c14 2 28 6 38 11-14-1-28-3-39-4Z', fill: '#ff8574' },
  ],
  down: [
    { d: 'M140 40c18 6 34 18 43 33-19 2-36-1-49-8-3-9-1-19 6-25Z', fill: RED },
    { d: 'M142 44c12 4 24 12 32 21-13-4-26-9-36-13Z', fill: '#ff8574' },
  ],
}

const eye = (dx = 0, dy = 0): Path[] => [
  { d: oval(121, 46, 9.5, 11), fill: INK },
  { d: oval(124.5 + dx, 41.5 + dy, 3.6), fill: WHITE },
]
const wide = (pupil: number, dx = 0): Path[] => [
  { d: oval(120, 45, 15, 17), fill: WHITE, stroke: INK, width: 4 },
  { d: oval(122 + dx, 46, pupil), fill: INK },
]
/** An eye with the lid half down. */
const tired: Path[] = [
  { d: 'M111 46h20a10 11 0 0 1-20 0Z', fill: INK },
  line('M107 45h28', INK, 5),
]
const joy = line('M111 49q9-13 18 0')
const asleep = line('M111 46q9 9 18 0')

interface Look { beak: Beak; face: Path[]; blush?: string; behind?: Shape[]; wings?: Shape[]; props?: Shape[] }

const looks: Record<Mood, Look> = {
  happy: { beak: 'open', face: [...eye(), line('M109 29q11-8 22-1', INK, 4)] },
  encouraging: {
    beak: 'open', face: [...eye(), line('M109 27q11-8 22-1', INK, 4)], wings: [up],
    props: [line('M20 60l12 6M30 38l9 10M14 84h13', GOLD, 6)],
  },
  concerned: { beak: 'shut', face: [...eye(0, 1), line('M107 33l18-9')], props: [line('M160 0c0-12 20-12 20 1 0 8-10 8-10 15', EMBER, 7), { d: oval(170, 27, 4.5), fill: EMBER }] },
  sad: { beak: 'down', face: [...eye(-1, 2), line('M105 33l19-10')], props: [drop(112, 60, 0.9)] },
  disappointed: { beak: 'shut', face: [...tired, line('M107 31l24 1')], wings: [wing(104, 118, -30)], props: [{ d: oval(156, 22, 4), fill: INK }, { d: oval(170, 22, 4), fill: INK }, { d: oval(184, 22, 4), fill: INK }] },
  angry: {
    beak: 'open', blush: '#ff6a55', face: [...eye(), line('M103 25l29 12', INK, 7)], wings: [wing(104, 118, -30)],
    props: [line('M62 30c-10-3-10-13-1-15 1-10 14-9 15-1', '#ffffff', 5), line('M146 16l10-12M160 22l14-8', '#c9301f', 6)],
  },
  desperate: {
    beak: 'open', face: [...wide(8), line('M101 27l20-10')], behind: [upBehind], wings: [up],
    props: [drop(108, 63, 0.9), drop(124, 66, 1.1)],
  },
  'giving-up': {
    beak: 'down', face: [...tired, line('M105 34l20-8')], wings: [wing(108, 118, -40)],
    props: [line('M44 196L22 78', '#a8743c', 6), { d: 'M22 78c12-10 24 6 44-6l7 38c-18 12-30-4-44 6Z', fill: WHITE, stroke: EDGE, width: 4 }],
  },
  silent: {
    beak: 'shut', face: [asleep],
    props: [
      { d: 'M82 36C84 8 112-4 144 24c-20-2-42 2-62 12Z', fill: SKY },
      { d: 'M84 18C70 14 58 24 54 44c12-4 22-10 30-10Z', fill: SKY },
      line('M83 38q30-16 62-12', WHITE, 9), { d: oval(53, 48, 8), fill: WHITE },
      line('M156 20h12l-12 13h12M176 2h9l-9 10h9', WHITE, 4.5),
    ],
  },
  welcome: {
    beak: 'open', face: [joy], behind: [upBehind], wings: [up],
    props: [
      line('M30 30l6 10M168 20l8-9M60 14l2 11', BERRY, 6), line('M8 28l10 4M150 6l3-11', LEAF, 6), line('M44 48l-9-3M172 26l12 2', SKY, 6),
      { d: oval(22, 46, 4.5), fill: WHITE }, { d: oval(192, 6, 4.5), fill: WHITE }, { d: oval(76, 8, 4), fill: SKY },
    ],
  },
  studying: {
    beak: 'shut', face: [...eye(0, 3), { d: oval(121, 46, 17), stroke: '#7c4fe0', width: 5 }, line('M104 44l-20-4', '#7c4fe0', 5)],
    wings: [wing(108, 118, -22)],
    props: [
      { d: 'M104 134l38 9 38-9v44l-38 9-38-9Z', fill: BERRY },
      { d: 'M108 131l34 8v42l-34-8ZM176 131l-34 8v42l34-8Z', fill: WHITE, stroke: EDGE, width: 2 },
      line('M115 144l20 5m-20 5 20 5m-20 5 14 3M169 144l-20 5m20 5-20 5m20 5-14 3', '#9fb4c5', 3),
    ],
  },
  watching: {
    beak: 'shut', face: [line('M108 24q12-7 24 0')], wings: [wing(112, 124, 158)],
    props: [
      { d: 'M104 36h26a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4h-26a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4Z', fill: INK },
      { d: 'M132 32h22a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5h-22Z', fill: '#3d566f' },
      { d: 'M154 32h5a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5h-5Z', fill: TEAR },
    ],
  },
  nervous: {
    beak: 'shut', face: [...wide(5, -3), line('M103 26l18-9')],
    props: [
      drop(82, 14, 0.9), drop(68, 34, 0.7), { d: oval(168, 140, 25), fill: WHITE, stroke: GOLD, width: 8 },
      line('M168 124v16l11 7', INK, 5), line('M150 112l-8-7M186 112l8-7', GOLD, 7),
    ],
  },
  crying: {
    beak: 'open', face: [line('M110 43q10 8 21 1'), line('M103 31l19-10')],
    props: [
      line('M112 54c-3 20-6 36-18 52', TEAR, 8), line('M129 54c3 16 4 30 2 46', TEAR, 8),
      { d: oval(100, 219, 72, 9), fill: TEAR }, drop(160, 84, 0.9), drop(150, 112, 0.7),
    ],
  },
  panicking: {
    beak: 'open', face: [...wide(4), line('M100 22l19-9')], behind: [upBehind], wings: [up],
    props: [
      { d: 'M36 222c-20 0-28-13-25-27 3-11 12-15 13-30 14 8 17 18 17 25 3-2 5-6 5-10 9 9 15 19 13 28-2 9-11 14-23 14Z', fill: EMBER },
      { d: 'M37 222c-10 0-14-7-12-14 2-6 8-8 9-15 9 6 15 13 14 19-1 6-5 10-11 10Z', fill: GOLD },
      line('M164 -6v18M181 -6v18', '#8f1d12', 8), { d: oval(164, 25, 4.5), fill: '#8f1d12' }, { d: oval(181, 25, 4.5), fill: '#8f1d12' },
      drop(78, 12, 0.8),
    ],
  },
  relaxed: {
    beak: 'shut', face: [{ d: 'M103 37h38c2 14-6 22-17 22-13 0-21-9-21-22Z', fill: INK }, line('M103 39l-20-5', INK, 5), line('M112 44l7 7', '#8fa3b3', 4)],
    wings: [wing(108, 118, -22)],
    props: [
      { d: 'M136 128h34l-5 46h-24Z', fill: '#e8f6ff', stroke: EDGE, width: 3 }, { d: 'M139 143h28l-3 28h-22Z', fill: '#8a4b2a' },
      line('M156 158l10-44 10-4', BERRY, 4), { d: oval(137, 130, 9), fill: GOLD },
    ],
  },
  frozen: {
    beak: 'shut', blush: '#8fd0ff', face: [...eye(), line('M109 30q10-5 20 0', INK, 4)],
    props: [
      { d: 'M80 34C80 2 104-8 120-6c20 2 32 16 30 38-22-8-48-8-70 2Z', fill: BERRY },
      line('M88 14l8 6 8-8 8 7 8-8 8 8 9-6', WHITE, 4), line('M81 35q34-14 69-3', WHITE, 11), { d: oval(114, -6, 10), fill: WHITE },
      flake(30, 34, 11), flake(178, 92, 9), flake(20, 96, 7), flake(182, 12, 8),
    ],
  },
}

/** Everything to draw, back to front, in a space 200 wide and 230 high (props may reach 16 above it). */
export function drawMood(mood: Mood): Shape[] {
  const { beak, face, blush = BLUSH, behind = [], wings = [folded], props = [] } = looks[mood]
  return [
    { d: oval(98, 221, 56, 7), fill: INK, alpha: 0.13 },
    line('M84 176v42m-9 1h22M112 176v42m-9 1h22', RED, 8),
    { d: 'M58 128c-18 0-32 8-42 20 10 4 18 4 24 2-3 5-4 10-3 14 14 0 26-8 33-18Z', fill: INK },
    ...behind,
    { d: 'M98 94c34 0 54 20 54 46 0 28-24 46-54 46s-54-18-54-46c0-28 22-46 54-46Z', fill: WHITE, stroke: EDGE, width: 4 },
    { d: 'M62 160c14 18 52 22 78 2-6 14-22 22-42 22-16 0-30-8-36-24Z', fill: '#e6eff6' },
    { d: 'M94 122V54h36v68Z', fill: WHITE },
    line('M94 104V60M130 104V80', EDGE, 4),
    { d: 'M88 34c-10-4-16-2-20 4 8 0 12 4 16 10M92 24c-6-8-13-9-19-6 7 3 9 8 12 14', fill: WHITE, stroke: EDGE, width: 4 },
    { d: oval(114, 48, 34), fill: WHITE, stroke: EDGE, width: 4 },
    { d: 'M96 78h32v12H96Z', fill: WHITE },
    ...beaks[beak],
    { d: oval(104, 66, 7), fill: blush },
    ...face,
    { d: 'M106 104c-4 16-8 30-17 40l20 8c7-14 10-30 10-46Z', fill: LEAF_DEEP },
    { d: 'M96 88h32a10 10 0 0 1 0 20H96a10 10 0 0 1 0-20Z', fill: LEAF },
    line('M94 98l5-5 5 5 5-5 5 5 5-5 5 5 5-5', WHITE, 3),
    ...wings,
    ...props,
  ]
}
