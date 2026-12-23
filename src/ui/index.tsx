// Owned by Antigravity (agy).
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { PathNode, Progress, Section, Unit } from '../types'
import { GuidebookDialog } from './GuidebookDialog'
import { formatRemainingTime } from './helpers'
import {
  FlameIcon,
  GemIcon,
  LearnIcon,
  LightningIcon,
  ProfileIcon,
  QuestsIcon,
  ShopIcon,
} from './Icons'
import { BookIcon, CheckIcon, LockIcon, NodeGlyph, ProgressRing } from './NodeIcons'
import {
  computeSectionPath,
  computeSectionSummaries,
  formatNodeAriaLabel,
  getNodePopoverContent,
  initialSectionIndex,
  nodeLabel,
  progressRingDashOffset,
  type NodeView,
  type WindingOffset,
} from './path'
import { ProfileScreen } from './ProfileScreen'
import { QuestsScreen } from './QuestsScreen'
import { SectionPicker } from './SectionPicker'
import { ShopScreen } from './ShopScreen'
import { StorkMascot } from './StorkMascot'
import { StreakPanel } from './StreakPanel'

export { AfterLesson } from './AfterLesson'
export { Onboarding } from './Onboarding'

type Tab = 'learn' | 'quests' | 'shop' | 'profile'

const TABS: { id: Tab; label: string; Icon: (p: { className?: string }) => ReactNode }[] = [
  { id: 'learn', label: 'Learn', Icon: LearnIcon },
  { id: 'quests', label: 'Quests', Icon: QuestsIcon },
  { id: 'shop', label: 'Shop', Icon: ShopIcon },
  { id: 'profile', label: 'Profile', Icon: ProfileIcon },
]

function DailyGoalRing({ todayXp, dailyGoal }: { todayXp: number; dailyGoal: number }) {
  const r = 11
  const c = 2 * Math.PI * r
  const offset = progressRingDashOffset(todayXp, dailyGoal || 1, c)
  const done = todayXp >= dailyGoal

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-white px-2.5 py-1 text-xs font-extrabold text-slate-700"
      aria-label={`Daily goal: ${todayXp} of ${dailyGoal} XP`}
    >
      <svg viewBox="0 0 28 28" className="h-5 w-5 -rotate-90" aria-hidden="true">
        <circle cx="14" cy="14" r={r} fill="none" strokeWidth="3.5" className="stroke-slate-200" />
        <circle
          cx="14"
          cy="14"
          r={r}
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className={done ? 'stroke-emerald-500' : 'stroke-sky-500'}
        />
      </svg>
      <span>
        {todayXp}/{dailyGoal}
      </span>
    </span>
  )
}

