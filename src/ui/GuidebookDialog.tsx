import { useEffect, useRef } from 'react'
import { speak } from '../engine'
import type { Unit } from '../types'
import { SpeakerIcon } from './Icons'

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

        <div className="space-y-6 overflow-y-auto px-5 py-4">
          <p className="text-sm font-medium text-slate-600">{unit.description}</p>

          <section aria-labelledby="guidebook-phrases-heading" className="space-y-3">
            <h3
              id="guidebook-phrases-heading"
              className="text-xs font-extrabold uppercase tracking-wider text-slate-500"
            >
              Key phrases
            </h3>

            {unit.guidebook.length === 0 ? (
              <p className="rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-5 text-center text-sm text-slate-500">
                No guidebook phrases for this unit yet.
              </p>
            ) : (
              <ul className="space-y-3">
                {unit.guidebook.map((tip, i) => {
                  const isRight = i % 2 === 1
                  return (
                    <li
                      key={`${tip.sk}-${i}`}
                      className={`flex ${isRight ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`flex max-w-[88%] items-start gap-2.5 rounded-2xl border-2 px-3.5 py-2.5 ${
                          isRight
                            ? 'rounded-br-sm border-sky-200 bg-sky-50 text-slate-900'
                            : 'rounded-bl-sm border-emerald-200 bg-emerald-50/70 text-slate-900'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => speak(tip.sk)}
                          aria-label={`Listen to ${tip.sk}`}
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-b-2 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 ${
                            isRight
                              ? 'border-sky-300 bg-white text-sky-600 hover:bg-sky-100'
                              : 'border-emerald-300 bg-white text-emerald-600 hover:bg-emerald-100'
                          }`}
                        >
                          <SpeakerIcon className="h-4 w-4" />
                        </button>
                        <div className="min-w-0">
                          <p className="text-base font-bold leading-snug text-slate-900">{tip.sk}</p>
                          <p className="mt-0.5 text-sm font-medium text-slate-600">{tip.en}</p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>

          {unit.tips.length > 0 && (
            <section aria-labelledby="guidebook-tips-heading" className="space-y-3">
              <h3
                id="guidebook-tips-heading"
                className="text-xs font-extrabold uppercase tracking-wider text-slate-500"
              >
                Grammar &amp; tips
              </h3>

              <div className="space-y-4">
                {unit.tips.map((sec, idx) => (
                  <article
                    key={`${sec.title}-${idx}`}
                    className="space-y-3 rounded-2xl border-2 border-slate-200 bg-slate-50/80 p-4"
                  >
                    <h4 className="text-base font-extrabold text-slate-900">{sec.title}</h4>
                    <p className="text-sm leading-relaxed text-slate-700">{sec.text}</p>

                    {sec.table && (
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full text-left text-sm">
                          <thead className="border-b border-slate-200 bg-slate-100 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                            <tr>
                              {sec.table.head.map((col, cIdx) => (
                                <th key={cIdx} className="px-3 py-2">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {sec.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3 py-2 ${cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {sec.examples && sec.examples.length > 0 && (
                      <ul className="space-y-2">
                        {sec.examples.map((ex, eIdx) => (
                          <li
                            key={`${ex.sk}-${eIdx}`}
                            className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"
                          >
                            <button
                              type="button"
                              onClick={() => speak(ex.sk)}
                              aria-label={`Listen to ${ex.sk}`}
                              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 transition hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                            >
                              <SpeakerIcon className="h-3.5 w-3.5" />
                            </button>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900">{ex.sk}</p>
                              <p className="text-xs font-medium text-slate-600">{ex.en}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </section>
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
