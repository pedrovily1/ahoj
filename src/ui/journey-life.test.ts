import { beforeAll, describe, expect, it } from 'vitest'
import { loadUnit, sections } from '../content'
import { hints } from '../engine/vocab'
import { DEPTH } from './horizon'
import { layOut } from './journey'
import { beings, TRAIN } from './journey-life'

const units = sections.flatMap((s) => layOut(s).stretches.map((stretch) => ({ stretch, all: beings(stretch, s.land) })))

beforeAll(() => loadUnit('s1u1')) // brings the dictionary

describe('life along the journey', () => {
  it('gives every unit a villager, a landmark, an animal and a shy one, each with its own key', () => {
    for (const { all } of units) expect(all).toHaveLength(4)
    const keys = units.flatMap(({ all }) => all.map((b) => b.key))
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('has a meaning for every Slovak word they say', () => {
    const said = [TRAIN.sk, ...units.flatMap(({ all }) => all.map((b) => b.sk))]
    expect(said.flatMap((sk) => hints(sk)).filter((h) => !h.en).map((h) => h.text)).toEqual([])
  })

  it('keeps those on the path clear of the flags, and the villager between two of them', () => {
    for (const { stretch: { stops }, all } of units) {
      for (const { x, width } of all.filter((b) => !b.behind)) {
        for (const stop of stops) expect(Math.abs(stop.x - x)).toBeGreaterThan(width / 2 + 42)
      }
      const x = all[0].x / DEPTH.town
      expect(x).toBeGreaterThan(stops[0].x + 42)
      expect(x).toBeLessThan(stops[1].x)
    }
  })
})
