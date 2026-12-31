import { courseSlots, slotIds } from '../course'
import type { PathNode, Section, Unit } from '../types'

export type NodeState = 'completed' | 'current' | 'locked'

export interface SectionSummary {
  section: Section
  index: number
  unitsDone: number
  unitsTotal: number
  isCurrent: boolean
  locked: boolean
}

export interface StopContent {
  heading: string // "Lesson 2 of 8"
  title: string
  action: 'start' | 'open' | 'again' | null
  note: string | null // why there is nothing to start here
}

/** The first slot not completed, in path order (undefined when the whole course is done). */
export function nextSlot(sections: Section[], completed: readonly string[]): string | undefined {
  const done = new Set(completed)
  return courseSlots(sections).find((id) => !done.has(id))
}

/** Index of the section that holds the learner's next lesson (falls back to last section if all done, or 0). */
export function initialSectionIndex(sections: Section[], completed: readonly string[]): number {
  if (sections.length === 0) return 0
  const next = nextSlot(sections, completed)
  if (!next) return sections.length - 1
  const idx = sections.findIndex((s) =>
    s.units.some((u) => u.nodes.some((n) => slotIds(n).includes(next))),
  )
  return idx >= 0 ? idx : 0
}

/** Summary of each section for the section picker: units done/total, current flag, and lock state. */
export function computeSectionSummaries(sections: Section[], completed: readonly string[]): SectionSummary[] {
  const done = new Set(completed)
  const currentIdx = initialSectionIndex(sections, completed)

  return sections.map((section, index) => {
    let unitsDone = 0
    let hasAnyCompletedSlot = false

    for (const unit of section.units) {
      const unitSlots = unit.nodes.flatMap(slotIds)
      const completedCount = unitSlots.filter((s) => done.has(s)).length
      if (completedCount > 0) hasAnyCompletedSlot = true
      if (unitSlots.length > 0 && completedCount === unitSlots.length) {
        unitsDone += 1
      }
    }

    const isCurrent = index === currentIdx
    const locked = index > currentIdx && !hasAnyCompletedSlot

    return {
      section,
      index,
      unitsDone,
      unitsTotal: section.units.length,
      isCurrent,
      locked,
    }
  })
}

export function stopState(slot: string, unit: Unit, next: string | undefined, done: ReadonlySet<string>): NodeState {
  return done.has(slot) ? 'completed' : slot === next && unit.ready ? 'current' : 'locked'
}

export function nodeLabel(node: PathNode): string {
  switch (node.kind) {
    case 'level': return node.title
    case 'review': return 'Unit review'
    case 'chest': return 'Chest'
    case 'trophy': return 'Unit trophy'
  }
}

/** What the panel under the journey says about a stop. `lesson` counts the lessons of its unit from 1. */
export function stopContent({ node, lesson }: { node: PathNode; lesson: number }, unit: Unit, state: NodeState, done: ReadonlySet<string>): StopContent {
  const chest = node.kind === 'chest'
  const lessons = unit.nodes.filter((n) => n.kind !== 'chest').flatMap(slotIds).length
  const about = { heading: chest ? 'Gem chest' : `Lesson ${lesson} of ${lessons}`, title: nodeLabel(node) }
  if (state === 'locked') {
    return { ...about, action: null, note: unit.ready ? 'Finish the stops before this one first' : 'Coming soon' }
  }
  if (state === 'current') return { ...about, action: chest ? 'open' : 'start', note: null }
  if (chest) return { ...about, action: null, note: 'Gems collected' }
  // A level played again draws from all its exercises, so it has to be finished first.
  return slotIds(node).every((id) => done.has(id))
    ? { ...about, action: 'again', note: null }
    : { ...about, action: null, note: 'Done. Finish this level to practice it again' }
}