export function Shell(props: {
  progress: Progress
  sections: Section[]
  hideNav?: boolean
  children: ReactNode
}) {
  const { progress, hideNav = false, children } = props
  const [tab, setTab] = useState<Tab>('learn')
  const [streakOpen, setStreakOpen] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!progress.boostUntil) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [progress.boostUntil])

  const boostRemaining = formatRemainingTime(progress.boostUntil, now)
  const claimableQuests = progress.quests.filter((q) => q.progress >= q.goal && !q.claimed).length
  const hasQuestBadge = claimableQuests > 0 || progress.timedChest !== null

  if (hideNav) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <main className="mx-auto max-w-lg px-4 py-5">{children}</main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 lg:flex">
      {/* Desktop left sidebar (>= 1024px) */}
      <aside
        aria-label="Primary navigation"
        className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:border-r-2 lg:border-slate-200 lg:bg-white lg:px-4 lg:py-6"
      >
        <div className="mb-8 flex items-center gap-2.5 px-2">
          <StorkMascot className="h-10 w-10 shrink-0" />
          <span className="text-2xl font-extrabold tracking-tight text-emerald-700">Ahoj</span>
        </div>

        <nav className="flex flex-col gap-2">
          {TABS.map(({ id, label, Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setTab(id)}
                className={`relative flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold uppercase tracking-wide transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 ${
                  active
                    ? 'border-sky-300 bg-sky-50 text-sky-700'
                    : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-6 w-6 shrink-0" />
                <span>{label}</span>
                {id === 'quests' && hasQuestBadge && (
                  <span
                    aria-label="Rewards ready"
                    className="ml-auto h-2.5 w-2.5 rounded-full bg-rose-500"
                  />
                )}
              </button>
            )
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {tab === 'learn' && (
          <header className="sticky top-0 z-20 border-b-2 border-slate-200 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-4 py-2.5">
              <div className="flex items-center gap-2 lg:hidden">
                <StorkMascot className="h-8 w-8 shrink-0" />
                <span className="text-lg font-extrabold tracking-tight text-emerald-700">Ahoj</span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 lg:w-full">
                <button
                  type="button"
                  onClick={() => setStreakOpen(true)}
                  aria-label={`Streak: ${progress.streak} days. Open streak details`}
                  className={`inline-flex items-center gap-1 rounded-2xl border-2 px-2.5 py-1 text-sm font-extrabold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 ${
                    progress.streakStatus === 'extended'
                      ? 'border-orange-300 bg-orange-50 text-orange-700 hover:bg-orange-100'
                      : progress.streakStatus === 'repairable'
                        ? 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <FlameIcon
                    className={`h-5 w-5 ${
                      progress.streakStatus === 'none' ? 'text-slate-400' : 'text-orange-500'
                    }`}
                    halo={progress.perfect}
                  />
                  <span>{progress.streak}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab('shop')}
                  aria-label={`${progress.gems} gems. Open shop`}
                  className="inline-flex items-center gap-1 rounded-2xl border-2 border-amber-300 bg-amber-50 px-2.5 py-1 text-sm font-extrabold text-amber-900 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500"
                >
                  <GemIcon className="h-4 w-4 text-amber-500" />
                  <span>{progress.gems}</span>
                </button>

                <DailyGoalRing todayXp={progress.todayXp} dailyGoal={progress.dailyGoal} />

                {boostRemaining && (
                  <span
                    className="inline-flex items-center gap-1 rounded-2xl border-2 border-amber-400 bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-950"
                    aria-label={`Double XP active: ${boostRemaining} remaining`}
                  >
                    <LightningIcon className="h-3.5 w-3.5 text-amber-600" />
                    <span>2× {boostRemaining}</span>
                  </span>
                )}
              </div>
            </div>
          </header>
        )}

        <main className="mx-auto w-full max-w-lg flex-1 px-4 pb-24 pt-5 lg:pb-12">
          {tab === 'learn' && children}
          {tab === 'quests' && <QuestsScreen progress={progress} />}
          {tab === 'shop' && <ShopScreen progress={progress} />}
          {tab === 'profile' && <ProfileScreen progress={progress} />}
        </main>
      </div>

      {/* Mobile bottom tab bar (< 1024px) */}
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-slate-200 bg-white/95 backdrop-blur lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4 px-2 py-1.5">
          {TABS.map(({ id, label, Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setTab(id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-extrabold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 ${
                  active ? 'bg-sky-50 text-sky-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-6 w-6" />
                <span>{label}</span>
                {id === 'quests' && hasQuestBadge && (
                  <span
                    aria-label="Rewards ready"
                    className="absolute right-4 top-1.5 h-2 w-2 rounded-full bg-rose-500"
                  />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      {streakOpen && <StreakPanel progress={progress} onClose={() => setStreakOpen(false)} />}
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
            const nextUnit = units[unitIndex + 1]?.unit
            const headerColors = !unit.ready
              ? 'bg-slate-400 border-slate-500'
              : unitIndex % 2 === 1
                ? 'bg-sky-600 border-sky-700'
                : 'bg-emerald-600 border-emerald-700'

            return (
              <section key={unit.id} aria-labelledby={`unit-heading-${unit.id}`} className="space-y-6">
                <div
                  className={`sticky top-[57px] z-10 flex items-center justify-between gap-3 rounded-2xl border-b-4 px-4 py-3.5 text-white shadow-sm ${headerColors}`}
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

                {nextUnit && (
                  <div className="flex items-center gap-3 pt-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    <span className="h-0.5 flex-1 rounded-full bg-slate-200" aria-hidden="true" />
                    <span className="text-center text-slate-500">Next: {nextUnit.title}</span>
                    <span className="h-0.5 flex-1 rounded-full bg-slate-200" aria-hidden="true" />
                  </div>
                )}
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
