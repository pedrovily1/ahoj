// Builds the course: the generated syllabus (structure) + one content file per unit in ./units/<unitId>.ts.
// Units without a content file are listed but not ready (locked, "coming soon").
import type { PathNode, Section, Unit } from '../types'
import { syllabus, type UnitSpec } from './syllabus'
import type { UnitContent } from './unitContent'

const files = import.meta.glob<{ default: UnitContent }>('./units/*.ts', { eager: true })
export const content: Record<string, UnitContent> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.match(/([^/]+)\.ts$/)![1], mod.default]),
)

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
  return { id: spec.id, title: spec.title, description: c?.description ?? '', guidebook: c?.guidebook ?? [], tips: c?.tips ?? [], nodes, ready: !!c }
}

export const sections: Section[] = syllabus.map((s) => ({
  id: s.id,
  title: s.title,
  description: s.description,
  units: s.units.map((u) => buildUnit(u, content[u.id])),
}))
