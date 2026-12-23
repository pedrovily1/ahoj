// Owned by Antigravity (agy).
import type { ReactNode } from 'react'
import type { PathNode, Progress, Section, Unit } from '../types'
import { useState } from 'react'
import { computeSectionPath, formatNodeAriaLabel, nextSlot, nodeLabel, type NodeView, type WindingOffset } from './path'
import { StorkMascot } from './StorkMascot'

export function Shell(props: { progress: Progress; children: ReactNode }) {
  const { progress, children } = props

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <StorkMascot className="h-9 w-9 shrink-0" />
            <span className="text-xl font-extrabold tracking-tight text-emerald-700">Ahoj</span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1 rounded-2xl border-b-2 border-amber-300 bg-amber-50 px-3 py-1 text-sm font-bold text-amber-900"
              aria-label={`Streak: ${progress.streak} days`}
            >
              <span aria-hidden="true">🔥</span>
              <span>{progress.streak}</span>
            </span>

            <span
              className="inline-flex items-center gap-1 rounded-2xl border-b-2 border-sky-300 bg-sky-50 px-3 py-1 text-sm font-bold text-sky-900"
              aria-label={`${progress.xp} experience points`}
            >
              <span>{progress.xp}</span>
              <span className="text-xs font-extrabold uppercase tracking-wide text-sky-700">XP</span>
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 pb-16 pt-6">{children}</main>
    </div>
  )
}

const OFFSET_CLASS: Record<WindingOffset, string> = {
  center: 'translate-x-0',
  right: 'translate-x-10',
  left: '-translate-x-10',
}

const KIND_ICON: Record<PathNode['kind'], string> = { level: '★', practice: '⚒', review: '↻', chest: '🎁', trophy: '🏆' }

function NodeButton({ view, onClick }: { view: NodeView; onClick(): void }) {
  const { state, done, total, node } = view
  const style =
    state === 'locked'
      ? 'bg-slate-200 border-slate-300 text-slate-500 cursor-not-allowed'
      : node.kind === 'chest'
        ? 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300'
        : 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-600'
  return (
    <li className={`relative flex flex-col items-center ${OFFSET_CLASS[view.offset]}`}>
      {state === 'current' && (
        <span aria-hidden="true" className="mb-2 rounded-2xl border-2 border-emerald-500 bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-emerald-700 shadow-sm">
          {node.kind === 'chest' ? 'Open' : 'Start'}
        </span>
      )}
      <div className="relative flex items-center justify-center">
        {state === 'current' && (
          <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-full bg-emerald-400/35 motion-safe:animate-pulse" />
        )}
        <button
          type="button"
          disabled={state === 'locked'}
          aria-label={formatNodeAriaLabel(view)}
          onClick={onClick}
          className={`relative flex h-18 w-18 items-center justify-center rounded-full border-b-4 text-2xl font-black transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 focus-visible:ring-offset-2 enabled:active:translate-y-0.5 enabled:active:border-b-2 ${style}`}
        >
          <span aria-hidden="true">{state === 'completed' && node.kind === 'level' ? '✓' : KIND_ICON[node.kind]}</span>
        </button>
      </div>
      <span className={`mt-2 max-w-36 text-center text-sm font-semibold leading-tight ${state === 'locked' ? 'text-slate-500' : 'text-slate-800'}`}>
        {nodeLabel(node)}
        {total > 1 && <span className="block text-xs font-bold text-slate-500">{done}/{total}</span>}
      </span>
    </li>
  )
}

export function Home(props: {
  sections: Section[]
  progress: Progress
  onStart(node: PathNode, unit: Unit): void
}) {
  const { sections, progress, onStart } = props
  const next = nextSlot(sections, progress.completed)
  const initial = Math.max(0, sections.findIndex((s) => s.units.some((u) => u.nodes.some((n) => next?.startsWith(n.id + '-')))))
  const [sectionIndex, setSectionIndex] = useState(initial)
  const section = sections[sectionIndex]
  if (!section) return null
  const units = computeSectionPath(sections, section, progress.completed)

  return (
    <div className="space-y-8">
      <nav aria-label="Sections" className="flex gap-2 overflow-x-auto">
        {sections.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === sectionIndex} onClick={() => setSectionIndex(i)}
            className={`shrink-0 rounded-2xl border-2 border-b-4 px-3 py-2 text-sm font-bold ${i === sectionIndex ? 'border-sky-500 bg-sky-50 text-sky-900' : 'border-slate-200 bg-white text-slate-700'}`}>
            {s.title}
          </button>
        ))}
      </nav>
      <p className="text-sm text-slate-600">{section.description}</p>
      {units.map(({ unit, nodes }, unitIndex) => (
        <section key={unit.id} aria-labelledby={`unit-heading-${unit.id}`} className="space-y-6">
          <div className={`rounded-2xl border-b-4 px-5 py-4 text-white shadow-sm ${unit.ready ? (unitIndex % 2 ? 'bg-sky-600 border-sky-700' : 'bg-emerald-600 border-emerald-700') : 'bg-slate-400 border-slate-500'}`}>
            <p className="text-xs font-extrabold uppercase tracking-wider text-white/90">{section.title}, Unit {unitIndex + 1}</p>
            <h2 id={`unit-heading-${unit.id}`} className="mt-0.5 text-lg font-extrabold leading-snug">{unit.title}</h2>
            <p className="mt-1 text-sm text-white/95">{unit.ready ? unit.description : 'Coming soon'}</p>
          </div>
          <ol className="flex flex-col items-center gap-7 py-2">
            {nodes.map((view) => (
              <NodeButton key={view.node.id} view={view} onClick={() => onStart(view.node, unit)} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
