// Turns a path node into a playable Lesson by sampling exercise pools.
import { unitPool } from '../course'
import type { Exercise, Lesson, PathNode, Unit } from '../types'

export const LESSON_SIZE = 12
export const TROPHY_SIZE = 15

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Up to n items, no repeats, preferring `first`, then filling from `rest`. */
function pick(n: number, first: Exercise[], rest: Exercise[], random: () => number): Exercise[] {
  const seen = new Set<string>()
  const out: Exercise[] = []
  for (const e of [...shuffle(first, random), ...shuffle(rest, random)]) {
    const k = JSON.stringify(e)
    if (out.length >= n) break
    if (!seen.has(k)) seen.add(k), out.push(e)
  }
  return out
}

export function buildLesson(args: {
  slotId: string
  node: PathNode
  unit: Unit
  mistakes: Exercise[] // learner's recent mistakes, newest first
  earlier: Exercise[] // pools of all levels before this node
  random?: () => number
}): Lesson {
  const { slotId, node, unit, mistakes, earlier, random = Math.random } = args
  const pool = unitPool(unit)
  const make = (title: string, exercises: Exercise[]): Lesson => ({ id: slotId, title, exercises })
  switch (node.kind) {
    case 'level': return make(node.title, pick(LESSON_SIZE, node.pool, [], random))
    case 'practice': return make('Personal practice', pick(LESSON_SIZE, mistakes.slice(0, 8), [...pool, ...earlier], random))
    case 'review': return make('Unit review', pick(LESSON_SIZE, pool, [], random))
    case 'trophy': return make('Unit trophy', pick(TROPHY_SIZE, pool, [], random))
    case 'chest': return make('Chest', [])
  }
}
