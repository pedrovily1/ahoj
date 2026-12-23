import { expect, it } from 'vitest'
import type { Exercise, PathNode, Unit } from '../types'
import { buildLesson, withoutKind } from './session'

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
const level: PathNode = { kind: 'level', id: 'a', title: 'Greetings', lessons: 6, pool: first }
const unit: Unit = {
  id: 'u', title: 'Basics', description: '', ready: true, guidebook: [], tips: [],
  nodes: [level, { ...level, id: 'b', pool: second }],
}
const mistakes = pool('m', 2)
const args = { slotId: 'a-1', unit, mistakes, earlier: pool('e', 4), random: () => 0 }

it('samples eight from the level, the same for the same random function', () => {
  const input = { ...args, node: level }
  const lesson = buildLesson(input)
  expect(lesson).toMatchObject({ id: 'a-1', title: 'Greetings' })
  expect(lesson.exercises).toHaveLength(8)
  for (const item of lesson.exercises) expect(first).toContain(item)
  expect(buildLesson(input)).toEqual(lesson)
  expect(buildLesson({ ...input, random: () => 0.99 })).not.toEqual(lesson)
})

it('goes from easy to hard, and asks for more Slovak later in the level', () => {
  const early = buildLesson({ ...args, node: level }).exercises
  const late = buildLesson({ ...args, node: level, slotId: 'a-6' }).exercises
  expect(kinds(early)).toEqual(['match', 'match', 'choice', 'choice', 'sk', 'sk', 'listen', 'en'])
  expect(kinds(late)).toEqual(['match', 'sk', 'sk', 'listen', 'listen', 'en', 'en', 'en'])
})

it('returns only distinct exercises even when the pool is too small', () => {
  const few = second.slice(0, 6)
  const { exercises } = buildLesson({ ...args, node: { ...level, pool: [...few, ...structuredClone(few)] } })
  expect(exercises).toHaveLength(6)
  expect(exercises).toEqual(expect.arrayContaining(few))
})

it('brings back the five newest mistakes in practice and skips duplicate top-ups', () => {
  const node = { kind: 'practice', id: 'p', lessons: 1 } as const
  const { exercises } = buildLesson({ ...args, node, earlier: structuredClone(mistakes.slice(0, 5)) })
  expect(exercises).toHaveLength(8)
  expect(exercises).toEqual(expect.arrayContaining(mistakes.slice(0, 5)))
  expect(exercises).not.toContainEqual(mistakes[5])
})

it.each(['review', 'trophy'] as const)('uses only this unit for %s', (kind) => {
  const { exercises } = buildLesson({ ...args, node: { kind, id: 'r', lessons: 1 }, random: () => 0.5 })
  expect(exercises).toHaveLength(kind === 'review' ? 8 : 10)
  for (const item of exercises) expect([...first, ...second]).toContain(item)
})

it('leaves out listening without a Slovak voice, including in mistakes', () => {
  const node = { kind: 'practice', id: 'p', lessons: 1 } as const
  const { exercises } = buildLesson({ ...args, node, mistakes: [make.listen('x')], canListen: false })
  expect(exercises).toHaveLength(8)
  expect(count(exercises, 'listen')).toBe(0)
})

it('adds one speaking exercise, from a sentence the lesson does not use, only when speech works', () => {
  const said: Exercise = { kind: 'speak', sk: 'Ahoj', en: 'Hi' }
  const practice = { kind: 'practice', id: 'p', lessons: 1 } as const
  expect(count(buildLesson({ ...args, node: practice, mistakes: [said] }).exercises, 'speak')).toBe(0)
  for (const slotId of ['a-1', 'a-3', 'a-6']) {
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

it('leaves chests empty', () => {
  expect(buildLesson({ ...args, node: { kind: 'chest', id: 'c' } }).exercises).toEqual([])
})
