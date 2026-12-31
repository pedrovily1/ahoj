import { landmarks } from '../content/landmarks'
import type { Section } from '../types'

/** Where a place lies on the map, which is 382 by 194 units. At this latitude a degree east is 0.66 of a degree north. */
export const project = ([lat, lon]: readonly [number, number]) => [(lon - 16.8) * 66, (49.65 - lat) * 100] as const

/** Slovakia's border on that map. From Natural Earth (public domain), simplified. */
export const BORDER = 'M378.8 57.8L377.6 65.7L372.8 67.9L370.4 76.2L367.5 79.4L367.3 85.6L365 89.4L363.7 96.8L362.6 98.2L359.3 99.9L357.7 102.9L352.4 108L353 114.1L352 117.3L352 124.5L349.6 127.1L338.5 127.7L329.3 131.4L325.2 130.9L321.9 127.8L318.2 122L316.3 115.7L311.6 115L310.2 111.5L305.2 108.9L298.4 110.2L294.5 114.7L291.7 113.1L284.4 116.1L279.6 113.5L273.6 113.1L270 110.9L267 110.4L264 108.1L244.9 111.6L243 112.4L243 117.1L239 122.1L235.6 131.6L232.6 137L229.2 139.8L226.3 137.9L222.5 140.6L220.1 140.3L218.1 144.7L211 148.2L206.5 152L204.9 152.6L203.6 152L199.4 149.2L196.4 150L195.8 149.1L196.3 146.4L195.1 145L190.5 145.3L187.7 142.5L186.3 142.3L179.1 144.6L177 153.9L173.5 156.4L164.6 156.2L159.9 158.9L151.7 157.9L145 158.4L134.5 161L131.6 165.7L128.2 167.9L129 169.8L128.6 177.9L133.1 181.7L129.9 182.8L124.9 187.2L115.7 185.7L102.2 187.3L94.8 189.6L86.6 188.8L67.7 190L62.2 188.5L57.9 186.1L53.1 181.6L51 182L48 177.8L44.4 176.1L35.5 165.1L25.4 163L23 164.5L17.8 161.4L18.2 159.8L17.1 159L18.5 155.2L16.3 151.9L13.7 150.7L12 148.9L10.2 137.7L7.7 135.9L6.5 133.4L6.7 131.1L2.9 128.4L4.3 119.2L7 114L9.7 111L9.7 102.7L11.5 100L14.9 90.4L19.7 84.4L20.7 81.6L24.3 79L27.2 78.4L37.9 83L43.1 80.7L46.1 83.3L48.5 83.7L61.2 78.7L65.7 72.9L70 72.8L71.2 71.6L73.5 64L74.9 63.1L80.1 63.1L82.2 62.1L85.6 58L86.1 48L89.8 39.1L91.7 37.3L100.6 33.9L104.6 30.8L104.8 26L106.7 26.5L113.2 20.9L114.6 16.8L121.2 15.3L125.7 17.1L127.5 17L131.5 14L140.7 14.6L142.6 15.7L142.1 17.4L142.7 26.1L145.7 26.2L149.7 24.4L152.2 25.9L154.6 25.6L156.6 24.8L157.7 20.8L159 20.5L158.7 18.9L160.7 14.3L162.7 12.9L167.6 12.1L174.5 4.8L178.5 8.7L181.9 19.6L184.5 20.8L187.1 20.9L186.6 24.8L191.8 26.2L196 25.7L197.3 34.1L196.7 35.7L198.6 37.9L194.6 44.4L197.1 46.2L201.6 45.9L205 42.7L207.1 42.5L214.5 47.7L215.8 46.7L216.9 40.7L220.2 34.1L221.8 34.4L224.9 31.6L230 31.1L232.2 25.8L235.7 26.8L239.1 26.7L239 25L240.1 24.7L247.1 27.9L251.1 25L256.7 24.9L262.6 31.9L267.3 32.9L271.9 36L274.8 34.2L278.3 29.8L282 29.3L282.5 28.4L281.7 26.9L279.4 25L280.7 23.6L285.4 22.6L288.6 25.2L290 24.9L294.4 20.1L305.4 24L318.1 22.7L320.7 24.8L322.9 24.8L327.2 30.1L330 27.5L331.3 27.3L340.9 34.1L342.8 37.2L344 43.9L345.9 45.3L350.6 46.1L353.5 47.8L356.3 47.8L357.5 51L365.6 52.4L368.9 55.7L376.5 56.7Z'

export type Spot = readonly [x: number, y: number]

/** Bends in the way to a region (by its index), which keep the line clear of the other signs and of itself. */
const BENDS: Record<number, Spot[]> = {
  1: [[36, 110]],
  7: [[218, 122], [262, 97]],
  11: [[160, 138], [104, 145]],
}

/** The way from the first region to the last, as one leg to each region: a soft line in Bézier curves. */
export function legs(spots: Spot[]): string[] {
  const all = spots.flatMap((spot, i) => [...(BENDS[i] ?? []), spot])
  let at = 0
  return spots.map((spot, i) => {
    let d = `M${all[at]}`
    for (const end = all.indexOf(spot); at < end; at++) {
      const [a, b, c, e] = [all[Math.max(0, at - 1)], all[at], all[at + 1], all[Math.min(all.length - 1, at + 2)]]
      d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`
    }
    return i ? d : ''
  })
}

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length

/** Where the regions stand on the map: each in the middle of its places, but never so close that their signs touch. */
export function regionSpots(sections: Section[]): Spot[] {
  const spots: Spot[] = []
  for (const { units } of sections) {
    const places = units.flatMap((u) => { const { at } = landmarks[u.id]; return at ? [project(at)] : [] })
    let spot: Spot = [mean(places.map((p) => p[0])), mean(places.map((p) => p[1]))]
    for (const [x, y] of spots) {
      const away = Math.hypot(spot[0] - x, spot[1] - y)
      if (away < 33) spot = [x + ((spot[0] - x) * 33) / away, y + ((spot[1] - y) * 33) / away]
    }
    spots.push(spot)
  }
  return spots
}
