import { courseSlots, slotIds } from '../course'
import type { PathNode, Section, Unit } from '../types'

export type NodeState = 'completed' | 'current' | 'locked'
export type WindingOffset = 'center' | 'right' | 'left'

export interface NodeView {
  node: PathNode
  state: NodeState
  done: number // completed slots
  total: number // slots in node
  offset: WindingOffset
}

export interface UnitView {
  unit: Unit
  nodes: NodeView[]
}

export interface SectionSummary {
  section: Section
  index: number
  unitsDone: number
  unitsTotal: number
  isCurrent: boolean
  locked: boolean
}

export interface NodePopoverContent {
  title: string
  subtitle: string
  actionLabel: string | null
  lockedReason: string | null
}

const WINDING_PATTERN: readonly WindingOffset[] = ['center', 'right', 'center', 'left']
export const getWindingOffset = (i: number): WindingOffset => WINDING_PATTERN[i % WINDING_PATTERN.length]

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

export function computeSectionPath(sections: Section[], section: Section, completed: readonly string[]): UnitView[] {
  const done = new Set(completed)
  const next = nextSlot(sections, completed)
  return section.units.map((unit) => ({
    unit,
    nodes: unit.nodes.map((node, i) => {
      const slots = slotIds(node)
      const count = slots.filter((s) => done.has(s)).length
      const state: NodeState =
        count === slots.length ? 'completed' : next && slots.includes(next) && unit.ready ? 'current' : 'locked'
      return { node, state, done: count, total: slots.length, offset: getWindingOffset(i) }
    }),
  }))
}

export function nodeLabel(node: PathNode): string {
  switch (node.kind) {
    case 'level': return node.title
    case 'practice': return 'Personal practice'
    case 'review': return 'Unit review'
    case 'chest': return 'Chest'
    case 'trophy': return 'Unit trophy'
  }
}

export function formatNodeAriaLabel(v: NodeView): string {
  return `${nodeLabel(v.node)}, ${v.state}${v.total > 1 ? `, ${v.done} of ${v.total} lessons done` : ''}`
}

/** Content for the node popover card shown when a learner taps a node. */
export function getNodePopoverContent(view: NodeView, unit: Unit): NodePopoverContent {
  const { node, state, done, total } = view
  const title = nodeLabel(node)

  if (state === 'locked') {
    const subtitle =
      node.kind === 'chest'
        ? 'Bonus XP chest'
        : node.kind === 'trophy'
          ? 'Unit challenge'
          : total > 1
            ? `${total} lessons`
            : '1 lesson'
    const lockedReason = unit.ready
      ? 'Complete the levels above to unlock'
      : 'Coming soon — this unit is not ready yet'
    return { title, subtitle, actionLabel: null, lockedReason }
  }

  if (node.kind === 'chest') {
    if (state === 'completed') {
      return { title, subtitle: 'Bonus XP claimed', actionLabel: null, lockedReason: null }
    }
    return { title, subtitle: 'Claim your bonus XP', actionLabel: 'Open', lockedReason: null }
  }

  if (state === 'completed') {
    const subtitle =
      total > 1 ? `${total} of ${total} lessons completed` : 'Completed'
    return { title, subtitle, actionLabel: 'Practice again', lockedReason: null }
  }

  // state === 'current'
  const nextLessonNum = Math.min(done + 1, total)
  const subtitle =
    total > 1
      ? `Lesson ${nextLessonNum} of ${total}`
      : node.kind === 'trophy'
        ? 'Final unit challenge'
        : 'Lesson 1 of 1'

  return { title, subtitle, actionLabel: 'Start', lockedReason: null }
}

/** Compute SVG stroke-dashoffset for a circular progress ring. */
export function progressRingDashOffset(done: number, total: number, circumference: number): number {
  if (total <= 0) return circumference
  const ratio = Math.max(0, Math.min(1, done / total))
  return circumference * (1 - ratio)
}
