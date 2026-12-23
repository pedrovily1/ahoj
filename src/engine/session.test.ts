import { expect, it } from 'vitest'
import type { Exercise, PathNode, Unit } from '../types'
import { buildLesson } from './session'

function pool(prefix: string, count: number): Exercise[] {
  return Array.from({ length: count }, (_, i) => ({
    kind: 'listen', sk: prefix + i, answers: [prefix + i],
  }))
}

const first = pool('a', 14)
const second = pool('b', 8)
const level: PathNode = { kind: 'level', id: 'a', title: 'Greetings', lessons: 1, pool: first }
const unit: Unit = {
  id: 'u', title: 'Basics', description: '', ready: true, guidebook: [], tips: [],
  nodes: [level, { ...level, id: 'b', pool: second }],
}
const mistakes = pool('m', 10)
const args = { slotId: 'a-1', unit, mistakes, earlier: pool('e', 20), random: () => 0 }

it('samples twelve from the level deterministically with the supplied random function', () => {
  const input = { ...args, node: level }
  const lesson = buildLesson(input)
  expect(lesson).toEqual({ id: 'a-1', title: 'Greetings', exercises: first.slice(1, 13) })
  expect(buildLesson(input)).toEqual(lesson)
  expect(buildLesson({ ...input, random: () => 0.99 })).not.toEqual(lesson)
})

it('returns only distinct exercises even when the pool is too small', () => {
  const node = { ...level, pool: [...second, ...structuredClone(second)] }
  const { exercises } = buildLesson({ ...args, node })
  expect(exercises).toHaveLength(second.length)
  expect(exercises).toEqual(expect.arrayContaining(second))
})

it('puts the eight newest mistakes first and skips duplicate top-ups', () => {
  const node = { kind: 'practice', id: 'p', lessons: 1 } as const
  const { exercises } = buildLesson({ ...args, node, earlier: structuredClone(mistakes.slice(0, 8)) })
  expect(exercises).toHaveLength(12)
  expect(exercises.slice(0, 8)).toEqual(expect.arrayContaining(mistakes.slice(0, 8)))
  for (const item of exercises.slice(8)) expect([...first, ...second]).toContainEqual(item)
})

it.each(['review', 'trophy'] as const)('uses only this unit for %s', kind => {
  const node = { kind, id: 'r', lessons: 1 }
  const { exercises } = buildLesson({ ...args, node, random: () => 0.5 })
  expect(exercises).toHaveLength(kind === 'review' ? 12 : 15)
  for (const item of exercises) expect([...first, ...second]).toContain(item)
  expect(exercises.some(item => second.includes(item))).toBe(true)
})

it('leaves chests empty', () => {
  expect(buildLesson({ ...args, node: { kind: 'chest', id: 'c' } }).exercises).toEqual([])
})
