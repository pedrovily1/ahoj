import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { slotIds } from '../course'
import { mixedHints } from '../engine/vocab'
import type { PathNode, Progress, Section, Unit } from '../types'
import { face, paint, unitPaint } from './colors'
import { GemCount, GemFlights } from './GemFlight'
import { useGemTest } from './gems'
import { GuidebookDialog } from './GuidebookDialog'
import { formatRemainingTime } from './helpers'
import {
  BookIcon,
  CardsIcon,
  CheckIcon,
  ChestIcon,
  FlameIcon,
  LearnIcon,
  LightningIcon,
  LockIcon,
  ProfileIcon,
  QuestsIcon,
  ReviewArrowsIcon,
  ShopIcon,
  StarIcon,
  TrophyIcon,
} from './Icons'
import {
  computeSectionPath,
  computeSectionSummaries,
  formatNodeAriaLabel,
  getNodePopoverContent,
  initialSectionIndex,
  progressRingDashOffset,
  type NodeView,
} from './path'
import { PathLandmark } from './Landmark'
import { ProfileScreen } from './ProfileScreen'
import { QuestsScreen } from './QuestsScreen'
import { ReviewScreen } from './ReviewScreen'
import { Sheep, Terrain } from './Scenery'
import { SectionPicker } from './SectionPicker'
import { ShopScreen } from './ShopScreen'
import { Stork } from './Stork'
import { StreakPanel } from './StreakPanel'
import { Tappable } from './Tappable'

export { AfterLesson } from './AfterLesson'
export { useGemFlights } from './gems'
export { Loading } from './Loading'
export { Onboarding } from './Onboarding'

type Tab = 'learn' | 'review' | 'quests' | 'shop' | 'profile'

const TABS: { id: Tab; label: string; Icon: (p: { className?: string }) => ReactNode }[] = [
  { id: 'learn', label: 'Learn', Icon: LearnIcon },
  { id: 'review', label: 'Review', Icon: CardsIcon },
  { id: 'quests', label: 'Quests', Icon: QuestsIcon },
  { id: 'shop', label: 'Shop', Icon: ShopIcon },
  { id: 'profile', label: 'Profile', Icon: ProfileIcon },
]

function Ring({ done, total, size, width, track }: { done: number; total: number; size: number; width: number; track: string }) {
  const r = (size - width) / 2
  const c = 2 * Math.PI * r
  const circle = { cx: size / 2, cy: size / 2, r, fill: 'none', strokeWidth: width }
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="-rotate-90" aria-hidden="true">
      <circle {...circle} stroke={track} />
      {done > 0 && (
        <circle
          {...circle}
          stroke="var(--color-gold)"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={progressRingDashOffset(done, total, c)}
        />
      )}
    </svg>
  )
}

