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

const WINDING_PATTERN: readonly WindingOffset[] = ['center', 'right', 'center', 'left']
export const getWindingOffset = (i: number): WindingOffset => WINDING_PATTERN[i % WINDING_PATTERN.length]

/** The first slot not completed, in path order (undefined when the whole course is done). */
export function nextSlot(sections: Section[], completed: readonly string[]): string | undefined {
  const done = new Set(completed)
  return courseSlots(sections).find((id) => !done.has(id))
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
