// Course navigation helpers shared by App, UI and engine. Owned by the lead.
import type { Exercise, PathNode, Section, Unit } from './types'

/** Lesson slot ids of a node: "<nodeId>-1" … "<nodeId>-<lessons>"; chests and trophies have one slot. */
export function slotIds(node: PathNode): string[] {
  const n = node.kind === 'chest' || node.kind === 'trophy' ? 1 : node.lessons
  return Array.from({ length: n }, (_, i) => `${node.id}-${i + 1}`)
}

/** Every slot in path order. A slot is unlocked when the one before it is completed. */
export function courseSlots(sections: Section[]): string[] {
  return sections.flatMap((s) => s.units.flatMap((u) => u.nodes.flatMap(slotIds)))
}

/** Up to `count` written units right before this one, nearest first (for practice top-ups and known words). */
export function unitsBefore(sections: Section[], unitId: string, count: number): Unit[] {
  const units = sections.flatMap((s) => s.units).filter((u) => u.ready)
  const at = units.findIndex((u) => u.id === unitId)
  return units.slice(Math.max(0, at - count), Math.max(0, at)).reverse()
}

/** Every level pool of one unit. */
export function unitPool(unit: Unit): Exercise[] {
  return unit.nodes.flatMap((n) => (n.kind === 'level' ? n.pool : []))
}
