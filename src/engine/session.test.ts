import { expect, it } from 'vitest'
import type { Exercise, PathNode, Unit } from '../types'
import { isTiring } from './pace'
import { buildLesson, trim, withoutKind } from './session'
import { buildVocab } from './vocab'

const make = {
  match: (id: string): Exercise => ({ kind: 'match', pairs: [[id, id + ' en']] }),
  choice: (id: string): Exercise => ({ kind: 'choice', prompt: id, choices: ['a', 'b'], answer: 0 }),
  read: (id: string): Exercise => ({ kind: 'translate', from: 'sk', prompt: `veta ${id}`, answers: [`sentence ${id}`] }),
  listen: (id: string): Exercise => ({ kind: 'listen', sk: id, answers: [id] }),
  write: (id: string): Exercise => ({ kind: 'translate', from: 'en', prompt: id, answers: [id] }),
}
const pool = (prefix: string, each: number) =>
  Object.entries(make).flatMap(([kind, f]) => Array.from({ length: each }, (_, i) => f(`${prefix}${kind}${i}`)))
const kinds = (list: Exercise[]) => list.map((e) => (e.kind === 'translate' ? e.from : e.kind))
const count = (list: Exercise[], kind: string) => kinds(list).filter((k) => k === kind).length

const first = pool('a', 5)
const second = pool('b', 5)
const level: PathNode = { kind: 'level', id: 'a', title: 'Greetings', lessons: 3, pool: first }
const review: PathNode = { kind: 'review', id: 'r', lessons: 1 }
const unit: Unit = {
  id: 'u', title: 'Basics', description: '', ready: true, guidebook: [], tips: [], story: [],
  nodes: [level, { ...level, id: 'b', pool: second }],
}
const args = { slotId: 'a-1', unit, earlier: pool('e', 4), random: () => 0 }

it.each([true, false])('shares out a level, with or without listening (%s)', (canListen) => {
  const lessons = ['a-1', 'a-2', 'a-3'].map((slotId) => buildLesson({ ...args, node: level, slotId, canListen, random: Math.random }))
  expect(lessons[0]).toMatchObject({ id: 'a-1', title: 'Greetings' })
  expect(lessons.map((l) => l.exercises.length)).toEqual(canListen ? [8, 8, 8] : [7, 7, 6])
  const all = lessons.flatMap((l) => l.exercises)
  for (const e of all) expect(first.filter((x) => canListen || x.kind !== 'listen')).toContain(e)
  expect(new Set(all).size).toBe(all.length)
})

it('asks for more Slovak later in the level', () => {
  const early = buildLesson({ ...args, node: level }).exercises
  const late = buildLesson({ ...args, node: level, slotId: 'a-3' }).exercises
  expect([count(early, 'match'), count(early, 'en')]).toEqual([2, 1])
  expect(count(late, 'match')).toBeLessThan(2)
  expect(count(late, 'en')).toBe(2)
})

it('draws eight at random from the whole level when it is played again', () => {
  const again = (random: () => number) => buildLesson({ ...args, node: level, again: true, random }).exercises
  expect(again(() => 0)).toHaveLength(8)
  expect(again(() => 0)).toEqual(again(() => 0))
  expect(new Set(again(() => 0))).not.toEqual(new Set(again(() => 0.99)))
})

it('varies how lessons open, and never puts one kind or two tiring questions back to back', () => {
  const openers = new Set<string>()
  for (let i = 0; i < 300; i++) {
    for (const node of [level, { kind: 'trophy', id: 't' } as PathNode]) {
      const slotId = node.kind === 'level' ? `a-${(i % 3) + 1}` : 't-1'
      const { exercises } = buildLesson({ ...args, node, slotId, canSpeak: i % 2 === 0, random: Math.random })
      const order = kinds(exercises)
      if (slotId === 'a-1') openers.add(order[0])
      expect(['match', 'choice', 'sk']).toContain(order[0])
      expect(order.filter((k, n) => k === order[n - 1]), order.join(' ')).toEqual([])
      expect(exercises.filter((e, n) => n && isTiring(e) && isTiring(exercises[n - 1])), order.join(' ')).toEqual([])
      if (isTiring(exercises.at(-1)!)) expect(exercises.filter(isTiring).length, order.join(' ')).toBeGreaterThanOrEqual(exercises.length / 2)
    }
  }
  expect([...openers].sort()).toEqual(['choice', 'match', 'sk'])
})

