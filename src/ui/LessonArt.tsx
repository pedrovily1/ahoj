/** The pieces a lesson is made of: the band that fills with stitches, the stork's little scene and the sun button. */
import type { ReactNode } from 'react'
import { FAR, HILLS, RIBBON } from './horizon'
import { StitchIcon, Sun } from './JourneyArt'
import type { Pattern } from './stitch'
import { Stork, type StorkPose } from './Stork'

const THREAD: Pattern[] = ['diamond', 'star', 'heart', 'tulip', 'bird', 'fir']
export const thread = (i: number) => THREAD[i % THREAD.length]

/** One stitched sign per question. The next one is gold, and what is done stays embroidered. */
export function Band({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="flex min-w-0 flex-1 justify-between border-y-3 border-wine bg-white px-1 py-1"
    >
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={`min-w-0 max-w-7 flex-1 ${i < value ? (i % 2 ? 'text-ink' : 'text-wine') : i === value ? 'text-ochre' : 'text-[#dccfa4]'}`}>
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
  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-65" style={{ backgroundImage: FAR.peaks.image, backgroundPosition: '40% bottom' }} />
)

/** The stork on its ribbon, beside whatever stands there. Reaches both edges of a page with a margin of 1rem. */
export function Scene({ pose, children }: { pose?: StorkPose; children: ReactNode }) {
  return (
    <div className="-mx-4">
      <div className="relative flex items-end gap-2 overflow-hidden px-4 pt-1">
        <Hills className="-mb-3" />
        <Stork pose={pose} className="relative -mb-1 h-36 shrink-0 max-[359px]:h-32 short:h-26" />
        <div className="relative min-w-0 flex-1">{children}</div>
      </div>
      <Ground />
    </div>
  )
}

/** Words on a cloth that hangs from a pole, like the flags of the journey. */
export function Banner({ children }: { children: ReactNode }) {
  return (
    <div className="relative pb-6 short:pb-3">
      <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-9 w-1.5 -translate-x-1/2 bg-ink" />
      <span aria-hidden="true" className="relative block h-1.5 rounded-full bg-ink" />
      <div className="cloth relative mx-1.5 bg-gold-pale px-4 pb-6 pt-3 short:pt-2">
        <span aria-hidden="true" className="mb-2.5 block h-0.5 bg-wine short:mb-1.5" />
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
      className="relative grid h-32 w-32 shrink-0 max-[359px]:h-26 max-[359px]:w-26 place-items-center rounded-full transition-transform enabled:active:scale-95 disabled:opacity-50">
      <Sun className={`absolute inset-0 h-full w-full ${busy ? 'sun-busy' : ''}`} />
      <span className="relative grid h-17 w-17 max-[359px]:h-14 max-[359px]:w-14 place-items-center rounded-full bg-wine text-cream">{children}</span>
    </button>
  )
}
