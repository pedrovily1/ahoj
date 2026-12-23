import { describe, expect, it } from 'vitest'
import type { Unit } from '../types'
import { computeUnitPath, formatLessonAriaLabel, getWindingOffset } from './path'

const sampleUnits: Unit[] = [
  {
    id: 'u1',
    title: 'Základy',
    description: 'Greetings and essentials',
    lessons: [
      { id: 'u1-l1', title: 'Pozdravy', exercises: [] },
      { id: 'u1-l2', title: 'Čísla', exercises: [] },
    ],
  },
  {
    id: 'u2',
    title: 'Každý deň',
    description: 'Everyday phrases',
    lessons: [
      { id: 'u2-l1', title: 'Rodina', exercises: [] },
      { id: 'u2-l2', title: 'Jedlo', exercises: [] },
    ],
  },
]

describe('computeUnitPath', () => {
  it('marks only the first lesson as current when nothing is completed', () => {
    const path = computeUnitPath(sampleUnits, [])
    expect(path[0].nodes.map((n) => [n.lesson.id, n.globalNumber, n.state])).toEqual([
      ['u1-l1', 1, 'current'],
      ['u1-l2', 2, 'locked'],
    ])
    expect(path[1].nodes.map((n) => [n.lesson.id, n.globalNumber, n.state])).toEqual([
      ['u2-l1', 3, 'locked'],
      ['u2-l2', 4, 'locked'],
    ])
  })

  it('unlocks the next lesson across unit boundaries', () => {
    const path = computeUnitPath(sampleUnits, ['u1-l1', 'u1-l2'])
    expect(path[0].nodes.map((n) => n.state)).toEqual(['completed', 'completed'])
    expect(path[1].nodes.map((n) => n.state)).toEqual(['current', 'locked'])
  })

  it('marks all lessons completed when every lesson id is in completed', () => {
    const path = computeUnitPath(sampleUnits, ['u1-l1', 'u1-l2', 'u2-l1', 'u2-l2'])
    const states = path.flatMap((u) => u.nodes.map((n) => n.state))
    expect(states).toEqual(['completed', 'completed', 'completed', 'completed'])
  })

  it('returns empty array for empty units', () => {
    expect(computeUnitPath([], [])).toEqual([])
  })
})

describe('getWindingOffset', () => {
  it('cycles center -> right -> center -> left', () => {
    expect([0, 1, 2, 3, 4].map(getWindingOffset)).toEqual([
      'center',
      'right',
      'center',
      'left',
      'center',
    ])
  })
})

describe('formatLessonAriaLabel', () => {
  it('formats lesson number, title with diacritics, and state', () => {
    expect(formatLessonAriaLabel(2, 'Čísla', 'locked')).toBe('Lesson 2: Čísla, locked')
    expect(formatLessonAriaLabel(1, 'Pozdravy', 'completed')).toBe('Lesson 1: Pozdravy, completed')
    expect(formatLessonAriaLabel(3, 'Rodina', 'current')).toBe('Lesson 3: Rodina, current')
  })
})
