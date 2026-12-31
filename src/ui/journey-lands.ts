// The twelve lands of the journey: what the horizon, the hills, the villages and the plants look like in each region.
// Horizon and hills are background pictures that repeat; y counts up from the foot of the picture here.
import { picture } from './horizon'
import { zigzag } from './stitch'

export type HomeKind = 'town' | 'tower' | 'cottage' | 'chalet' | 'gable' | 'church' | 'mine' | 'hay'
export type TreeKind = 'fir' | 'apple' | 'poplar'
export type PlantKind = 'poppies' | 'vine' | 'wheat' | 'spruce' | 'sunflowers' | 'rocks'

export interface LandLook {
  far: Picture
  hills: Picture
  /** The colour of the nearest hill, which goes on under the stork's feet. */
  earth: string
  /** The houses of a village, in turn. */
  homes: HomeKind[]
  /** Wall, roof and trim of its cottages. */
  cottage: [wall: string, roof: string, trim: string]
  tree: TreeKind
  /** Grows close to the viewer. */
  plant: PlantKind
  /** The mountains to climb: rock, peaks behind, what lies on the ledges, and whether the peaks have snow. */
  rock: { front: string; back: string; top: string; snow: boolean }
}
interface Picture { image: string; width: number }

/** Room each kind takes along the path; a `town` house is drawn in JourneyArt, the rest in JourneyWorld. */
export const ROOM: Record<HomeKind, number> = { town: 48, tower: 48, cottage: 92, chalet: 88, gable: 52, church: 98, mine: 82, hay: 48 }

/** How much faster than the path the plants in front pass by. */
export const FRONT = 1.6

const WINE = '#8c0000'
const DARK = '#6b0d08'
const SNOW = '#fdf9ec'
const OCHRE = '#cd8417'
const HIGH = 330
const up = (y: number) => Math.round((HIGH - y) * 10) / 10
const at = (points: [x: number, y: number][]) => `M${points.map(([x, y]) => `${Math.round(x)} ${up(y)}`).join('L')}Z`
const shape = (points: [number, number][], fill: string) => `<path d="${at(points)}" fill="${fill}"/>`

/** A picture whose ends meet: what sticks out on one side comes in on the other. */
const looped = (width: number, body: string): Picture => ({
  width,
  image: picture(width, HIGH, `<g id="a">${body}</g><use href="#a" x="${-width}"/><use href="#a" x="${width}"/>`),
})

/** Light falls from the left, so the right side of a peak is a step darker. The snow keeps a rim of rock, or its cream would melt into the sky. */
const peak = (x: number, h: number, w: number, light: string, shade: string, snow = false) =>
  shape([[x - w, 0], [x - w * 0.46, h * 0.5], [x - w * 0.36, h * 0.56], [x, h], [x + w * 0.3, h * 0.66], [x + w * 0.4, h * 0.62], [x + w, 0]], light)
  + shape([[x, h], [x + w * 0.3, h * 0.66], [x + w * 0.4, h * 0.62], [x + w, 0], [x + w * 0.18, 0], [x + w * 0.02, h * 0.55], [x + w * 0.1, h * 0.7]], shade)
  + (snow ? shape([[x - w * 0.01, h * 0.94], [x - w * 0.19, h * 0.71], [x - w * 0.13, h * 0.74], [x - w * 0.08, h * 0.62], [x - w * 0.01, h * 0.73], [x + w * 0.06, h * 0.7]], SNOW) : '')
const dome = (x: number, h: number, w: number, fill: string) =>
  `<path d="M${x - w} ${up(0)}C${x - w * 0.55} ${up(0)} ${x - w * 0.5} ${up(h)} ${x} ${up(h)}S${x + w * 0.55} ${up(0)} ${x + w} ${up(0)}Z" fill="${fill}"/>`
