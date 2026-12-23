// Owned by Antigravity (agy).
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { PathNode, Progress, Section, Unit } from '../types'
import { GuidebookDialog } from './GuidebookDialog'
import { BookIcon, CheckIcon, LockIcon, NodeGlyph, ProgressRing } from './NodeIcons'
import {
  computeSectionPath,
  computeSectionSummaries,
  formatNodeAriaLabel,
  getNodePopoverContent,
  initialSectionIndex,
  nodeLabel,
  type NodeView,
  type WindingOffset,
} from './path'
import { SectionPicker } from './SectionPicker'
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

      <main className="mx-auto max-w-lg px-4 pb-20 pt-5">{children}</main>
    </div>
  )
}

const OFFSET_CLASS: Record<WindingOffset, string> = {
  center: 'translate-x-0',
  right: 'translate-x-10',
  left: '-translate-x-10',
}

function nodeButtonColors(view: NodeView): string {
  const { state, node } = view
  if (state === 'locked') {
    return 'bg-slate-200 border-slate-300 text-slate-400 hover:bg-slate-200/80'
  }
  if (node.kind === 'chest') {
    return state === 'completed'
      ? 'bg-amber-200 border-amber-400 text-amber-800 hover:bg-amber-200'
      : 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300'
  }
  if (node.kind === 'trophy') {
    return 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300'
  }
  if (node.kind === 'practice' || node.kind === 'review') {
    return 'bg-sky-500 border-sky-700 text-white hover:bg-sky-600'
  }
  return 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-600'
}

interface PathNodeItemProps {
  view: NodeView
  unit: Unit
  isSelected: boolean
  currentRef?: React.RefObject<HTMLLIElement | null>
  onToggle(): void
  onStart(): void
}

