/** The pieces a lesson is made of: the band that fills with stitches, the stork's little scene and the sun button. */
import { useContext, type ReactNode } from 'react'
import type { Land } from '../types'
import { FAR, HILLS, RIBBON } from './horizon'
import { bigKey } from './colors'
import { StitchIcon, Sun } from './JourneyArt'
import { Confetti } from './Scenery'
import type { Pattern } from './stitch'
import { Reaction } from './reaction'
import { Stork, type StorkPose } from './Stork'

const THREAD: Pattern[] = ['diamond', 'star', 'heart', 'tulip', 'bird', 'fir']
export const thread = (i: number) => THREAD[i % THREAD.length]

/** One stitched sign per question. The next one is gold, and what is done stays embroidered. */
export function Band({ value, max, label, cloth = 'bg-white' }: { value: number; max: number; label: string; cloth?: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={`flex min-w-0 flex-1 justify-between border-y-3 border-wine px-1 py-1 ${cloth}`}
    >
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={`min-w-0 max-w-7 flex-1 ${i < value ? (i % 2 ? 'text-ink' : 'text-wine') : i === value ? 'text-ochre' : 'text-seam'}`}>
          <StitchIcon pattern={thread(i)} className={`mx-auto block h-6 w-full ${i === value - 1 ? 'animate-pop' : ''}`} />
        </span>
      ))}
    </div>
  )
}

/** The embroidered ground, as wide as the screen. */
export const Ground = ({ className = 'h-6' }: { className?: string }) => (
  <div aria-hidden="true" className={className} style={{ backgroundImage: RIBBON.done, backgroundSize: 'auto 100%', backgroundPosition: 'center' }} />
)