/** A karst plateau: flat on top, with pale cliffs and caves. */
const plateau = (x: number, h: number, w: number, light: string, shade: string) =>
  shape([[x - w, 0], [x - w * 0.72, h * 0.62], [x - w * 0.66, h], [x + w * 0.6, h], [x + w * 0.7, h * 0.6], [x + w, 0]], shade)
  + shape([[x - w * 0.72, h * 0.62], [x - w * 0.66, h], [x + w * 0.6, h], [x + w * 0.7, h * 0.6], [x + w * 0.5, h * 0.67], [x + w * 0.3, h * 0.58], [x + w * 0.08, h * 0.68], [x - w * 0.2, h * 0.57], [x - w * 0.45, h * 0.68]], light)
  + [-0.4, 0.42].map((k) => `<path d="M${x + w * k - 9} ${up(h * 0.68)}v-9a9 11 0 0 1 18 0v9Z" fill="${shade}"/>`).join('')
/** One rounded limestone tooth of the Pieniny. */
const tooth = (x: number, h: number, w: number, light: string, shade: string) =>
  `<path d="M${x - w} ${up(0)}L${x - w * 0.6} ${up(h * 0.8)}Q${x - w * 0.4} ${up(h)} ${x} ${up(h)}L${x + w * 0.2} ${up(0)}Z" fill="${light}"/><path d="M${x} ${up(h)}Q${x + w * 0.5} ${up(h)} ${x + w * 0.62} ${up(h * 0.72)}L${x + w} ${up(0)}H${x + w * 0.1}L${x + w * 0.16} ${up(h * 0.6)}Z" fill="${shade}"/>`

/** The top of rolling hills, the same at both ends. */
const roll = (width: number, low: number, waves: [height: number, times: number, shift: number][]) => (x: number) =>
  low + waves.reduce((sum, [height, times, shift]) => sum + height * Math.sin((x / width) * 2 * Math.PI * times + shift), 0)
type Roll = ReturnType<typeof roll>
const line = (top: Roll, from: number, to: number, drop = 0) => {
  let d = ''
  for (let x = from; x <= to; x += 20) d += `${d ? 'L' : 'M'}${x} ${up(top(x) - drop)}`
  return d
}
const ground = (top: Roll, width: number, fill: string) => `<path d="${line(top, 0, width)}V${HIGH}H0Z" fill="${fill}"/>`
/** Rows sewn along a hillside: vines, furrows or meadows. */
const rows = (top: Roll, from: number, to: number, count: number, color: string, dash: string, width = 3) =>
  Array.from({ length: count }, (_, i) => `<path d="${line(top, from + i * 20, to - i * 20, 14 + i * 13)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" stroke-linecap="round"/>`).join('')
const firs = (top: Roll, xs: number[], color: string, size = 1) =>
  xs.map((x, i) => {
    const h = (34 + (i % 3) * 9) * size
    return shape([[x - h * 0.3, top(x) - 5], [x, top(x) + h], [x + h * 0.3, top(x) - 5]], color)
  }).join('')
const spread = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step + ((i * 7) % 5) * step * 0.09)
/** A broken castle on its hill, far away. */
const ruin = (x: number, y: number, fill: string) =>
  shape([[x - 24, y - 8], [x - 24, y + 14], [x - 17, y + 10], [x - 10, y + 16], [x - 10, y + 32], [x - 5, y + 27], [x, y + 33], [x + 4, y + 30], [x + 4, y + 12], [x + 15, y + 15], [x + 22, y + 7], [x + 24, y - 8]], fill)
const steeple = (x: number, y: number, h: number, fill: string) =>
  shape([[x - 6, y - 6], [x - 6, y + h * 0.55], [x, y + h], [x + 6, y + h * 0.55], [x + 6, y + 14], [x + 24, y + 14], [x + 28, y + 6], [x + 28, y - 6]], fill)
const water = (y: number, h: number, width: number) =>
  `<path d="M0 ${up(y + h)}H${width}V${up(y)}H0Z" fill="#7f9fc6"/><path d="${zigzag(0, width, up(y + h - 8), 5)}" fill="none" stroke="#a9c0da" stroke-width="1.500"/>`
