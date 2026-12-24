// Course navigation helpers shared by App, UI and engine. Owned by the lead.
import type { Exercise, PathNode, Section, Unit } from './types'

/** The id of a lesson from the Review tab. It is no stop on the path. */
export const REVIEW_ID = 'review'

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

/** Exercises of the levels the learner has begun, in path order; `finished` leaves out levels still being learned. */
export function begunPool(units: Unit[], completed: string[], finished = false): Exercise[] {
  const done = new Set(completed)
  return units.flatMap((u) => u.nodes).flatMap((n) =>
    n.kind === 'level' && slotIds(n)[finished ? 'every' : 'some']((id) => done.has(id)) ? n.pool : [])
}

/** The units with at least one finished lesson. */
export function begunUnits(sections: Section[], completed: string[]): Unit[] {
  const done = new Set(completed)
  return sections.flatMap((s) => s.units).filter((u) => u.ready && u.nodes.flatMap(slotIds).some((id) => done.has(id)))
}

/** Every stop of the unit is finished, so its postcard is collected. */
export function unitDone(unit: Unit, completed: string[]): boolean {
  return unit.nodes.flatMap(slotIds).every((id) => completed.includes(id))
}

/** The unit that finishing this slot completes, if it was the last one missing. */
export function unitFinishedBy(sections: Section[], completed: string[], slotId: string): Unit | undefined {
  const unit = sections.flatMap((s) => s.units).find((u) => u.nodes.flatMap(slotIds).includes(slotId))
  return unit && !unitDone(unit, completed) && unitDone(unit, [...completed, slotId]) ? unit : undefined
}
