import { describe, expect, it } from 'vitest'
import { sections } from '../content'
import { dusk, LANDS, noon } from './journey-lands'

describe('lands of the journey', () => {
  it('goes on under the stork in the colour of the hills, without a line between them', () => {
    for (const { hills, earth } of Object.values(LANDS)) expect(decodeURIComponent(hills.image)).toContain(`fill="${earth}"`)
  })

  it('has a look of its own for every region', () => {
    expect(Object.keys(LANDS).sort()).toEqual(sections.map((s) => s.id).sort())
    expect(new Set(Object.values(LANDS).map((l) => l.far.image)).size).toBe(sections.length)
    expect(new Set(Object.values(LANDS).map((l) => l.hills.image)).size).toBe(sections.length)
    for (const { far, hills } of Object.values(LANDS)) expect(far.image + hills.image).not.toMatch(/NaN|undefined/)
  })

  it('turns to evening only at the end of a region', () => {
    expect([dusk(0), dusk(0.7), dusk(1)]).toEqual([0, 0, 1])
    expect([noon(-0.3), noon(0.4), noon(1)]).toEqual([0, 1, 0])
  })
})