export const Hills = ({ className = '' }: { className?: string }) => (
  <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-65 ${className}`} style={{ backgroundImage: HILLS.image, backgroundPosition: '30% bottom' }} />
)

/** Snowy peaks behind the hills. */
export const Peaks = () => (
  <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: FAR.peaks.image, backgroundPosition: '40% bottom', backgroundSize: 'auto min(100%, 260px)', backgroundRepeat: 'repeat-x' }} />
)

/** The stork on its ribbon, beside whatever stands there. Without a `pose` it reacts to the lesson. Reaches both edges of a page with a margin of 1rem. */
export function Scene({ pose, small, children }: { pose?: StorkPose; small?: boolean; children: ReactNode }) {
  const reaction = useContext(Reaction)
  return (
    <div className="relative -mx-4">
      <div className="relative flex items-end gap-2 overflow-hidden px-4 pt-1">
        <Hills className="-mb-3" />
        <Stork pose={pose ?? reaction} className={`relative -mb-1 shrink-0 huge:hidden ${small ? 'h-24 short:h-18' : 'h-28 short:h-20'}`} />
        <div className="relative min-w-0 flex-1">{children}</div>
      </div>
      <Ground className="h-5 short:h-4" />
      {/* The meaning of a word tapped on the cloth. */}
      <div id="meaning" role="status" className="pointer-events-none absolute inset-x-4 -bottom-2 z-2 flex justify-center text-center text-base font-semibold leading-snug" />
    </div>
  )
}

/** Words on a cloth that hangs from a pole, like the flags of the journey. */
export function Banner({ children }: { children: ReactNode }) {
  return (
    <div className="relative pb-3 short:pb-2">
      <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-6 w-1.5 -translate-x-1/2 bg-ink" />
      <span aria-hidden="true" className="relative block h-1.5 rounded-full bg-ink" />
      <div className="cloth relative mx-1.5 bg-gold-pale px-4 pb-5 pt-2.5 short:px-3 short:pb-4 short:pt-1.5">
        {children}
      </div>
    </div>
  )
}

/** The big round button of listening and speaking: a folk sun with a sign in the middle. */
export function SunButton({ label, busy, disabled, onClick, children }: {
  label: string; busy?: boolean; disabled?: boolean; onClick(): void; children: ReactNode
}) {
  return (
    <button type="button" aria-label={label} onClick={onClick} disabled={disabled}
      className="relative grid h-28 w-28 shrink-0 short:h-22 short:w-22 place-items-center rounded-full transition-transform enabled:active:scale-95 disabled:opacity-50">
      <Sun className={`absolute inset-0 h-full w-full ${busy ? 'sun-busy' : ''}`} />
      <span className={`relative grid h-15 w-15 short:h-12 short:w-12 place-items-center rounded-full ${busy ? 'bg-honey text-wine' : 'bg-wine text-cream'}`}>{children}</span>
    </button>
  )
}

/** Each page has the sign of its tab, a cloth of its own colour and its own horizon. */
const PAGES: Record<string, { sign: Pattern; ink: string; cloth: string; land: Land }> = {
  Review: { sign: 'star', ink: 'text-sky', cloth: 'bg-sky-pale', land: 'hills' },
  Quests: { sign: 'heart', ink: 'text-wine', cloth: 'bg-gold-pale', land: 'peaks' },
  Shop: { sign: 'diamond', ink: 'text-ember', cloth: 'bg-ember-pale', land: 'hills' },
  Profile: { sign: 'bird', ink: 'text-leaf', cloth: 'bg-leaf-pale', land: 'vineyards' },
}

/** The top of a page: the stork beside its name, and a cloth with what matters there. */
export function PageScene({ title, detail, pose, children }: { title: keyof typeof PAGES; detail?: string; pose?: StorkPose; children: ReactNode }) {
  const { sign, ink, cloth, land } = PAGES[title] ?? PAGES.Profile
  return (
    <header>
      <div className="relative flex items-end gap-2 overflow-hidden px-4 pt-4 short:pt-3">
        <div aria-hidden="true" className="absolute inset-x-0 -bottom-6 h-65" style={{ backgroundImage: FAR[land].image, backgroundPosition: '22% bottom' }} />
        <Hills className="-mb-9" />
        <Stork pose={pose} className="relative -mb-1 h-36 shrink-0 max-[359px]:h-30 short:h-26" />
        <div className="relative min-w-0 flex-1">
          <h1 className="mb-2 flex items-center gap-2 text-[38px] leading-[1.1] short:mb-1.5 short:text-[32px]">
            <StitchIcon pattern={sign} className={`h-9 w-9 shrink-0 short:h-8 short:w-8 ${ink}`} />{title}
          </h1>
          <div className="relative pb-4 short:pb-3">
            <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-9 w-1.5 -translate-x-1/2 bg-ink" />
            <span aria-hidden="true" className="relative block h-1.5 rounded-full bg-ink" />
            <div className={`cloth relative mx-1.5 px-4 pb-5 pt-2.5 max-[359px]:px-3 ${cloth}`}>{children}</div>
          </div>
        </div>
      </div>
      <Ground />
      {detail && <p className="px-4 pt-5 font-mono text-[14px] leading-snug text-soft">{detail}</p>}
    </header>
  )
}

/** The screens after a lesson: news on top, the stork celebrating on its ribbon, one button. `low` keeps the scene small, for a screen that is about its list. */
export function Finale({ title, detail, prop, confetti, gems, low, onNext, children }: {
  title: string; detail?: string; prop?: ReactNode; confetti?: boolean; gems?: boolean; low?: boolean; onNext(): void; children?: ReactNode
}) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-cream">
      {confetti && <Confetti />}
      {/* Where gems arrive, their counter needs the room above the title. */}
      {/* In front of the confetti, so the news stays readable. */}
      <div className={`relative z-20 px-6 ${gems ? 'pt-17' : 'pt-10 short:pt-5'}`}>
        <h1 className="animate-pop text-[46px] leading-[1.1] text-wine max-[359px]:text-[40px]">{title}</h1>
        {detail && <p className="mt-1 font-mono text-[15px] leading-snug text-soft">{detail}</p>}
        {children}
      </div>
      <div className={`relative mt-auto flex items-end justify-center gap-1 overflow-hidden ${low ? 'pt-5 short:hidden' : 'pt-8 short:pt-2'}`}>
        {!low && <Peaks />}
        <Hills className={low ? '-mb-3' : ''} />
        {!low && <Sun className="sun absolute right-6 top-2 h-18 w-18 short:hidden" />}
        <Stork pose={low ? 'stand' : 'cheer'} className={`relative -mb-1 ${low ? 'h-32' : 'h-60 max-[359px]:h-50 short:h-40'}`} />
        {prop && <div className="relative">{prop}</div>}
      </div>
      <Ground className={low ? 'h-6 short:hidden' : 'h-10 short:h-7'} />
      {/* In view even when a list is longer than the screen. */}
      <div className={`sticky bottom-0 z-20 bg-cream px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 short:pb-5 short:pt-3 ${low ? 'short:mt-auto' : ''}`}>
        <button autoFocus data-action type="button" className={bigKey} onClick={onNext}>Continue</button>
      </div>
    </div>
  )
}

/** Numbers side by side, each with its name below. */
export function Numbers({ of, className = '' }: { of: { label: string; look: string; value: ReactNode }[]; className?: string }) {
  return (
    <dl className={`flex divide-x-2 divide-dashed divide-seam ${className}`}>
      {of.map(({ label, look, value }) => (
        <div key={label} className="flex grow flex-col-reverse pl-4 first:pl-0 max-[359px]:pl-3">
          <dt className="font-mono text-[14px] text-soft">{label}</dt>
          <dd className={`font-folk text-[38px] leading-[1.2] max-[359px]:text-[32px] ${look}`}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
