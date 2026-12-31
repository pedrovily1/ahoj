import { useState } from 'react'
import { landmarks } from '../content/landmarks'
import { unitDone } from '../course'
import { Bar } from './Bar'
import { bigKey, pale, paint } from './colors'
import { LockIcon } from './Icons'
import { JourneyMap } from './JourneyMap'
import type { SectionSummary } from './path'
import { LandmarkArt } from './Landmark'

interface SectionPickerProps {
  summaries: SectionSummary[]
  completed: string[]
  selectedIndex: number
  onClose(): void
  onSelect(index: number): void
}

/** The map of the journey: tap a region to read about it and go there. Every region is in the list below, too. */
export function SectionPicker({ summaries, completed, selectedIndex, onClose, onSelect }: SectionPickerProps) {
  const [chosen, setChosen] = useState(selectedIndex)
  const units = summaries.flatMap((s) => s.section.units)
  const { section, unitsDone, unitsTotal, isCurrent, locked } = summaries[chosen]
  // Some units have a symbol of Slovakia, such as halušky, which has no place on the map.
  const symbols = units.filter((u) => !landmarks[u.id].at)

  return (
    <>
      {/* The shadow carries the colour to the edges of a wide screen. */}
      <div className="bg-gold-pale px-4 pb-5 pt-4 shadow-[0_0_0_100vmax_var(--color-gold-pale)] [clip-path:inset(0_-100vmax)]">
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="-ml-1 rounded-xl bg-cream px-3 pb-2 pt-2.5">
            <h1 className="text-3xl font-extrabold leading-none text-wine">Your journey</h1>
            <p className="mt-1.5 text-[17px] font-bold leading-snug">
              {units.filter((u) => unitDone(u, completed)).length} of {units.length} places visited
            </p>
          </div>
          <button
            type="button"
            data-back // for the back button of the phone
            aria-label="Close the map"
            onClick={onClose}
            className="key h-11 shrink-0 rounded-xl px-4 text-base font-bold"
            style={pale('wine')}
          >
            Close
          </button>
        </div>

        <JourneyMap regions={summaries} completed={completed} chosen={chosen} onChoose={setChosen} />

        <section aria-label="Chosen region" aria-live="polite" className="relative mt-4 rounded-xl bg-cream p-4 short:mt-1 short:p-3">
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1">
              {isCurrent && <p className="mb-1.5 w-fit rounded-md bg-gold px-2 py-0.5 text-[14px] font-bold">The stork is here</p>}
              <h2 className="folk-type text-2xl leading-tight">{section.title}</h2>
              <p className="mt-1 text-[15px] font-semibold leading-snug text-soft short:hidden">{section.description}</p>
            </div>
            <LandmarkArt unitId={section.art} folk className="w-28 shrink-0 short:w-20" />
          </div>
          {locked ? (
            <p className="mt-3 flex min-h-5 items-center gap-2 text-[15px] font-semibold text-soft"><LockIcon className="h-4 w-4 shrink-0" />Still ahead · {unitsTotal} units</p>
          ) : (
            <div className="mt-3 flex items-center gap-3 text-[15px] font-extrabold">
              <Bar value={unitsDone} max={unitsTotal} label={`${section.title} units finished`} />
              {unitsDone}/{unitsTotal}
            </div>
          )}
          <button type="button" onClick={() => onSelect(chosen)} className={`${bigKey} mt-4 w-full short:mt-2`} style={paint('wine')}>
            {locked ? 'Have a look' : 'Go there'}
          </button>
        </section>
      </div>

      <nav id="section-picker-panel" aria-label="Regions" className="px-4 pt-4">
        <h2 className="text-xl font-extrabold">All regions</h2>
        <ul className="seamed mt-1">
          {summaries.map((s) => (
            <li key={s.section.id}>
              <button
                type="button"
                aria-pressed={s.index === selectedIndex}
                aria-current={s.isCurrent ? 'step' : undefined}
                onClick={() => onSelect(s.index)}
                className="flex min-h-14 w-full items-center gap-3 py-2 text-left"
              >
                <span
                  className={`grid h-6 w-6 shrink-0 rotate-45 place-items-center border-2 ${s.isCurrent ? 'border-wine bg-gold text-wine' : s.locked ? 'border-ochre/60 text-soft' : 'border-wine bg-wine text-cream'}`}
                  aria-hidden="true"
                >
                  <span className="-rotate-45 text-[13px] font-extrabold">{s.index + 1}</span>
                </span>
                <span className="min-w-0 flex-1 text-[17px] font-bold leading-snug">
                  {s.section.title}
                  {s.isCurrent && <span className="block text-[14px] font-semibold text-wine">The stork is here</span>}
                </span>
                {s.locked
                  ? <span className="text-soft"><LockIcon className="h-4 w-4" /><span className="sr-only">Still ahead</span></span>
                  : <span className="font-mono text-[14px] text-soft">{s.unitsDone}/{s.unitsTotal}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section className="px-4 py-6">
        <h2 className="text-xl font-extrabold">Found along the way</h2>
        <ul className="mt-3 grid grid-cols-6 gap-2">
          {symbols.map((u) => {
            const found = unitDone(u, completed)
            return (
              <li key={u.id} className={`rounded-xl border-2 p-1 ${found ? 'border-gold-pale bg-gold-pale' : 'border-dashed border-seam'}`}>
                <LandmarkArt unitId={u.id} folk className={`w-full ${found ? '' : 'opacity-15 brightness-0'}`} />
                <span className="sr-only">{landmarks[u.id].en}{found ? '' : ', not found yet'}</span>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
