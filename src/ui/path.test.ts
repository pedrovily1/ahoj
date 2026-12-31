import { describe, expect, it } from 'vitest'
import type { Section } from '../types'
import { computeSectionSummaries, initialSectionIndex, nextSlot, stopContent, stopState } from './path'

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

  it('knows what is done, what comes next and what waits', () => {
    const done = new Set(['s1u1-n1-1'])
    const [u1, u2] = sections[0].units
    expect(['s1u1-n1-1', 's1u1-n1-2', 's1u1-n2-1'].map((s) => stopState(s, u1, 's1u1-n1-2', done))).toEqual(['completed', 'current', 'locked'])
    // A unit without content stays closed even when it is next.
    expect(stopState('s1u2-n1-1', u2, 's1u2-n1-1', done)).toBe('locked')
  })

  it('describes a stop', () => {
    const [u1, u2] = sections[0].units
    const [level, chest] = u1.nodes
    const about = (lesson: number, state: Parameters<typeof stopContent>[2], ...done: string[]) =>
      stopContent({ node: level, lesson }, u1, state, new Set(done))
    expect(about(1, 'current')).toEqual({ heading: 'Lesson 1 of 2', title: 'Start', action: 'start', note: null })
    expect(about(2, 'locked')).toMatchObject({ heading: 'Lesson 2 of 2', action: null, note: 'Finish the stops before this one first' })
    // Only a finished level can be practiced.
    expect(about(1, 'completed', 's1u1-n1-1').action).toBeNull()
    expect(about(1, 'completed', 's1u1-n1-1', 's1u1-n1-2').action).toBe('again')
    expect(stopContent({ node: chest, lesson: 2 }, u1, 'current', new Set())).toMatchObject({ heading: 'Gem chest', action: 'open' })
    expect(stopContent({ node: chest, lesson: 2 }, u1, 'completed', new Set(['s1u1-n2-1']))).toMatchObject({ action: null, note: 'Gems collected' })
    expect(stopContent({ node: u2.nodes[0], lesson: 1 }, u2, 'locked', new Set()).note).toBe('Coming soon')
  })
})