it('returns only distinct exercises even when the pool is too small', () => {
  const few = second.slice(0, 6)
  const { exercises } = buildLesson({ ...args, node: { ...level, pool: [...few, ...structuredClone(few)] }, again: true })
  expect(exercises).toHaveLength(6)
  expect(exercises).toEqual(expect.arrayContaining(few))
})

it('takes a trophy from this unit only', () => {
  const { exercises } = buildLesson({ ...args, node: { kind: 'trophy', id: 'r' }, random: () => 0.5 })
  expect(exercises).toHaveLength(8)
  for (const item of exercises) expect([...first, ...second]).toContain(item)
})

it('leaves out listening without a Slovak voice', () => {
  const { exercises } = buildLesson({ ...args, node: review, canListen: false })
  expect(exercises).toHaveLength(8)
  expect(count(exercises, 'listen')).toBe(0)
})

it('adds one speaking exercise, from a sentence the lesson does not use, only when speech works', () => {
  expect(count(buildLesson({ ...args, node: review }).exercises, 'speak')).toBe(0)
  for (const slotId of ['a-1', 'a-2', 'a-3']) {
    const { exercises } = buildLesson({ ...args, node: level, slotId, canSpeak: true })
    expect(exercises).toHaveLength(8)
    expect(count(exercises, 'speak')).toBe(1)
    const spoken = exercises.find((e) => e.kind === 'speak')
    expect(exercises.some((e) => e.kind === 'translate' && e.prompt === spoken?.sk)).toBe(false)
  }
})

it('swaps the remaining listening for spare exercises, then drops what is left', () => {
  const [a, b, c] = [make.listen('a'), make.listen('b'), make.listen('c')]
  const [r, s] = [make.read('r'), make.read('s')]
  expect(withoutKind([a, r, b, c], 1, 'listen', [r, s])).toEqual([a, r, s])
  const { exercises, spare } = buildLesson({ ...args, node: level })
  expect(spare).toHaveLength(4)
  for (const e of spare) expect(exercises).not.toContain(e)
})

it('leaves out what is most redundant, and nothing with a word of its own', () => {
  const read = (sk: string): Exercise => ({ kind: 'translate', from: 'sk', prompt: sk, answers: ['x'] })
  const pairs: Exercise = { kind: 'match', pairs: [['mama', 'mum'], ['otec', 'dad']] }
  const [a, b, c, d] = ['Mama číta.', 'Otec číta.', 'Mama a otec', 'Mama číta a otec číta.'].map(read)
  const all = [pairs, a, b, c, d]
  const vocab = buildVocab(all)
  expect(trim(all, 5, vocab)).toEqual(all)
  const three = trim(all, 3, vocab)
  expect(three).toHaveLength(3)
  expect(three).toContain(pairs) // its words are in sentences too, but only pairs reach the review
  expect(trim([pairs, a, read('Dom')], 1, vocab)).toHaveLength(3) // each has a word of its own, so all stay
})

it('keeps what was left out as spares', () => {
  const node = { ...level, lessons: 1, pool: Array.from({ length: 12 }, (_, i): Exercise => ({ ...make.read('x'), prompt: 'Dom, mesto, les', answers: [`${i}`] }) as Exercise) }
  const { exercises, spare } = buildLesson({ ...args, node })
  expect(exercises).toHaveLength(8)
  expect(new Set([...exercises, ...spare])).toEqual(new Set(node.pool))
})

it('leaves chests empty', () => {
  expect(buildLesson({ ...args, node: { kind: 'chest', id: 'c' } }).exercises).toEqual([])
})
