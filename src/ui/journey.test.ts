import { describe, expect, it } from 'vitest'
import { sections } from '../content'
import { courseSlots } from '../course'
import { AHEAD, crossingKind, greeting, knotAt, lasts, layOut, poseAt, route, stopAt } from './journey'
import { restAt } from './journey-motion'

const ways = sections.map(layOut)

describe('journey', () => {
  it('has a stop for every lesson, chest and trophy, in order', () => {
    expect(ways.flatMap((w) => w.stops.map((s) => s.slot))).toEqual(courseSlots(sections))
    for (const { stops, stretches } of ways) {
      stops.slice(1).forEach((s, i) => expect(s.x - stops[i].x).toBeGreaterThanOrEqual(180))
      for (const { stops: own, start, end } of stretches) {
        expect(own[0].stand).toBeGreaterThan(start - 30)
        expect(own.at(-1)!.x).toBeLessThan(end)
      }
    }
  })

  it('crosses a river or a mountain once in every unit, between two stops', () => {
    for (const { stops, stretches } of ways) {
      for (const { crossing } of stretches) {
        expect(crossing).toBeDefined()
        expect(stops.some((s) => s.x > crossing!.x - 60 && s.stand < crossing!.end)).toBe(false)
      }
    }
    expect([crossingKind('peaks', 0), crossingKind('peaks', 2), crossingKind('vineyards', 1), crossingKind('hills', 0), crossingKind('hills', 1)])
      .toEqual(['mountain', 'river', 'river', 'river', 'mountain'])
  })

  it('takes the stork from stop to stop without a gap', () => {
    for (const way of ways) {
      way.stops.slice(1).forEach((to, i) => {
        const legs = route(way, way.stops[i].stand, to.stand)
        expect(legs[0].from).toEqual({ x: way.stops[i].stand, y: 0 })
        expect(legs.at(-1)!.to).toEqual({ x: to.stand, y: 0 })
        legs.slice(1).forEach((leg, j) => expect(leg.from).toEqual(legs[j].to))
        expect(lasts(legs)).toBeLessThan(8)
      })
    }
  })

  it('jumps in an arc and then stands still', () => {
    const [way] = ways
    const { crossing } = way.stretches[0]
    const legs = route(way, crossing!.x - 100, crossing!.end + 100)
    expect(legs.filter((l) => l.kind === 'hop')).toHaveLength(crossing!.steps.length + 1)
    expect(poseAt(legs, legs[0].time + 0.26)).toMatchObject({ kind: 'hop' })
    expect(poseAt(legs, legs[0].time + 0.26).y).toBeGreaterThan(40)
    expect(poseAt(legs, 99)).toMatchObject({ kind: 'stand', x: crossing!.end + 100, y: 0 })
    expect(route(way, 500, 400)).toEqual([])
  })

  it('sails down from a mountain, clear of its ledges, and ends on the ground', () => {
    const way = ways.find((w) => w.stretches[0].crossing!.kind === 'mountain')!
    const { x, end, steps } = way.stretches[0].crossing!
    const legs = route(way, x - 100, end + 125)
    const glide = legs.findIndex((l) => l.kind === 'glide')
    const before = lasts(legs.slice(0, glide))
    for (let t = 0; t < legs[glide].time; t += 0.02) {
      const at = poseAt(legs, before + t)
      for (const ledge of steps) if (Math.abs(ledge.x - at.x) < 36) expect(at.y).toBeGreaterThanOrEqual(ledge.y)
    }
    expect(legs[glide].to.y).toBe(0)
    expect(poseAt(legs, 99)).toMatchObject({ x: end + 125, y: 0 })
  })

  it('greets on the spot', () => {
    const legs = greeting(300)
    for (let t = 0; t < 1; t += 0.05) expect(poseAt(legs, t).x).toBe(300)
    expect(poseAt(legs, 0.36).y).toBeGreaterThan(40)
    expect(poseAt(legs, 9)).toMatchObject({ kind: 'stand', y: 0 })
  })

  it('ends a swipe on a flag nearby, and leaves the land between alone', () => {
    expect(restAt([100, 300, 1200], 210, 130)).toBe(300)
    expect(restAt([100, 300, 1200], 700, 130)).toBe(700)
  })

  it('puts a gate before the first flag of every unit, clear of the flags and of the waiting stork', () => {
    for (const way of ways) {
      way.stretches.forEach(({ gate, stops, index }) => {
        expect(gate + 88).toBeLessThan(stops[0].stand - 40)
        if (index > 0) expect(gate - 118).toBeGreaterThan(way.stretches[index - 1].stops.at(-1)!.x + 200)
        expect(knotAt(way, stops[0].x + 300)).toBe(index)
      })
    }
  })

  it('finds the stop in the middle of the view', () => {
    const { stops } = ways[0]
    expect(stops.map((s) => stopAt(stops, s.stand + AHEAD + 20))).toEqual(stops.map((_, i) => i))
    expect(stopAt(stops, -999)).toBe(0)
  })
})
