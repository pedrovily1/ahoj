import { useEffect, useRef } from 'react'
import type { Unit } from '../types'

interface GuidebookDialogProps {
  unit: Unit
  sectionTitle: string
  unitNumber: number
  onClose(): void
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function GuidebookDialog({ unit, sectionTitle, unitNumber, onClose }: GuidebookDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 sm:items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guidebook-title"
        className="flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-emerald-600 px-5 py-4 text-white">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-100">
              {sectionTitle}, Unit {unitNumber} · Guidebook
            </p>
            <h2 id="guidebook-title" className="mt-0.5 text-lg font-extrabold leading-snug">
              {unit.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close guidebook"
            className="rounded-xl bg-white/15 px-2.5 py-1.5 text-sm font-bold text-white transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          <p className="mb-4 text-sm text-slate-600">{unit.description}</p>

          {unit.guidebook.length === 0 ? (
            <p className="rounded-2xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
              No guidebook phrases for this unit yet.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {unit.guidebook.map((tip, i) => (
                <li
                  key={`${tip.sk}-${i}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <p className="text-base font-bold text-slate-900">{tip.sk}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{tip.en}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border-b-4 border-emerald-700 bg-emerald-500 px-4 py-2.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
