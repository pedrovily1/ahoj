// Builds the course: the outline (./syllabus.ts) + one content file per unit in ./units/<unitId>.ts.
// The path needs only the structure, so a unit's content is downloaded when a lesson or guidebook asks for it.
// Units without a content file are listed but not ready (locked, "coming soon").
import type { PathNode, Section, Unit } from '../types'
import { syllabus, type UnitSpec } from './syllabus'
import type { UnitContent } from './unitContent'

const files = import.meta.glob<{ default: UnitContent }>('./units/*.ts')
const file = (id: string) => files[`./units/${id}.ts`]

/** Stops are named by what they are, not by their position, so changing the path never breaks saved progress. */
function buildUnit(spec: UnitSpec, c: UnitContent | undefined): Unit {
  const [a, b] = spec.levels.map(([title, lessons], i): PathNode =>
    ({ kind: 'level', id: `${spec.id}-${'ab'[i]}`, title, lessons, pool: c?.levels[i] ?? [] }))
  const nodes: PathNode[] = [
    a,
    { kind: 'chest', id: `${spec.id}-chest` },
    b,
    { kind: 'review', id: `${spec.id}-review`, lessons: 1 },
    { kind: 'trophy', id: `${spec.id}-trophy` },
  ]
  return { id: spec.id, title: spec.title, description: c?.description ?? '', guidebook: c?.guidebook ?? [], tips: c?.tips ?? [], story: c?.story ?? [], nodes, ready: !!file(spec.id) }
}

/** The whole course without exercises, descriptions or guidebooks: enough to draw the path and track progress. */
export const sections: Section[] = syllabus.map((s) => ({ ...s, units: s.units.map((u) => buildUnit(u, undefined)) }))

let words: Record<string, string> = {}
/** What a Slovak word form means, once the first unit has been loaded: the course dictionary comes with it. */
export const meaningOf = (word: string): string | undefined => words[word]
/** All of them, for looking up the Slovak of an English word. */
export const dictionary = () => words

/** One unit with everything in it. Rejects when the download fails. */
export async function loadUnit(id: string): Promise<Unit> {
  const spec = syllabus.flatMap((s) => s.units).find((u) => u.id === id)
  const load = file(id)
  if (!spec || !load) throw new Error(`No content for unit ${id}`)
  const [content, dictionary] = await Promise.all([load(), import('./words')])
  words = dictionary.words
  return buildUnit(spec, content.default)
}
