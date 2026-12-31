import { beforeAll, describe, expect, it } from 'vitest'
import { slotIds, unitsBefore } from '../course'
import { loadUnit, meaningOf, sections } from './index'
import { grade } from '../engine/check'
import { isTiring } from '../engine/pace'
import { buildLesson, slovakIn } from '../engine/session'
import { buildTiles } from '../engine/tiles'
import { buildVocab, hints, isSlovak, mixedHints } from '../engine/vocab'
import { landmarks } from './landmarks'
import { syllabus } from './syllabus'
import type { UnitContent } from './unitContent'

export const MIN_POOL = 20
const files = import.meta.glob<{ default: UnitContent }>('./units/*.ts', { eager: true })
const content = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(8, -3), mod.default]))
const units = sections.flatMap((s) => s.units)
const specIds = new Set(syllabus.flatMap((s) => s.units.map((u) => u.id)))

beforeAll(() => loadUnit('s1u1')) // brings the dictionary

describe('syllabus', () => {
  it('has 12 regions and 88 units, all with their own names', () => {
    expect(sections).toHaveLength(12)
    expect(units).toHaveLength(88)
    expect(specIds.size).toBe(88)
    const titles = syllabus.flatMap((s) => [s.title, ...s.units.map((u) => u.title)])
    expect(new Set(titles).size).toBe(titles.length)
    for (const u of syllabus.flatMap((s) => s.units)) expect(u.levels[0][0], u.id).not.toBe(u.levels[1][0])
  })
  it('shows each region with a landmark from one of its units', () => {
    for (const s of syllabus) expect(s.units.map((u) => u.id), s.title).toContain(s.art)
  })
  it('only has content files named after syllabus units', () => {
    for (const id of Object.keys(content)) expect(specIds.has(id), `${id}.ts is not a syllabus unit`).toBe(true)
  })
})

describe('loading', () => {
  it('keeps exercises out of the path and loads them one unit at a time', async () => {
    expect(units.every((u) => u.nodes.every((n) => n.kind !== 'level' || n.pool.length === 0))).toBe(true)
    const unit = await loadUnit('s1u2')
    expect(unit).toMatchObject({ id: 's1u2', ready: true, description: content.s1u2.description, story: content.s1u2.story ?? [] })
    expect(unit.nodes.flatMap((n) => (n.kind === 'level' ? [n.pool] : []))).toEqual(content.s1u2.levels)
    await expect(loadUnit('s9u9')).rejects.toThrow()
  })
  it('finds the units before one, nearest first, across sections', () => {
    expect(unitsBefore(sections, 's2u2', 3).map((u) => u.id)).toEqual(['s2u7', 's2u1', 's1u14'])
    expect(unitsBefore(sections, 's1u1', 3)).toEqual([])
  })
})

describe('landmarks', () => {
  it('gives every unit its own landmark, with a drawing', () => {
    expect(new Set(Object.keys(landmarks))).toEqual(specIds)
    expect(new Set(Object.values(landmarks).map((l) => l.sk)).size).toBe(units.length)
    const drawn = Object.keys(import.meta.glob('/public/landmarks/*.svg')).map((path) => path.slice(18, -4))
    expect(new Set(drawn), 'run npm run art').toEqual(specIds)
    const folk = Object.keys(import.meta.glob('/public/landmarks/folk/*.svg')).map((path) => path.slice(23, -4))
    expect(new Set(folk), 'run npm run art').toEqual(specIds)
  })
  it('puts every place on the map of Slovakia, and leaves six symbols beside it', () => {
    const places = Object.entries(landmarks).flatMap(([id, l]) => (l.at ? [[id, ...l.at] as const] : []))
    expect(places).toHaveLength(82)
    for (const [id, lat, lon] of places) expect(lat > 47.7 && lat < 49.65 && lon > 16.8 && lon < 22.6, id).toBe(true)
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

  // Each kind of device leaves out other exercises.
  it.each([[true, false], [true, true], [false, false], [false, true]])('teaches every word of a level in lessons of at most eight (listening %s, speaking %s)', (canListen, canSpeak) => {
    levels.forEach((level, i) => {
      const pool = c.levels[i]
      const node = { ...level, pool }
      const lessons = slotIds(node).map((slotId) => buildLesson({ slotId, node, unit, earlier: [], canListen, canSpeak }).exercises)
      for (const l of lessons) {
        expect(l.length >= 6 && l.length <= 8, `${level.title}: change its number of lessons in syllabus.ts`).toBe(true)
        expect(l.some((e, n) => n && isTiring(e) && isTiring(l[n - 1])), level.title).toBe(false)
      }
      const written = lessons.flat().filter((e) => e.kind !== 'speak')
      expect(new Set(written).size).toBe(written.length)
      const vocab = buildVocab(pool)
      const taught = new Set(written.flatMap((e) => [...slovakIn(e, vocab)]))
      const wanted = pool.filter((e) => canListen || e.kind !== 'listen').flatMap((e) => [...slovakIn(e, vocab)])
      expect(wanted.filter((word) => !taught.has(word)), `${level.title}: words in no lesson`).toEqual([])
    })
  })

  it.runIf(c.story)('tells a story of 5 to 7 lines, each in Slovak and English', () => {
    expect(c.story!.length).toBeGreaterThanOrEqual(5)
    expect(c.story!.length).toBeLessThanOrEqual(7)
    for (const { sk, en } of c.story!) expect(sk.trim() && en.trim(), `${sk} / ${en}`).not.toBe('')
  })

  it('has a meaning in words.ts for every Slovak word', () => {
    const vocab = buildVocab(c.levels.flat())
    const sk = [
      landmarks[id].sk,
      ...c.guidebook.map((g) => g.sk),
      ...(c.story ?? []).map((line) => line.sk),
      ...(c.tips ?? []).flatMap((t) => t.examples?.map((x) => x.sk) ?? []),
      ...c.levels.flat().flatMap((e) => e.kind === 'match' ? e.pairs.map(([word]) => word)
        : e.kind === 'choice' ? (isSlovak(e.choices, vocab) && !/[-+(]/.test(e.choices.join()) ? e.choices : []) // not "-om", "v (in)"
        : e.kind === 'translate' && e.from === 'sk' ? [e.prompt] : e.kind === 'speak' ? [] : e.answers),
    ]
    expect(sk.flatMap((text) => hints(text)).filter((h) => !h.en && /\p{L}/u.test(h.text)).map((h) => h.text)).toEqual([])
  })

  it('shows questions and tips word for word, with their Slovak words tappable', () => {
    const prompts = c.levels.flat().flatMap((e) => e.kind === 'choice' ? [e.prompt] : [])
    for (const text of [...prompts, ...(c.tips ?? []).map((t) => t.text)]) {
      const parts = mixedHints(text)
      expect(parts.map((p, i) => (i > 0 && !p.plain && !parts[i - 1].plain ? ' ' : '') + p.text).join('')).toBe(text)
      const missed = parts.filter((p) => p.plain && /^\p{L}*[äčďĺľňôŕšťžáíóúý]\p{L}+$/u.test(p.text) && !meaningOf(p.text.toLowerCase())).map((p) => p.text) // surnames stay plain
      expect(missed, text).toEqual([])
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
