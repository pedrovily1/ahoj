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

/** Pools of every level that comes before `nodeId` in the course (for practice top-ups). */
export function poolsBefore(sections: Section[], nodeId: string): Exercise[] {
  const out: Exercise[] = []
  for (const u of sections.flatMap((s) => s.units))
    for (const n of u.nodes) {
      if (n.id === nodeId) return out
      if (n.kind === 'level') out.push(...n.pool)
    }
  return out
}

/** Every level pool of one unit. */
export function unitPool(unit: Unit): Exercise[] {
  return unit.nodes.flatMap((n) => (n.kind === 'level' ? n.pool : []))
}