/** Round trees along a crest, in autumn colours. */
const beeches = (top: Roll, xs: number[]) => xs.map((x, i) => {
  const r = 14 + ((i * 2) % 3) * 3
  return `<path d="M${x} ${up(top(x) - 6)}V${up(top(x) + r)}" stroke="#5e0000" stroke-width="4"/><circle cx="${x}" cy="${up(top(x) + r + 8)}" r="${r}" fill="${i % 3 === 1 ? '#b9520c' : '#c98a2c'}"/>`
}).join('')
const haycocks = (top: Roll, xs: number[]) => xs.map((x) => `<path d="M${x - 13} ${up(top(x) - 5)}Q${x - 11} ${up(top(x) + 17)} ${x} ${up(top(x) + 26)}Q${x + 11} ${up(top(x) + 17)} ${x + 13} ${up(top(x) - 5)}Z" fill="#c98a2c"/>`).join('')

const PALE = '#f3dca6'
const PALE_SHADE = '#ecce8d'
const SAND = '#e8bd6c'
const STITCH = '#cf9a43'
const SOIL = { front: DARK, back: '#d99a3a', top: SNOW, snow: true }
const MEADOW = { front: '#8a3a05', back: '#dba44c', top: '#ffc917', snow: false }

const WIDE = 1000
const LONG = 1160

// The lands, west to east and home again.

const danube = roll(LONG, 66, [[12, 1, 0.4], [7, 2, 1]])
const vines = roll(LONG, 88, [[17, 2, 0], [8, 3, 2]])
const mines = roll(LONG, 88, [[14, 2, 1], [10, 3, 0]])
const ridge = roll(LONG, 98, [[17, 2, 2], [8, 5, 0]])
const basin = roll(LONG, 82, [[14, 1, 1], [8, 3, 1]])
const tatras = roll(LONG, 82, [[9, 2, 0], [6, 3, 2]])
const meadow = roll(LONG, 94, [[24, 2, 0.6], [6, 3, 0]])
const plain = roll(LONG, 52, [[4, 1, 0], [3, 3, 1]])
const beech = roll(LONG, 90, [[20, 3, 0], [8, 2, 1]])
const spis = roll(LONG, 78, [[15, 1, 2], [9, 3, 0]])
const karst = roll(LONG, 84, [[12, 2, 0], [8, 3, 1]])

