import { describe, expect, it } from 'vitest'
import type { Section } from '../types'
import { computeSectionPath, formatNodeAriaLabel, getWindingOffset, nextSlot } from './path'

const sections: Section[] = [
  {
    id: 's1', title: 'Section 1', description: '',
    units: [
      { id: 's1u1', title: 'A', description: '', guidebook: [], ready: true, nodes: [
        { kind: 'level', id: 's1u1-n1', title: 'Start', lessons: 2, pool: [] },
        { kind: 'chest', id: 's1u1-n2' },
      ] },
      { id: 's1u2', title: 'B', description: '', guidebook: [], ready: false, nodes: [
        { kind: 'level', id: 's1u2-n1', title: 'Next', lessons: 1, pool: [] },
      ] },
    ],
  },
]

describe('path', () => {
  it('finds the next slot in course order', () => {
    expect(nextSlot(sections, [])).toBe('s1u1-n1-1')
    expect(nextSlot(sections, ['s1u1-n1-1'])).toBe('s1u1-n1-2')
    expect(nextSlot(sections, ['s1u1-n1-1', 's1u1-n1-2', 's1u1-n2-1'])).toBe('s1u2-n1-1')
  })

  it('marks node states and progress', () => {
    const [u1, u2] = computeSectionPath(sections, sections[0], ['s1u1-n1-1'])
    expect(u1.nodes.map((n) => [n.state, n.done, n.total])).toEqual([['current', 1, 2], ['locked', 0, 1]])
    expect(u2.nodes[0].state).toBe('locked')
  })

  it('keeps units that are not ready locked even when next', () => {
    const all = ['s1u1-n1-1', 's1u1-n1-2', 's1u1-n2-1']
    const [u1, u2] = computeSectionPath(sections, sections[0], all)
    expect(u1.nodes.every((n) => n.state === 'completed')).toBe(true)
    expect(u2.nodes[0].state).toBe('locked')
  })

  it('labels nodes for screen readers', () => {
    const [u1] = computeSectionPath(sections, sections[0], ['s1u1-n1-1'])
    expect(formatNodeAriaLabel(u1.nodes[0])).toBe('Start, current, 1 of 2 lessons done')
    expect(getWindingOffset(1)).toBe('right')
  })
})