export function Shell(props: {
  progress: Progress
  sections: Section[]
  hideNav?: boolean
  onReview(): void
  children: ReactNode
}) {
  const { progress, sections, hideNav = false, onReview, children } = props
  const [tab, setTab] = useState<Tab>('learn')
  const [streakOpen, setStreakOpen] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!progress.boostUntil) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [progress.boostUntil])


  const boostRemaining = formatRemainingTime(progress.boostUntil, now)
  const rewardReady = progress.quests.some((q) => q.progress >= q.goal && !q.claimed) || progress.timedChest !== null
  const stat = 'inline-flex items-center gap-1.5 rounded-xl px-1.5 py-1 font-display text-xl font-bold leading-none'

  function open(next: Tab) {
    setTab(next)
    window.scrollTo(0, 0)
  }

  if (hideNav) {
    return (
      <>
        <main className="mx-auto min-h-dvh max-w-lg">{children}</main>
        <GemFlights gems={progress.gems} counter />
      </>
    )
  }

  return (
    <div className="min-h-dvh lg:flex">
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-white pb-[env(safe-area-inset-bottom)] lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:shrink-0 lg:border-r-2 lg:border-t-0 lg:p-4"
      >
        <div className="mb-6 hidden items-center gap-3 lg:flex">
          <Stork className="h-16" />
          <span className="font-display text-4xl font-extrabold text-leaf">Ahoj</span>
        </div>
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1 px-2 py-2 lg:grid-cols-1 lg:gap-2 lg:px-0">
          {TABS.map(({ id, label, Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => open(id)}
                className={`relative flex flex-col items-center rounded-2xl border-2 py-1 text-[13px] font-extrabold lg:flex-row lg:gap-3 lg:px-3 lg:text-lg ${
                  active ? 'border-[#7cc2fb] bg-[#e2f2ff] text-sky-deep' : 'border-transparent text-soft'
                }`}
              >
                <Icon className="h-9 w-9" />
                <span>{label}</span>
                {((id === 'quests' && rewardReady) || (id === 'review' && progress.due.length > 0)) && (
                  <span
                    role="img"
                    aria-label={id === 'quests' ? 'Rewards ready' : 'Words to review'}
                    className="absolute right-[calc(50%-1.375rem)] top-1 lg:right-5 h-3.5 w-3.5 rounded-full border-2 border-white bg-berry"
                  />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      <div className="min-w-0 flex-1">
        {tab === 'learn' && (
          <header className="sticky top-0 z-20 mx-auto flex h-14 max-w-lg items-center justify-between bg-(--bar,var(--color-sky)) px-3 text-white transition-colors duration-300">
            <button
              type="button"
              onClick={() => setStreakOpen(true)}
              aria-label={`Streak: ${progress.streak} days. Open streak details`}
              className={stat}
            >
              <FlameIcon className="h-8 w-8" halo={progress.perfect} />
              {progress.streak}
            </button>
            <button type="button" onClick={() => open('shop')} aria-label={`${progress.gems} gems. Open shop`} className={stat}>
              <GemCount gems={progress.gems} />
            </button>
            <span role="img" aria-label={`Daily goal: ${progress.todayXp} of ${progress.dailyGoal} XP`} className={stat}>
              <Ring done={progress.todayXp} total={progress.dailyGoal} size={28} width={5} track="rgb(255 255 255 / 0.4)" />
              {progress.todayXp}/{progress.dailyGoal}
            </span>
            {boostRemaining && (
              <span role="img" aria-label={`Double XP active: ${boostRemaining} remaining`} className={stat}>
                <LightningIcon className="h-7 w-7" />
                {boostRemaining}
              </span>
            )}
          </header>
        )}

        <main className="mx-auto w-full max-w-lg pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-0">
          {tab === 'learn' && children}
          {tab === 'review' && <ReviewScreen progress={progress} sections={sections} onStart={onReview} />}
          {tab === 'quests' && <QuestsScreen progress={progress} />}
          {tab === 'shop' && <ShopScreen progress={progress} />}
          {tab === 'profile' && <ProfileScreen progress={progress} sections={sections} />}
        </main>
      </div>

      {streakOpen && <StreakPanel progress={progress} onClose={() => setStreakOpen(false)} />}
      <GemFlights gems={progress.gems} counter={tab !== 'learn'} />
    </div>
  )
}

const GLYPHS = { level: StarIcon, review: ReviewArrowsIcon, trophy: TrophyIcon }

function NodeButton({ view, isSelected, onToggle }: { view: NodeView; isSelected: boolean; onToggle(): void }) {
  const { node, state, done, total } = view
  const common = {
    type: 'button' as const,
    'aria-label': formatNodeAriaLabel(view),
    'aria-expanded': isSelected,
    onClick: onToggle,
  }

  if (node.kind === 'chest') {
    return (
      <button {...common} className="rounded-2xl transition-transform active:scale-95">
        <ChestIcon
          open={state === 'completed'}
          dim={state === 'locked'}
          className={`h-22 w-22 ${state === 'current' ? 'animate-bob' : ''}`}
        />
      </button>
    )
  }

  const Glyph = state === 'completed' && node.kind !== 'trophy' ? CheckIcon : GLYPHS[node.kind]
  const colors =
    state === 'locked'
      ? face('color-mix(in srgb, var(--unit) 36%, #e6ecf1)', 'color-mix(in srgb, var(--unit) 52%, #c3ced8)')
      : node.kind === 'trophy'
        ? paint('gold')
        : undefined

  return (
    <span className="relative grid h-[104px] w-[104px] place-items-center">
      {state === 'current' && (
        <span className="absolute inset-0">
          <Ring done={done} total={total} size={104} width={9} track="color-mix(in srgb, var(--unit) 24%, white)" />
        </span>
      )}
      <button {...common} style={colors} className={`node ${state === 'locked' ? 'text-white/85' : 'text-white'}`}>
        <span className="relative grid h-full w-full place-items-center overflow-hidden rounded-[50%]">
          {state !== 'locked' && <span aria-hidden="true" className="absolute -top-2 left-1.5 h-24 w-5 rotate-[28deg] bg-white/20" />}
          <Glyph className="relative h-9 w-9" />
        </span>
      </button>
    </span>
  )
}

function PathNodeItem({ view, unit, isSelected, currentRef, landmark, decor, dev, gems, onToggle, onStart }: {
  view: NodeView
  unit: Unit
  isSelected: boolean
  currentRef?: RefObject<HTMLLIElement | null>
  landmark?: ReactNode
  decor?: ReactNode
  dev: boolean
  gems: number
  onToggle(): void
  onStart(devSlot?: string): void
}) {
  const { state, node, offset } = view
  const popover = getNodePopoverContent(view, unit)
  const { testing, test } = useGemTest(gems)
  const devChest = dev && node.kind === 'chest'
  // Developer mode opens every written lesson.
  const devSlots = dev && unit.ready && node.kind !== 'chest' ? slotIds(node) : []
  const canOpen = popover.actionLabel !== null || devSlots.length > 0 || devChest

  return (
    <li ref={currentRef} className="relative flex w-full flex-col items-center">
      {landmark}
      {decor && (
        <div className={`pointer-events-none absolute -top-3 ${offset < 0 ? 'right-7' : 'left-7'}`}>{decor}</div>
      )}
      <div className="relative" style={{ translate: `${offset}px 0` }}>
        {state === 'current' && !isSelected && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-9 left-1/2 z-10 -ml-11 w-22 animate-bob rounded-xl border-2 border-line bg-white py-2 text-center font-display text-lg font-extrabold leading-none text-(--unit) after:absolute after:-bottom-[8px] after:left-1/2 after:-ml-1.5 after:h-3 after:w-3 after:rotate-45 after:border-b-2 after:border-r-2 after:border-line after:bg-white"
          >
            {node.kind === 'chest' ? 'Open' : 'Start'}
          </span>
        )}
        <NodeButton view={testing ? { ...view, state: 'completed' } : view} isSelected={isSelected} onToggle={onToggle} />
      </div>

      {isSelected && (
        <div role="region" aria-label={`${popover.title} details`} className="relative z-10 mt-3 w-full max-w-sm animate-pop px-4">
          <span
            aria-hidden="true"
            className={`absolute -top-2 left-1/2 -ml-2.5 h-5 w-5 rotate-45 ${canOpen ? 'bg-(--unit)' : 'bg-line'}`}
            style={{ translate: `${offset}px 0` }}
          />
          <div className={`relative rounded-2xl p-4 ${canOpen ? 'bg-(--unit) text-white' : 'bg-line text-ink'}`}>
            <h3 className="flex items-center gap-2 text-xl font-extrabold leading-tight">
              {!canOpen && <LockIcon className="h-5 w-5 shrink-0 text-soft" />}
              <span><Tappable parts={mixedHints(popover.title)} /></span>
            </h3>
            <p className="text-base font-bold">{popover.subtitle}</p>
            {popover.lockedReason && !canOpen && <p className="mt-1 text-[15px] font-semibold">{popover.lockedReason}</p>}
            {devSlots.length > 0 && (
              <div className="mt-3 border-t-2 border-white/40 pt-2">
                <p className="text-[15px] font-bold">Developer mode: open any lesson. Nothing is saved.</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {devSlots.map((slot, i) => (
                    <button
                      key={slot}
                      type="button"
                      aria-label={`Open lesson ${i + 1} in developer mode`}
                      onClick={() => onStart(slot)}
                      className="h-11 min-w-11 rounded-xl border-2 border-white font-display text-lg font-extrabold"
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {devChest && (
              <button
                type="button"
                onClick={(e) => test(e, 30)}
                className="mt-3 w-full rounded-xl border-2 border-white py-2.5 font-display text-lg font-extrabold leading-6"
              >
                Test opening (not saved)
              </button>
            )}
            {popover.actionLabel && (
              <button
                type="button"
                onClick={() => onStart()}
                className="key mt-3 w-full rounded-xl py-3 font-display text-lg font-extrabold leading-6 text-(--unit)"
                style={face('#fff', 'rgb(0 0 0 / 0.22)')}
              >
                {popover.actionLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </li>
  )
}

/** What stands beside the trophy at the end of each unit, in rotation. */
const DECOR: ReactNode[] = [
  <Stork key="read" pose="read" className="h-32" />,
  <Sheep key="sheep" className="h-24" />,
  <Stork key="sleep" pose="sleep" className="h-32" />,
]

export function Home(props: {
  sections: Section[]
  progress: Progress
  dev: boolean
  returnTo?: string // node to come back to after a developer-mode lesson
  onStart(node: PathNode, unit: Unit, devSlot?: string): void
  loadGuidebook(unit: Unit, show: (full: Unit) => void): void
}) {
  const { sections, progress, dev, returnTo, onStart, loadGuidebook } = props
  const [sectionIndex, setSectionIndex] = useState(() => {
    const back = sections.findIndex((s) => s.units.some((u) => u.nodes.some((n) => n.id === returnTo)))
    return back >= 0 ? back : initialSectionIndex(sections, progress.completed)
  })
  const [pickerOpen, setPickerOpen] = useState(false)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(returnTo ?? null)
  const [guidebook, setGuidebook] = useState<{ unit: Unit; unitNumber: number } | null>(null)
  const currentNodeRef = useRef<HTMLLIElement | null>(null)

  const openGuidebook = (unit: Unit, unitNumber: number) => loadGuidebook(unit, (full) => setGuidebook({ unit: full, unitNumber }))

  const summaries = computeSectionSummaries(sections, progress.completed)
  const section = sections[sectionIndex]
  const units = section ? computeSectionPath(sections, section, progress.completed) : []
  const returning = units.some(({ nodes }) => nodes.some((v) => v.node.id === returnTo))

  // Bring the current node into view on load, unless the top of the page already shows it.
  useEffect(() => {
    const el = currentNodeRef.current
    if (pickerOpen || !el) return
    window.scrollTo(0, 0)
    if (el.getBoundingClientRect().bottom > window.innerHeight - 90) el.scrollIntoView({ block: 'center' })
  }, [sectionIndex, pickerOpen])

  // The stats bar takes the colour of whatever block is under it.
  useEffect(() => {
    function tint() {
      const blocks = [...document.querySelectorAll<HTMLElement>('[data-bar]')]
      const under = blocks.filter((b) => b.getBoundingClientRect().top <= 60).pop() ?? blocks[0]
      if (under) document.documentElement.style.setProperty('--bar', getComputedStyle(under).getPropertyValue('--c'))
    }
    tint()
    window.addEventListener('scroll', tint, { passive: true })
    return () => window.removeEventListener('scroll', tint)
  }, [sectionIndex, pickerOpen])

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
    <>
      <SectionPicker
        summaries={summaries}
        completed={progress.completed}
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
          window.scrollTo(0, 0)
        }}
      />

      {!pickerOpen &&
        units.map(({ unit, nodes }, unitIndex) => {
          const unitNumber = unitIndex + 1
          return (
            <section
              key={unit.id}
              data-bar
              aria-labelledby={`unit-heading-${unit.id}`}
              style={unitPaint(unitIndex, unit.ready)}
            >
              {/* --unit keeps the unit colour readable inside elements that repaint --c. */}
              <div className="bg-[color-mix(in_srgb,var(--unit)_14%,white)]" style={{ '--unit': 'var(--c)' } as CSSProperties}>
                <div className="sticky top-14 z-10 flex items-center justify-between gap-3 border-b-4 border-(--d) bg-(--unit) px-4 py-3 text-white">
                  <div className="min-w-0">
                    <h2 id={`unit-heading-${unit.id}`} className="text-2xl font-extrabold leading-tight">
                      Unit {unitNumber}
                    </h2>
                    <p className="text-[17px] font-bold leading-snug">
                      {unit.title}
                      {!unit.ready && ' (coming soon)'}
                    </p>
                  </div>
                  {unit.ready && (
                    <button
                      type="button"
                      onClick={() => openGuidebook(unit, unitNumber)}
                      aria-label={`Open guidebook for Unit ${unitNumber}: ${unit.title}`}
                      className="key grid h-13 w-13 shrink-0 place-items-center rounded-2xl border-2 border-(--d)"
                    >
                      <BookIcon className="h-7 w-7" />
                    </button>
                  )}
                </div>

                <ol className="flex flex-col items-center gap-3 pb-8 pt-14">
                  {nodes.map((view, i) => (
                    <PathNodeItem
                      key={view.node.id}
                      view={view}
                      unit={unit}
                      isSelected={selectedNodeId === view.node.id}
                      currentRef={(returning ? view.node.id === returnTo : view.state === 'current') ? currentNodeRef : undefined}
                      dev={dev}
                      gems={progress.gems}
                      landmark={
                        i === 2 && (
                          <PathLandmark unitId={unit.id} onOpen={unit.ready ? () => openGuidebook(unit, unitNumber) : undefined} />
                        )
                      }
                      decor={i === nodes.length - 1 ? DECOR[unitIndex % DECOR.length] : undefined}
                      onToggle={() => setSelectedNodeId((prev) => (prev === view.node.id ? null : view.node.id))}
                      onStart={(devSlot) => {
                        setSelectedNodeId(null)
                        onStart(view.node, unit, devSlot)
                      }}
                    />
                  ))}
                </ol>
                <Terrain land={section.land} />
              </div>
            </section>
          )
        })}

      {guidebook && (
        <GuidebookDialog
          unit={guidebook.unit}
          dev={dev}
          sectionTitle={section.title}
          unitNumber={guidebook.unitNumber}
          colors={unitPaint(guidebook.unitNumber - 1, true)}
          onClose={() => setGuidebook(null)}
        />
      )}
    </>
  )
}
