import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Progress, Section } from '../types'
import { GemFlights } from './GemFlight'
import { formatRemainingTime } from './helpers'
import { FlameIcon, LightningIcon } from './Icons'
import { StitchIcon } from './JourneyArt'
import { ProfileScreen } from './ProfileScreen'
import { QuestsScreen } from './QuestsScreen'
import { ReviewScreen } from './ReviewScreen'
import { ShopScreen } from './ShopScreen'
import type { Pattern } from './stitch'
import { Stork } from './Stork'
import { StreakPanel } from './StreakPanel'

export { AfterLesson } from './AfterLesson'
export { useGemFlights } from './gems'
export { Home } from './Journey'
export { Loading } from './Loading'
export { Onboarding } from './Onboarding'
export { StorkVisit } from './StorkVisit'

type Tab = 'journey' | 'review' | 'quests' | 'shop' | 'profile'

const TABS: { id: Tab; label: string; sign: Pattern }[] = [
  { id: 'journey', label: 'Journey', sign: 'fir' },
  { id: 'review', label: 'Review', sign: 'star' },
  { id: 'quests', label: 'Quests', sign: 'heart' },
  { id: 'shop', label: 'Shop', sign: 'diamond' },
  { id: 'profile', label: 'Profile', sign: 'bird' },
]

/** The streak and a running XP boost, shown beside the name of the place. */
export function StreakSign({ progress }: { progress: Progress }) {
  const [open, setOpen] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!progress.boostUntil) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [progress.boostUntil])

  const boostRemaining = formatRemainingTime(progress.boostUntil, now)
  return (
    <div className="flex shrink-0 flex-col items-end text-xl font-bold leading-none">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Streak: ${progress.streak} days. Open streak details`}
        className="-mr-1 -mt-1 inline-flex h-11 items-center gap-1.5 px-1"
      >
        <FlameIcon className="h-8 w-8" halo={progress.perfect} />
        {progress.streak}
      </button>
      {boostRemaining && (
        <span role="img" aria-label={`Double XP active: ${boostRemaining} remaining`} className="inline-flex items-center gap-1 text-base">
          <LightningIcon className="h-6 w-6" />
          {boostRemaining}
        </span>
      )}
      {open && <StreakPanel progress={progress} onClose={() => setOpen(false)} />}
    </div>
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
  const [tab, setTab] = useState<Tab>('journey')
  const main = useRef<HTMLElement>(null)

  // Back from a lesson the last button is gone, so Tab and screen readers start at the new screen.
  // Not on the way in: Enter answers a lesson only while the focus is inside it or nowhere.
  const hidden = useRef(hideNav)
  useEffect(() => {
    if (hidden.current === hideNav) return
    hidden.current = hideNav
    if (!hideNav && document.activeElement === document.body) main.current?.focus({ preventScroll: true })
  }, [hideNav])

  const rewardReady = progress.quests.some((q) => q.progress >= q.goal && !q.claimed) || progress.timedChest !== null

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
    <div className={`min-h-dvh lg:flex ${tab === 'journey' ? 'bg-cream' : ''}`}>
      {/* On the journey it leads to the main button: Tab alone walks from flag to flag and never gets there. */}
      <button
        type="button"
        onClick={() => (main.current?.querySelector<HTMLElement>('section > .stitched') ?? main.current)?.focus()}
        className="sr-only z-40 rounded-xl bg-wine text-lg font-bold text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-2.5"
      >
        {tab === 'journey' ? 'Skip to your lesson' : 'Skip to the page'}
      </button>
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-cream pb-[env(safe-area-inset-bottom)] lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:shrink-0 lg:border-r-2 lg:overflow-y-auto lg:border-t-0 lg:p-4 rail:inset-y-0 rail:right-auto rail:border-r-2 rail:border-t-0 rail:pb-0 rail:pl-[env(safe-area-inset-left)]"
      >
        <div className="mb-6 hidden items-center gap-3 lg:flex">
          <Stork className="h-16" />
          <span className="folk-type text-4xl text-wine">Ahoj</span>
        </div>
        <div className="mx-auto grid h-[calc(5rem-2px)] max-w-lg grid-cols-5 gap-1 px-2 py-1.5 lg:h-auto lg:grid-cols-1 lg:gap-2 lg:px-0 rail:h-full rail:w-22 rail:grid-cols-1 rail:px-1.5">
          {TABS.map(({ id, label, sign }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => open(id)}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[13px] font-bold lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:py-1.5 lg:text-lg ${
                  active ? 'bg-sand text-wine' : 'text-soft'
                }`}
              >
                <StitchIcon pattern={sign} className="h-8 w-8" />
                <span className="max-w-full truncate leading-tight">{label}</span>
                {((id === 'quests' && rewardReady) || (id === 'review' && progress.due.length > 0)) && (
                  <span
                    role="img"
                    aria-label={id === 'quests' ? 'Rewards ready' : 'Words to review'}
                    className="absolute right-[calc(50%-1.375rem)] top-1 lg:right-5 h-3.5 w-3.5 rounded-full border-2 border-cream bg-cherry"
                  />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      <div className="min-w-0 flex-1 rail:pl-[calc(5.5rem+env(safe-area-inset-left))]">
        <main ref={main} tabIndex={-1} className={`mx-auto w-full lg:pb-0 rail:pb-0 ${tab === 'journey' ? 'max-w-3xl pb-[calc(5rem+env(safe-area-inset-bottom))]' : 'max-w-lg pb-[calc(6rem+env(safe-area-inset-bottom))]'}`}>
          {tab === 'journey' && children}
          {tab === 'review' && <ReviewScreen progress={progress} sections={sections} onStart={onReview} />}
          {tab === 'quests' && <QuestsScreen progress={progress} />}
          {tab === 'shop' && <ShopScreen progress={progress} />}
          {tab === 'profile' && <ProfileScreen progress={progress} sections={sections} />}
        </main>
      </div>

      <GemFlights gems={progress.gems} counter />
    </div>
  )
}
