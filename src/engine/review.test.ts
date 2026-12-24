import { describe, expect, it } from 'vitest'
import { loadUnit, sections } from '../content'
import { begunPool, slotIds } from '../course'
import type { Exercise, Progress } from '../types'
import { nextReview } from '../ui/helpers'
import { normalize } from './check'
import { practised, wordsOf } from './review'
import { buildLesson, buildReview } from './session'
import { buildVocab } from './vocab'

const units = await Promise.all(sections.flatMap((s) => s.units).map((u) => loadUnit(u.id)))
const learned = (words: string[], step = 0): Progress['words'] => Object.fromEntries(words.map((key) => [key, { step, due: '2026-01-01' }]))

describe('practised words', () => {
  const plans = { ...learned(['pes'], 3), ...learned(['dobrý deň'], 1) }
  const round: Exercise = { kind: 'match', pairs: [['Mama', 'mum'], ['pes', 'dog']] }
  const context = { plans, taught: new Set(['mama']), vocab: buildVocab([round]) }
  const read: Exercise = { kind: 'translate', from: 'sk', prompt: 'Dobrý deň, mama a pes!', answers: ['x'] }

  it.each<[string, Exercise, boolean, string[], Record<string, boolean>]>([
    ['every pair of a round', round, true, ['pes'], { mama: true, pes: false }],
    ['every known word of a right sentence', read, true, [], { 'dobrý deň': true, mama: true, pes: true }],
    ['only the least known word of a wrong one', read, false, [], { mama: false }],
    ['writing', { kind: 'translate', from: 'en', prompt: 'dog', answers: ['Pes.'] }, true, [], { pes: true }],
    ['listening', { kind: 'listen', sk: 'Pes', answers: ['Pes'] }, false, [], { pes: false }],
    ['a Slovak choice', { kind: 'choice', prompt: 'dog', choices: ['mama', 'pes'], answer: 1 }, true, [], { pes: true }],
    ['no English choice', { kind: 'choice', prompt: 'pes', choices: ['the dog', 'the mum'], answer: 0 }, true, [], {}],
  ])('count %s', (_, exercise, right, missed, expected) => {
    expect(practised(exercise, right, missed, context)).toEqual(expected)
  })
})

describe.each([['early', 1], ['middle', 30], ['late', 88]])('a review for an %s learner', (_, count) => {
  const begun = units.slice(0, count)
  const pool = begunPool(begun, begun.flatMap((u) => u.nodes.flatMap(slotIds)))
  const words = wordsOf(pool)

  it.each([1, 5, 40])('with %i words due covers the first twelve, in units already begun', (n) => {
    const due = words.map((w) => w.key).reverse().slice(0, n)
    for (let i = 0; i < 5; i++) {
      const { exercises } = buildReview({ due, plans: learned(words.map((w) => w.key)), pool, canListen: false })
      const rounds = exercises.flatMap((e) => (e.kind === 'match' ? [e.pairs] : []))
      const inRounds = rounds.flat().map(([sk]) => normalize(sk))
      expect(inRounds).toEqual(expect.arrayContaining(due.slice(0, 12)))
      expect(new Set(inRounds).size).toBe(inRounds.length)
      for (const pairs of rounds) {
        expect(pairs.length).toBeGreaterThanOrEqual(3)
        expect(new Set(pairs.map(([, en]) => normalize(en))).size).toBe(pairs.length)
      }
      const rest = exercises.filter((e) => e.kind !== 'match')
      expect(rest.length).toBeLessThanOrEqual(5)
      for (const e of rest) expect(pool).toContain(e)
      expect(exercises.some((e) => e.kind === 'listen' || e.kind === 'speak')).toBe(false)
      if (n === 40) expect(exercises.length).toBeGreaterThanOrEqual(6)
      expect(exercises.length).toBeLessThanOrEqual(10)
    }
  })
})

it('puts due words from nearby units into a unit review, then its least known ones', () => {
  const [before, unit] = units.slice(4, 6)
  const mine = wordsOf(begunPool([unit], unit.nodes.flatMap(slotIds))).map((w) => w.key)
  const due = wordsOf(begunPool([before], before.nodes.flatMap(slotIds))).map((w) => w.key).filter((k) => !mine.includes(k)).slice(0, 8)
  const { exercises } = buildLesson({
    slotId: 'x-review-1', node: unit.nodes[3], unit, earlier: begunPool([before], before.nodes.flatMap(slotIds)),
    due, plans: { ...learned(due), ...learned(mine.slice(0, 5), 4) },
  })
  const tested = exercises.flatMap((e) => (e.kind === 'match' ? e.pairs.map(([sk]) => normalize(sk)) : []))
  expect(tested).toEqual(expect.arrayContaining([...due.slice(0, 6), ...mine.slice(5, 11)]))
  expect(exercises.length).toBeGreaterThanOrEqual(8)
})

it('says when the next words come', () => {
  expect(nextReview(['2026-01-12', '2026-01-11'], '2026-01-10')).toBe('1 word tomorrow')
  expect(nextReview(['2026-01-13', '2026-01-13'], '2026-01-10')).toBe('2 words in 3 days')
})
