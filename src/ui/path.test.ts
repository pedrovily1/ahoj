import { describe, expect, it } from 'vitest'
import type { Section } from '../types'
import {
  computeSectionPath,
  computeSectionSummaries,
  formatNodeAriaLabel,
  getNodePopoverContent,
  getWindingOffset,
  initialSectionIndex,
  nextSlot,
  progressRingDashOffset,
} from './path'

const sections: Section[] = [
  {
    id: 's1',
    title: 'Section 1',
    description: 'Essentials',
    land: 'hills',
    art: 's1u1',
    units: [
      {
        id: 's1u1',
        title: 'A',
        description: '',
        guidebook: [], tips: [], story: [],
        ready: true,
        nodes: [
          { kind: 'level', id: 's1u1-n1', title: 'Start', lessons: 2, pool: [] },
          { kind: 'chest', id: 's1u1-n2' },
        ],
      },
      {
        id: 's1u2',
        title: 'B',
        description: '',
        guidebook: [], tips: [], story: [],
        ready: false,
        nodes: [{ kind: 'level', id: 's1u2-n1', title: 'Next', lessons: 1, pool: [] }],
      },
    ],
  },
  {
    id: 's2',
    title: 'Section 2',
    description: 'Basics',
    land: 'peaks',
    art: 's2u1',
    units: [
      {
        id: 's2u1',
        title: 'C',
        description: '',
        guidebook: [], tips: [], story: [],
        ready: true,
        nodes: [{ kind: 'level', id: 's2u1-n1', title: 'More', lessons: 1, pool: [] }],
      },
    ],
  },
]

describe('path', () => {
  it('finds the next slot in course order', () => {
    expect(nextSlot(sections, [])).toBe('s1u1-n1-1')
    expect(nextSlot(sections, ['s1u1-n1-1'])).toBe('s1u1-n1-2')
    expect(nextSlot(sections, ['s1u1-n1-1', 's1u1-n1-2', 's1u1-n2-1'])).toBe('s1u2-n1-1')
  })

  it('picks the initial section holding the next lesson', () => {
    expect(initialSectionIndex(sections, [])).toBe(0)
    expect(initialSectionIndex(sections, ['s1u1-n1-1', 's1u1-n1-2', 's1u1-n2-1', 's1u2-n1-1'])).toBe(1)
    // All done -> last section
    expect(
      initialSectionIndex(sections, ['s1u1-n1-1', 's1u1-n1-2', 's1u1-n2-1', 's1u2-n1-1', 's2u1-n1-1']),
    ).toBe(1)
  })

  it('computes section summaries with units done and lock state', () => {
    const initial = computeSectionSummaries(sections, ['s1u1-n1-1', 's1u1-n1-2', 's1u1-n2-1'])
    expect(initial[0]).toMatchObject({ unitsDone: 1, unitsTotal: 2, isCurrent: true, locked: false })
    expect(initial[1]).toMatchObject({ unitsDone: 0, unitsTotal: 1, isCurrent: false, locked: true })

    const reachedS2 = computeSectionSummaries(sections, [
      's1u1-n1-1',
      's1u1-n1-2',
      's1u1-n2-1',
      's1u2-n1-1',
    ])
    expect(reachedS2[0]).toMatchObject({ unitsDone: 2, unitsTotal: 2, isCurrent: false, locked: false })
    expect(reachedS2[1]).toMatchObject({ unitsDone: 0, unitsTotal: 1, isCurrent: true, locked: false })
  })

  it('marks node states and progress', () => {
    const [u1, u2] = computeSectionPath(sections, sections[0], ['s1u1-n1-1'])
    expect(u1.nodes.map((n) => [n.state, n.done, n.total])).toEqual([
      ['current', 1, 2],
      ['locked', 0, 1],
    ])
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
    expect(getWindingOffset(1)).toBeLessThan(0)
    expect(getWindingOffset(5)).toBeGreaterThan(0)
  })

  it('builds popover content for current, completed, chest, and locked nodes', () => {
    const [u1, u2] = computeSectionPath(sections, sections[0], ['s1u1-n1-1'])
    expect(getNodePopoverContent(u1.nodes[0], u1.unit)).toEqual({
      title: 'Start',
      subtitle: 'Lesson 2 of 2',
      actionLabel: 'Start',
      lockedReason: null,
    })
    expect(getNodePopoverContent(u1.nodes[1], u1.unit)).toEqual({
      title: 'Chest',
      subtitle: 'Gem chest',
      actionLabel: null,
      lockedReason: 'Complete the levels above to unlock',
    })
    expect(getNodePopoverContent(u2.nodes[0], u2.unit)).toEqual({
      title: 'Next',
      subtitle: '1 lesson',
      actionLabel: null,
      lockedReason: 'Coming soon — this unit is not ready yet',
    })

    const [u1Done] = computeSectionPath(sections, sections[0], ['s1u1-n1-1', 's1u1-n1-2'])
    expect(getNodePopoverContent(u1Done.nodes[0], u1Done.unit)).toEqual({
      title: 'Start',
      subtitle: '2 of 2 lessons completed',
      actionLabel: 'Practice again',
      lockedReason: null,
    })
    expect(getNodePopoverContent(u1Done.nodes[1], u1Done.unit)).toEqual({
      title: 'Chest',
      subtitle: 'Collect your gems',
      actionLabel: 'Open',
      lockedReason: null,
    })
  })

  it('computes progress ring dash offset', () => {
    expect(progressRingDashOffset(0, 4, 100)).toBe(100)
    expect(progressRingDashOffset(1, 4, 100)).toBe(75)
    expect(progressRingDashOffset(4, 4, 100)).toBe(0)
  })
})
