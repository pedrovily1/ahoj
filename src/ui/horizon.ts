// The repeating parts of the journey, as background pictures: the horizon, and the ribbon the stork walks on.
import type { Land } from '../types'
import { stitches } from './stitch'

export const INK = '#1a0b0a'
export const WINE = '#8c0000'
export const CREAM = '#fdf9ec'
const SAND = '#e8bd6c'
const PALE = '#f3dca6'

/** How much slower than the path the things behind it pass by. */
export const DEPTH = { town: 0.78, hills: 0.45, far: 0.2 }

export const picture = (width: number, height: number, body: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`)}")`

const peaks = (tops: [x: number, y: number][], width: number) => {
  const high = (y: number) => 260 - y
  let d = `M0 260V${high(60)}`
  tops.forEach(([x, y], i) => {
    const [nx, ny] = tops[i + 1] ?? [width * 2 - x, 60]
    d += `L${x} ${high(y)}L${i === tops.length - 1 ? width : (x + nx) / 2} ${high(i === tops.length - 1 ? 60 : Math.min(y, ny) - 56)}`
  })
  const snow = tops.filter(([, y]) => y > 170).map(([x, y]) => `<path d="M0 0-30 34-18 42-8 32 2 44 14 33 24 41 30 34Z" transform="translate(${x} ${high(y) + 12}) scale(.42 .8)" fill="${CREAM}"/>`).join('')
  return `<path d="${d}V260Z" fill="${PALE}"/>${snow}`
}
const domes = (width: number, low: number, high: number, bows: number, fill: string) => {
  const step = width / bows
  return `<path d="M0 260V${260 - low}${Array.from({ length: bows }, (_, i) => `q${step / 2} ${-2 * (high - low) * (i % 2 ? 0.6 : 1)} ${step} 0`).join('')}V260Z" fill="${fill}"/>`
}

/** The horizon, repeated for as long as the region is. */
export const FAR: Record<Land, { image: string; width: number }> = {
  peaks: { width: 900, image: picture(900, 260, peaks([[70, 150], [190, 235], [320, 160], [440, 250], [560, 200], [690, 240], [820, 140]], 900)) },
  hills: { width: 900, image: picture(900, 260, domes(900, 70, 160, 3, PALE) + domes(900, 60, 110, 4, '#efd291')) },
  vineyards: { width: 900, image: picture(900, 260, peaks([[120, 130], [300, 172], [450, 120], [640, 150], [800, 110]], 900)) },
}
export const HILLS = { width: 440, image: picture(440, 260, domes(440, 74, 98, 2, SAND)) }

const cloth = (done: boolean) => {
  const [line, a, b] = done ? [WINE, INK, WINE] : ['#dccfa4', '#d8cba0', '#d8cba0']
  const width = done ? 0.72 : 0.52
  return picture(76, 40, `<path d="M0 0H76V40H0Z" fill="${CREAM}"/><path d="M0 0H76V4H0ZM0 36H76V40H0Z" fill="${line}"/><path d="${stitches('diamond', 2, 19, 20)}" stroke="${a}" stroke-width="${width}"/><path d="${stitches('star', 2, 57, 20)}" stroke="${b}" stroke-width="${width}"/>`)
}
/** The embroidered ribbon the stork walks on: stitched in colour behind it, bare ahead. */
export const RIBBON = { done: cloth(true), ahead: cloth(false) }
