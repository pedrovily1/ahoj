import { expect, it } from 'vitest'
import { sections } from '../content'
import { BORDER, legs, regionSpots } from './slovakia'

it('keeps the signs of the regions on the map and apart from each other', () => {
  const spots = regionSpots(sections)
  expect(spots).toHaveLength(sections.length)
  spots.forEach(([x, y], i) => {
    expect(x > 14 && x < 368 && y > 10 && y < 180).toBe(true)
    for (const [a, b] of spots.slice(0, i)) expect(Math.hypot(a - x, b - y)).toBeGreaterThan(29)
  })
})

/** Points along a leg, close together. */
function points(leg: string): number[][] {
  const n = leg.match(/-?[\d.]+/g)!.map(Number)
  const out: number[][] = []
  for (let i = 0; i + 7 < n.length; i += 6) {
    for (let k = 0; k <= 40; k++) {
      const [t, s] = [k / 40, 1 - k / 40]
      out.push([0, 1].map((a) => s ** 3 * n[i + a] + 3 * s * s * t * n[i + 2 + a] + 3 * s * t * t * n[i + 4 + a] + t ** 3 * n[i + 6 + a]))
    }
  }
  return out
}

it('leads the way clear of the other signs, inside the border, and across itself only once', () => {
  const spots = regionSpots(sections)
  const ways = legs(spots).slice(1).map(points)
  ways.forEach((way, i) => {
    expect(way[0]).toEqual([...spots[i]])
    expect(Math.hypot(way.at(-1)![0] - spots[i + 1][0], way.at(-1)![1] - spots[i + 1][1])).toBeLessThan(0.01)
    spots.forEach(([x, y], k) => {
      if (k !== i && k !== i + 1) expect(Math.min(...way.map((p) => Math.hypot(p[0] - x, p[1] - y))), `leg ${i + 1} to ${i + 2}, sign ${k + 1}`).toBeGreaterThan(20)
    })
  })
  const corners = BORDER.match(/[\d.]+ [\d.]+/g)!.map((c) => c.split(' ').map(Number))
  const inside = ([x, y]: number[]) => corners.reduce((is, [a, b], i) => {
    const [c, d] = corners.at(i - 1)!
    return b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a ? !is : is
  }, false)
  expect(ways.flat().filter((p) => !inside(p))).toEqual([])
  const side = (a: number[], b: number[], c: number[]) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
  let crossings = 0
  ways.forEach((a, i) => ways.slice(i + 2).forEach((b) => {
    for (let k = 1; k < a.length; k++) for (let m = 1; m < b.length; m++) {
      if (side(a[k - 1], a[k], b[m - 1]) * side(a[k - 1], a[k], b[m]) < 0 && side(b[m - 1], b[m], a[k - 1]) * side(b[m - 1], b[m], a[k]) < 0) crossings++
    }
  }))
  expect(crossings).toBe(1)
})
