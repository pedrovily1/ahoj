import { useEffect, useRef, type CSSProperties } from 'react'
import { speak } from '../engine'
import { landmarks } from '../content/landmarks'
import type { Unit } from '../types'
import { bigKey } from './colors'
import { ExerciseList } from './ExerciseList'
import { CloseIcon, SpeakerIcon } from './Icons'
import { LandmarkArt } from './Landmark'

interface GuidebookDialogProps {
  unit: Unit
  dev: boolean
  sectionTitle: string
  unitNumber: number
  colors: CSSProperties
  onClose(): void
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function GuidebookDialog({ unit, dev, sectionTitle, unitNumber, colors, onClose }: GuidebookDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const landmark = landmarks[unit.id]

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 sm:items-center"
      style={colors}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guidebook-title"
        className="max-h-[94dvh] w-full max-w-lg animate-sheet overflow-y-auto rounded-t-[2rem] bg-white sm:rounded-[2rem]"
      >
        <div className="sticky top-0 z-10 h-0 text-right">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close guidebook"
            className="m-4 rounded-xl bg-(--d) p-2 text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="relative overflow-hidden bg-(--c) px-5 py-6 text-white">
          <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />
          <div className="relative pr-12">
            <p className="text-[17px] font-bold">
              {sectionTitle}, unit {unitNumber}
            </p>
            <h2 id="guidebook-title" className="text-balance text-3xl font-extrabold leading-tight">{unit.title}</h2>
          </div>
        </div>

        <figure className="bg-[color-mix(in_srgb,var(--c)_14%,white)] px-5 pb-6 pt-4">
          <LandmarkArt unitId={unit.id} className="mx-auto w-full max-w-72" />
          <figcaption className="mt-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => speak(landmark.sk)}
                aria-label={`Listen to ${landmark.sk}`}
                className="key grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white"
              >
                <SpeakerIcon />
              </button>
              <div className="min-w-0">
                <h3 lang="sk" className="font-display text-2xl font-extrabold leading-tight">{landmark.sk}</h3>
                <p className="font-bold leading-snug">{landmark.en}</p>
              </div>
            </div>
            <p className="mt-3 text-base font-medium leading-relaxed">{landmark.fact}</p>
            <p className="mt-1 text-[15px] font-bold text-soft">{landmark.place}</p>
          </figcaption>
        </figure>

        <div className="space-y-8 px-5 py-6">
          <p className="text-lg font-semibold leading-snug">{unit.description}</p>

          <section aria-labelledby="guidebook-phrases-heading">
            <h3 id="guidebook-phrases-heading" className="mb-3 text-2xl font-extrabold">Key phrases</h3>
            <ul className="space-y-3">
              {unit.guidebook.map((tip, i) => {
                const right = i % 2 === 1
                return (
                  <li key={`${tip.sk}-${i}`} className={`flex ${right ? 'justify-end' : ''}`}>
                    <div
                      className={`flex max-w-[88%] items-center gap-3 rounded-3xl py-3 pl-3 pr-5 ${
                        right
                          ? 'rounded-br-md bg-(--c) text-white'
                          : 'rounded-bl-md bg-[color-mix(in_srgb,var(--c)_13%,white)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => speak(tip.sk)}
                        aria-label={`Listen to ${tip.sk}`}
                        className={`key grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${right ? 'text-(--d)' : 'text-white'}`}
                        style={right ? ({ '--c': '#fff' } as CSSProperties) : undefined}
                      >
                        <SpeakerIcon />
                      </button>
                      <div className="min-w-0">
                        <p lang="sk" className="font-display text-xl font-bold leading-tight">{tip.sk}</p>
                        <p className="text-base font-semibold leading-snug">{tip.en}</p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          {unit.tips.length > 0 && (
            <section aria-labelledby="guidebook-tips-heading" className="space-y-7">
              <h3 id="guidebook-tips-heading" className="text-2xl font-extrabold">Grammar tips</h3>
              {unit.tips.map((sec, idx) => (
                <article key={`${sec.title}-${idx}`} className="space-y-3 border-l-4 border-(--c) pl-4">
                  <h4 className="font-display text-xl font-bold leading-tight">{sec.title}</h4>
                  <p className="text-base font-medium leading-relaxed">{sec.text}</p>

                  {sec.table && (
                    <div className="overflow-x-auto rounded-2xl border-2 border-(--c)">
                      <table className="w-full text-left text-base">
                        <thead className="bg-(--c) font-display text-lg text-white">
                          <tr>
                            {sec.table.head.map((col, c) => (
                              <th key={c} scope="col" className="px-3 py-1.5 font-bold">{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, r) => (
                            <tr key={r} className="odd:bg-[color-mix(in_srgb,var(--c)_9%,white)]">
                              {row.map((cell, c) => (
                                <td key={c} className={`px-3 py-2 ${c === 0 ? 'font-extrabold' : 'font-semibold'}`}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.examples?.map((ex, e) => (
                    <div key={`${ex.sk}-${e}`} className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => speak(ex.sk)}
                        aria-label={`Listen to ${ex.sk}`}
                        className="shrink-0 rounded-xl p-1.5 text-(--c)"
                      >
                        <SpeakerIcon />
                      </button>
                      <div className="min-w-0">
                        <p lang="sk" className="font-extrabold leading-snug">{ex.sk}</p>
                        <p className="font-medium leading-snug text-soft">{ex.en}</p>
                      </div>
                    </div>
                  ))}
                </article>
              ))}
            </section>
          )}

          {dev && <ExerciseList unit={unit} />}

          <button type="button" onClick={onClose} className={bigKey}>Got it</button>
        </div>
      </div>
    </div>
  )
}
