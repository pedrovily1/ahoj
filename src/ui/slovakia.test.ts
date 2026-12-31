import { expect, it } from 'vitest'
import { sections } from '../content'
import { regionSpots } from './slovakia'

it('keeps the signs of the regions on the map and apart from each other', () => {
  const spots = regionSpots(sections)
  expect(spots).toHaveLength(sections.length)
  spots.forEach(([x, y], i) => {
    expect(x > 14 && x < 368 && y > 10 && y < 180).toBe(true)
    for (const [a, b] of spots.slice(0, i)) expect(Math.hypot(a - x, b - y)).toBeGreaterThan(29)
  })
})
