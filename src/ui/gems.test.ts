import { expect, it } from 'vitest'
import { countAt, gemsToDraw } from './gems'

it('draws a few gems for any amount', () => {
  expect([4, 10, 30, 183].map((n) => gemsToDraw(n))).toEqual([4, 4, 10, 12])
  expect([20, 40].map((n) => gemsToDraw(n, true))).toEqual([20, 24])
})

it('counts up without going back and ends on the exact number', () => {
  const steps = Array.from({ length: 21 }, (_, i) => countAt(35, 65, i / 20))
  expect(steps[0]).toBe(35)
  expect(steps.at(-1)).toBe(65)
  expect(steps).toEqual([...steps].sort((a, b) => a - b))
  expect(countAt(35, 65, 1.4)).toBe(65)
})
