// Builds the course: the generated syllabus (structure) + one content file per unit in ./units/<unitId>.ts.
// The path needs only the structure, so a unit's content is downloaded when a lesson or guidebook asks for it.
// Units without a content file are listed but not ready (locked, "coming soon").
import type { PathNode, Section, Unit } from '../types'
import { syllabus, type UnitSpec } from './syllabus'
import type { UnitContent } from './unitContent'

const files = import.meta.glob<{ default: UnitContent }>('./units/*.ts')
const file = (id: string) => files[`./units/${id}.ts`]

function buildUnit(spec: UnitSpec, c: UnitContent | undefined): Unit {
  let level = 0
  const nodes = spec.nodes.map((n, i): PathNode => {
    const id = `${spec.id}-n${i + 1}`
    switch (n[0]) {
      case 'level': return { kind: 'level', id, title: n[2], lessons: n[1], pool: c?.levels[level++] ?? [] }
      case 'practice': return { kind: 'practice', id, lessons: n[1] }
      case 'review': return { kind: 'review', id, lessons: n[1] }
      case 'chest': return { kind: 'chest', id }
      case 'trophy': return { kind: 'trophy', id }
    }
  })
  return { id: spec.id, title: spec.title, description: c?.description ?? '', guidebook: c?.guidebook ?? [], tips: c?.tips ?? [], nodes, ready: !!file(spec.id) }
}

/** The whole course without exercises, descriptions or guidebooks: enough to draw the path and track progress. */
export const sections: Section[] = syllabus.map((s) => ({
  id: s.id,
  title: s.title,
  description: s.description,
  units: s.units.map((u) => buildUnit(u, undefined)),
}))

/** One unit with everything in it. Rejects when the download fails. */
export async function loadUnit(id: string): Promise<Unit> {
  const spec = syllabus.flatMap((s) => s.units).find((u) => u.id === id)
  const load = file(id)
  if (!spec || !load) throw new Error(`No content for unit ${id}`)
  return buildUnit(spec, (await load()).default)
}
