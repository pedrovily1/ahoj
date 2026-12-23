import { describe, expect, it } from 'vitest'
import { unitsBefore } from '../course'
import { loadUnit, sections } from './index'
import { grade } from '../engine/check'
import { buildTiles } from '../engine/tiles'
import { landmarks } from './landmarks'
import { syllabus } from './syllabus'
import type { UnitContent } from './unitContent'

export const MIN_POOL = 20
const files = import.meta.glob<{ default: UnitContent }>('./units/*.ts', { eager: true })
const content = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(8, -3), mod.default]))
const units = sections.flatMap((s) => s.units)
const specIds = new Set(syllabus.flatMap((s) => s.units.map((u) => u.id)))

describe('syllabus', () => {
  it('has 3 sections and 88 units', () => {
    expect(sections).toHaveLength(3)
    expect(units).toHaveLength(88)
  })
  it('only has content files named after syllabus units', () => {
    for (const id of Object.keys(content)) expect(specIds.has(id), `${id}.ts is not a syllabus unit`).toBe(true)
  })
})

describe('loading', () => {
  it('keeps exercises out of the path and loads them one unit at a time', async () => {
    expect(units.every((u) => u.nodes.every((n) => n.kind !== 'level' || n.pool.length === 0))).toBe(true)
    const unit = await loadUnit('s1u2')
    expect(unit).toMatchObject({ id: 's1u2', ready: true, description: content.s1u2.description })
    expect(unit.nodes.flatMap((n) => (n.kind === 'level' ? [n.pool] : []))).toEqual(content.s1u2.levels)
    await expect(loadUnit('s9u9')).rejects.toThrow()
  })
  it('finds the units before one, nearest first, across sections', () => {
    expect(unitsBefore(sections, 's2u2', 3).map((u) => u.id)).toEqual(['s2u1', 's1u16', 's1u15'])
    expect(unitsBefore(sections, 's1u1', 3)).toEqual([])
  })
})

describe('landmarks', () => {
  it('gives every unit its own landmark, with a drawing', () => {
    expect(new Set(Object.keys(landmarks))).toEqual(specIds)
    expect(new Set(Object.values(landmarks).map((l) => l.sk)).size).toBe(units.length)
    const drawn = Object.keys(import.meta.glob('/public/landmarks/*.svg')).map((path) => path.slice(18, -4))
    expect(new Set(drawn), 'run npm run art').toEqual(specIds)
  })
})

describe.each(units.filter((u) => u.ready).map((u) => [u.id, u] as const))('unit %s', (id, unit) => {
  const c = content[id]
  const levels = unit.nodes.filter((n) => n.kind === 'level')

  it('has one pool per level node and a 5–10 item guidebook', () => {
    expect(c.levels.length, 'levels[] length must equal the number of level nodes in the syllabus').toBe(levels.length)
    expect(c.description.trim()).not.toBe('')
    expect(c.guidebook.length).toBeGreaterThanOrEqual(5)
    expect(c.guidebook.length).toBeLessThanOrEqual(10)
  })

  it.each(c.levels.map((pool, i) => [i + 1, pool] as const))('level %i pool is big, varied and valid', (_, pool) => {
    expect(pool.length).toBeGreaterThanOrEqual(MIN_POOL)
    expect(new Set(pool.map((e) => e.kind)).size, 'use all four kinds').toBe(4)
    expect(new Set(pool.map((e) => JSON.stringify(e))).size, 'no duplicate exercises').toBe(pool.length)
    for (const e of pool) {
      const where = JSON.stringify(e).slice(0, 80)
      if (e.kind === 'choice') {
        expect(Number.isInteger(e.answer) && e.answer >= 0 && e.answer < e.choices.length, where).toBe(true)
        expect(new Set(e.choices).size, where).toBe(e.choices.length)
      } else if (e.kind === 'match') {
        expect(e.pairs.length, where).toBeGreaterThanOrEqual(3)
      } else if (e.kind === 'speak') {
        expect.unreachable('speak exercises are made by the engine: ' + where)
      } else {
        expect(e.answers.length, where).toBeGreaterThan(0)
        expect(e.answers.every((a) => a.trim() !== ''), where).toBe(true)
      }
    }
  })

  it('can be answered with word tiles', () => {
    for (const e of c.levels.flat()) {
      if (e.kind !== 'translate' && e.kind !== 'listen') continue
      const tiles = buildTiles(e, [], undefined, () => 0.999999) // no shuffling
      expect(grade(tiles.join(' '), e.answers).verdict, e.answers[0]).toBe('correct')
    }
  })
})