function PathNodeItem({ view, unit, isSelected, currentRef, onToggle, onStart }: PathNodeItemProps) {
  const { state, done, total, node } = view
  const popover = getNodePopoverContent(view, unit)
  const showProgressRing = state === 'current' && (node.kind === 'level' || total > 1)

  return (
    <li ref={currentRef} className="flex w-full flex-col items-center">
      <div className={`relative flex flex-col items-center ${OFFSET_CLASS[view.offset]}`}>
        {state === 'current' && (
          <span
            aria-hidden="true"
            className="mb-2.5 rounded-2xl border-2 border-emerald-500 bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-emerald-700 shadow-sm"
          >
            {node.kind === 'chest' ? 'Open' : 'Start'}
          </span>
        )}

        <div className="relative flex items-center justify-center">
          {state === 'current' && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-full bg-emerald-400/25 motion-safe:animate-pulse"
            />
          )}
          {showProgressRing && <ProgressRing done={done} total={total} />}

          <button
            type="button"
            aria-label={formatNodeAriaLabel(view)}
            aria-expanded={isSelected}
            onClick={onToggle}
            className={`relative flex h-18 w-18 items-center justify-center rounded-full border-b-4 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 focus-visible:ring-offset-2 active:translate-y-0.5 active:border-b-2 ${nodeButtonColors(view)}`}
          >
            <NodeGlyph kind={node.kind} state={state} />
            {state === 'completed' && node.kind !== 'chest' && (
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-white shadow-xs"
              >
                <CheckIcon />
              </span>
            )}
          </button>
        </div>

        <span
          className={`mt-2 max-w-36 text-center text-sm font-semibold leading-tight ${
            state === 'locked' ? 'text-slate-500' : 'text-slate-800'
          }`}
        >
          {nodeLabel(node)}
          {total > 1 && (
            <span className="block text-xs font-bold text-slate-500">
              {done}/{total}
            </span>
          )}
        </span>
      </div>

      {isSelected && (
        <div
          role="region"
          aria-label={`${popover.title} details`}
          className={`mt-3 w-full max-w-xs rounded-2xl border-2 p-4 shadow-md ${
            state === 'locked'
              ? 'border-slate-200 bg-slate-100 text-slate-700'
              : node.kind === 'chest'
                ? 'border-amber-300 bg-amber-50 text-amber-950'
                : 'border-emerald-200 bg-white text-slate-900'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-extrabold leading-snug">{popover.title}</h3>
              <p className="mt-0.5 text-sm font-medium text-slate-600">{popover.subtitle}</p>
            </div>
            {state === 'locked' && (
              <span className="mt-0.5 text-slate-400">
                <LockIcon className="h-5 w-5" />
              </span>
            )}
          </div>

          {popover.lockedReason && (
            <p className="mt-3 rounded-xl bg-white/80 px-3 py-2 text-xs font-semibold text-slate-600">
              {popover.lockedReason}
            </p>
          )}

          {popover.actionLabel && (
            <button
              type="button"
              onClick={onStart}
              className={`mt-3 w-full rounded-2xl border-b-4 px-4 py-2.5 text-sm font-extrabold uppercase tracking-wide transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2 ${
                node.kind === 'chest'
                  ? 'border-amber-600 bg-amber-400 text-amber-950 hover:bg-amber-300'
                  : 'border-emerald-700 bg-emerald-500 text-white hover:bg-emerald-600'
              }`}
            >
              {popover.actionLabel}
            </button>
          )}
        </div>
      )}
    </li>
  )
}

export function Home(props: {
  sections: Section[]
  progress: Progress
  onStart(node: PathNode, unit: Unit): void
}) {
  const { sections, progress, onStart } = props
  const [sectionIndex, setSectionIndex] = useState(() =>
    initialSectionIndex(sections, progress.completed),
  )
  const [pickerOpen, setPickerOpen] = useState(false)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [guidebook, setGuidebook] = useState<{ unit: Unit; unitNumber: number } | null>(null)
  const currentNodeRef = useRef<HTMLLIElement | null>(null)

  const summaries = computeSectionSummaries(sections, progress.completed)
  const section = sections[sectionIndex]
  const units = section ? computeSectionPath(sections, section, progress.completed) : []

  // Auto-scroll the current node into view on load (and when returning to its section).
  useEffect(() => {
    if (pickerOpen) return
    const el = currentNodeRef.current
    if (!el || typeof el.scrollIntoView !== 'function') return
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
  }, [sectionIndex, pickerOpen])

  // Close node popover on Escape.
  useEffect(() => {
    if (!selectedNodeId) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedNodeId(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedNodeId])

  if (!section) return null

  return (
    <div className="space-y-6">
      <SectionPicker
        summaries={summaries}
        selectedIndex={sectionIndex}
        isOpen={pickerOpen}
        onToggle={() => {
          setPickerOpen((open) => !open)
          setSelectedNodeId(null)
        }}
        onSelect={(idx) => {
          setSectionIndex(idx)
          setPickerOpen(false)
          setSelectedNodeId(null)
        }}
      />

      {!pickerOpen && (
        <div className="space-y-8">
          {units.map(({ unit, nodes }, unitIndex) => {
            const unitNumber = unitIndex + 1
            const headerColors = !unit.ready
              ? 'bg-slate-400 border-slate-500'
              : unitIndex % 2 === 1
                ? 'bg-sky-600 border-sky-700'
                : 'bg-emerald-600 border-emerald-700'

            return (
              <section key={unit.id} aria-labelledby={`unit-heading-${unit.id}`} className="space-y-6">
                <div
                  className={`sticky top-[61px] z-10 flex items-center justify-between gap-3 rounded-2xl border-b-4 px-4 py-3.5 text-white shadow-sm ${headerColors}`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-white/90">
                      {section.title}, Unit {unitNumber}
                    </p>
                    <h2
                      id={`unit-heading-${unit.id}`}
                      className="mt-0.5 text-base font-extrabold leading-snug sm:text-lg"
                    >
                      {unit.title}
                    </h2>
                    {!unit.ready && (
                      <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-white/90">
                        Coming soon
                      </p>
                    )}
                  </div>

                  {unit.ready && (
                    <button
                      type="button"
                      onClick={() => setGuidebook({ unit, unitNumber })}
                      aria-label={`Open guidebook for Unit ${unitNumber}: ${unit.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl border-2 border-b-4 border-white/30 bg-white/15 px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-white transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 active:translate-y-0.5 active:border-b-2"
                    >
                      <BookIcon className="h-4 w-4" />
                      <span>Guidebook</span>
                    </button>
                  )}
                </div>

                <ol className="flex flex-col items-center gap-7 py-2">
                  {nodes.map((view) => (
                    <PathNodeItem
                      key={view.node.id}
                      view={view}
                      unit={unit}
                      isSelected={selectedNodeId === view.node.id}
                      currentRef={view.state === 'current' ? currentNodeRef : undefined}
                      onToggle={() =>
                        setSelectedNodeId((prev) => (prev === view.node.id ? null : view.node.id))
                      }
                      onStart={() => {
                        setSelectedNodeId(null)
                        onStart(view.node, unit)
                      }}
                    />
                  ))}
                </ol>
              </section>
            )
          })}
        </div>
      )}

      {guidebook && (
        <GuidebookDialog
          unit={guidebook.unit}
          sectionTitle={section.title}
          unitNumber={guidebook.unitNumber}
          onClose={() => setGuidebook(null)}
        />
      )}
    </div>
  )
}
