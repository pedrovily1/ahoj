import { useEffect, useRef } from 'react'
import { BackIcon } from './Icons'

export function Toggle({ on, onChange, title, detail }: { on: boolean; onChange(on: boolean): void; title: string; detail: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex w-full items-center justify-between gap-4 py-4 text-left">
      <span>
        <span className="block text-lg font-bold leading-tight">{title}</span>
        <span className="block text-[15px] font-semibold leading-snug text-soft">{detail}</span>
      </span>
      <span aria-hidden="true" className={`flex h-8 w-14 shrink-0 rounded-full p-1 transition-colors ${on ? 'bg-leaf' : 'bg-[#8f8150]'}`}>
        <span className={`h-6 w-6 rounded-full bg-white transition-transform ${on ? 'translate-x-6' : ''}`} />
      </span>
    </button>
  )
}

/** A row that opens another page of the profile. */
export function RowLink({ title, detail, onOpen }: { title: string; detail: string; onOpen(): void }) {
  return (
    <button type="button" onClick={onOpen} className="flex w-full items-center justify-between gap-4 py-4 text-left">
      <span>
        <span className="block text-lg font-bold leading-tight">{title}</span>
        <span className="block text-[15px] font-semibold leading-snug text-soft">{detail}</span>
      </span>
      <BackIcon className="h-6 w-6 shrink-0 rotate-180 text-soft" />
    </button>
  )
}

/** The top of a page inside the profile. It takes the focus, because the button that opened the page is gone. */
export function PageHeading({ title, onBack }: { title: string; onBack(): void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])
  return (
    <div className="mb-4 flex items-center gap-1">
      <button type="button" aria-label="Back to profile" onClick={onBack} className="-ml-2 grid h-11 w-11 place-items-center text-soft"><BackIcon className="h-7 w-7" /></button>
      <h1 ref={heading} tabIndex={-1} className="text-3xl font-extrabold leading-none">{title}</h1>
    </div>
  )
}

/** One choice out of a few, side by side. */
export function Choice<T extends string | number>({ label, options, value, onPick }: {
  label: string
  options: readonly { value: T; text: string }[]
  value: T
  onPick(value: T): void
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onPick(o.value)}
          className="tile min-h-11 grow rounded-2xl px-3 py-2 text-[17px] font-bold leading-tight">
          {o.text}
        </button>
      ))}
    </div>
  )
}