export const LANDS: Record<string, LandLook> = {
  // Bratislava: the Danube runs through a city of towers, with the last low hills of the Carpathians behind.
  r1: {
    far: looped(WIDE, dome(170, 158, 270, PALE) + dome(690, 132, 330, PALE) + [380, 610, 905].map((x, i) => steeple(x, 96, [86, 62, 74][i], '#e2b766')).join('') + dome(430, 112, 300, PALE_SHADE) + dome(930, 114, 280, PALE_SHADE)),
    hills: looped(LONG, water(56, 46, LONG) + ground(danube, LONG, SAND) + rows(danube, 80, 480, 2, STITCH, '1 13') + rows(danube, 700, 1060, 2, STITCH, '1 13')),
    earth: SAND,
    homes: ['town', 'tower', 'town', 'town'], cottage: ['#faf3cd', WINE, WINE], tree: 'apple', plant: 'poppies', rock: MEADOW,
  },
  // The west: vineyards under the Little Carpathians, with a castle on every other hill.
  r2: {
    far: looped(WIDE, dome(120, 176, 200, PALE) + ruin(120, 176, '#dfae58') + dome(410, 150, 240, PALE_SHADE) + dome(700, 196, 210, PALE) + ruin(700, 196, '#dfae58') + dome(910, 136, 210, PALE_SHADE)),
    hills: looped(LONG, ground(vines, LONG, SAND) + rows(vines, 60, 500, 4, WINE, '1 11', 5) + rows(vines, 660, 1080, 3, WINE, '1 11', 5)),
    earth: SAND,
    homes: ['cottage', 'town', 'cottage'], cottage: ['#fffdf2', '#c4161c', OCHRE], tree: 'poplar', plant: 'vine', rock: MEADOW,
  },
  // The heart: old volcanoes and mining towns.
  r3: {
    far: looped(WIDE, peak(150, 160, 210, PALE, PALE_SHADE) + dome(420, 190, 200, PALE) + peak(700, 205, 230, PALE, PALE_SHADE) + dome(930, 146, 190, PALE_SHADE)),
    hills: looped(LONG, ground(mines, LONG, '#e4b465') + rows(mines, 120, 520, 3, '#fbe3a6', '15 10', 4) + firs(mines, [640, 668, 700, 990, 1022], '#a5640c')),
    earth: '#e4b465',
    homes: ['town', 'mine', 'cottage'], cottage: ['#f0cf8a', DARK, WINE], tree: 'apple', plant: 'poppies', rock: { ...MEADOW, back: '#d99a3a' },
  },
  // Považie and Kysuce: steep ridges, spruce to the top, and cottages painted in white.
  r4: {
    far: looped(WIDE, peak(120, 178, 190, PALE, PALE_SHADE) + peak(330, 226, 220, PALE, PALE_SHADE) + peak(560, 186, 200, PALE, PALE_SHADE) + peak(800, 238, 230, PALE, PALE_SHADE)),
    hills: looped(LONG, ground(ridge, LONG, '#d9a24a') + firs(ridge, [...spread(30, 330, 33), ...spread(610, 880, 33)], '#8a3a05')),
    earth: '#d9a24a',
    homes: ['cottage', 'cottage', 'hay'], cottage: ['#3b130c', OCHRE, '#fffdf2'], tree: 'fir', plant: 'spruce', rock: { ...SOIL, top: '#e8bd6c', snow: false },
  },
  // Liptov and Orava: a wide basin with hay, between the sharp Rozsutec and the long snowy Low Tatras.
  r5: {
    far: looped(WIDE, peak(560, 192, 240, PALE, PALE_SHADE, true) + peak(890, 186, 230, PALE, PALE_SHADE, true) + peak(725, 222, 290, PALE, PALE_SHADE, true) + peak(190, 250, 170, PALE, PALE_SHADE) + peak(300, 188, 130, PALE, PALE_SHADE)),
    hills: looped(LONG, ground(basin, LONG, SAND) + rows(basin, 90, 430, 2, '#fbe3a6', '15 10', 4) + firs(basin, [...spread(560, 760, 30), 1010, 1042], '#a5640c')),
    earth: SAND,
    homes: ['cottage', 'hay', 'cottage'], cottage: [OCHRE, '#3b130c', '#faf3cd'], tree: 'fir', plant: 'wheat', rock: SOIL,
  },
  // The High Tatras: a wall of peaks over dark forest and a mountain lake.
  r6: {
    far: looped(WIDE, [[80, 206, 130], [330, 226, 140], [560, 214, 130], [830, 232, 150], [205, 262, 160], [690, 274, 180], [450, 190, 110], [950, 196, 100]].map(([x, h, w]) => peak(x, h, w, '#f0d59b', '#e2ba70', true)).join('')),
    hills: looped(LONG, ground(tatras, LONG, '#d9a24a') + water(34, 22, LONG) + `<path d="${line((x) => 58 - 24 * Math.sin((x / LONG) * Math.PI * 2 - 0.9), 0, LONG)}V${HIGH}H0Z" fill="${SAND}"/>` + firs(tatras, spread(20, 1130, 34), DARK, 0.9)),
    earth: SAND,
    homes: ['chalet', 'chalet'], cottage: [OCHRE, DARK, '#faf3cd'], tree: 'fir', plant: 'spruce', rock: SOIL,
  },
  // Pohronie and Podpoľanie: lone farms and haystacks on big round meadows.
  r7: {
    far: looped(WIDE, dome(560, 214, 460, PALE) + dome(130, 160, 260, PALE_SHADE) + dome(900, 150, 220, PALE_SHADE)),
    hills: looped(LONG, ground(meadow, LONG, '#e6b85c') + rows(meadow, 60, 380, 3, '#fbe3a6', '15 10', 4) + haycocks(meadow, [470, 640, 680, 1000])),
    earth: '#e6b85c',
    homes: ['hay', 'cottage', 'hay'], cottage: ['#fffdf2', '#8a3a05', '#c4161c'], tree: 'apple', plant: 'wheat', rock: MEADOW,
  },
  // Košice and Zemplín: a lowland under a wide sky, sunflowers, a lake, and the Vihorlat far away.
  r8: {
    far: looped(WIDE, peak(240, 128, 230, PALE, PALE_SHADE) + dome(470, 104, 200, PALE_SHADE) + peak(880, 108, 180, PALE, PALE_SHADE)),
    hills: looped(LONG, water(44, 26, LONG) + ground(plain, LONG, '#ecc066') + rows(plain, 40, 1120, 2, '#c4161c', '1 21', 5)),
    earth: '#ecc066',
    homes: ['cottage', 'tower', 'cottage'], cottage: ['#fffdf2', '#cd8417', '#2f5585'], tree: 'poplar', plant: 'sunflowers', rock: MEADOW,
  },
  // Šariš: castle hills as round as loaves, and wooden churches.
  r9: {
    far: looped(WIDE, dome(210, 206, 170, PALE) + ruin(210, 206, '#dfae58') + dome(470, 144, 230, PALE_SHADE) + dome(720, 178, 150, PALE) + dome(920, 140, 200, PALE_SHADE)),
    hills: looped(LONG, ground(beech, LONG, '#dfa750') + beeches(beech, [60, 96, 134, 460, 494, 836, 872, 912])),
    earth: '#dfa750',
    homes: ['church', 'cottage'], cottage: ['#8a3a05', '#3b130c', '#ffc917'], tree: 'apple', plant: 'poppies', rock: MEADOW,
  },
  // Spiš and Pieniny: white limestone teeth, with the Tatras behind.
  r10: {
    far: looped(WIDE, peak(640, 196, 170, PALE, PALE_SHADE, true) + peak(810, 232, 190, PALE, PALE_SHADE, true) + peak(960, 180, 150, PALE, PALE_SHADE, true) + [[120, 196, 66], [200, 236, 70], [282, 214, 62], [352, 164, 60]].map(([x, h, w]) => tooth(x, h, w, '#f8eac2', '#e2ba70')).join('') + dome(230, 104, 330, PALE_SHADE)),
    hills: looped(LONG, ground(spis, LONG, SAND) + rows(spis, 90, 470, 3, STITCH, '15 10', 4) + firs(spis, spread(660, 900, 31), '#8a3a05')),
    earth: SAND,
    homes: ['gable', 'gable', 'gable'], cottage: ['#faf3cd', WINE, WINE], tree: 'fir', plant: 'rocks', rock: { front: '#a5640c', back: '#f0cf8a', top: SNOW, snow: false },
  },
  // Horehronie and Gemer: flat karst plateaus full of caves.
  r11: {
    far: looped(WIDE, plateau(250, 186, 290, '#f5e2b3', '#e2ba70') + plateau(770, 214, 260, '#f5e2b3', '#e2ba70')),
    hills: looped(LONG, ground(karst, LONG, '#dfa750') + firs(karst, [...spread(70, 270, 31), ...spread(720, 860, 31)], '#8a3a05') + rows(karst, 380, 660, 2, '#fbe3a6', '15 10', 4)),
    earth: '#dfa750',
    homes: ['cottage', 'mine', 'cottage'], cottage: ['#faf3cd', '#8c0000', '#8a3a05'], tree: 'fir', plant: 'rocks', rock: { front: '#8a3a05', back: '#f0cf8a', top: '#fbf2d3', snow: false },
  },
}
// The way home: the vineyards again, now in autumn red, and the Danube at last.
LANDS.r12 = {
  ...LANDS.r2,
  far: looped(WIDE, dome(150, 180, 220, '#f3d3a0') + ruin(150, 180, '#dba058') + dome(480, 146, 260, '#eec084') + dome(800, 170, 230, '#f3d3a0')),
  hills: looped(LONG, water(56, 46, LONG) + ground(danube, LONG, '#dd9d4b') + rows(danube, 60, 560, 3, '#c4161c', '1 11', 5) + beeches(danube, [760, 796, 834])),
  earth: '#dd9d4b',
  homes: ['cottage', 'town', 'tower'], cottage: ['#fffdf2', '#8a3a05', '#c4161c'], tree: 'apple',
}

/** How far the day is on: 0 in daylight, 1 when the sun goes down at the end of a region. */
export const dusk = (way: number) => Math.min(1, Math.max(0, (way - 0.7) / 0.27))
/** The height of the sun over the day, from 0 on the horizon to 1 at noon. */
export const noon = (way: number) => Math.max(0, 1 - (Math.abs(way - 0.4) / 0.6) ** 2)
