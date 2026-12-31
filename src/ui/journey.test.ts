import { describe, expect, it } from 'vitest'
import { sections } from '../content'
import { courseSlots } from '../course'
import { AHEAD, crossingKind, lasts, layOut, poseAt, route, stopAt } from './journey'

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
    expect([crossingKind('peaks', 0), crossingKind('vineyards', 1), crossingKind('hills', 0), crossingKind('hills', 1)])
      .toEqual(['mountain', 'river', 'river', 'mountain'])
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

  it('finds the stop in the middle of the view', () => {
    const { stops } = ways[0]
    expect(stops.map((s) => stopAt(stops, s.stand + AHEAD + 20))).toEqual(stops.map((_, i) => i))
    expect(stopAt(stops, -999)).toBe(0)
  })
})
