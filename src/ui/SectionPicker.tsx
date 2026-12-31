import { unitDone } from '../course'
import { Bar } from './Bar'
import { face, pale, unitPaint } from './colors'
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

/** A region still to come: bare cloth, like the flags ahead. */
const LINEN = face('var(--color-white)', 'var(--color-soft)')

/** The map of the journey with every region below it. */
export function SectionPicker({ summaries, completed, selectedIndex, onClose, onSelect }: SectionPickerProps) {
  const sections = summaries.map((s) => s.section)
  const units = sections.flatMap((s) => s.units)

  return (
    <>
      {/* The shadow carries the colour to the edges of a wide screen. */}
      <div className="bg-gold-pale shadow-[0_0_0_100vmax_var(--color-gold-pale)] [clip-path:inset(0_-100vmax)]">
        <div className="px-4 pt-4">
          <h1 className="text-3xl font-extrabold leading-none text-wine">Your journey</h1>
          <p className="mt-1.5 text-[17px] font-bold leading-snug">
            {units.filter((u) => unitDone(u, completed)).length} of {units.length} places visited
          </p>
          <button
            type="button"
            data-back // for the back button of the phone
            onClick={onClose}
            className="key mt-3 h-11 rounded-xl px-4 text-base font-bold"
            style={pale('wine')}
          >
            Close the map
          </button>
        </div>
        <JourneyMap sections={sections} completed={completed} />
      </div>

      <nav id="section-picker-panel" aria-label="Regions" className="space-y-5 px-4 py-6">
        {summaries.map((s) => (
          <button
            key={s.section.id}
            type="button"
            aria-pressed={s.index === selectedIndex}
            aria-current={s.isCurrent ? 'step' : undefined}
            onClick={() => onSelect(s.index)}
            className={`key relative block w-full overflow-hidden rounded-xl p-5 text-left ${s.locked ? 'border-2 border-dashed border-seam text-ink' : 'text-white'}`}
            style={s.locked ? LINEN : unitPaint(s.index, true)}
          >
            {!s.locked && <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />}
            <span className="relative flex items-center gap-4">
              <span className="min-w-0 flex-1">
                {s.isCurrent && <span className="mb-2 block w-fit rounded-md bg-gold px-2 py-0.5 text-[14px] font-bold text-ink">The stork is here</span>}
                <span className="flex items-center gap-2 folk-type text-2xl leading-tight">
                  {s.section.title}
                </span>
                <span className="mt-1 block text-[15px] font-semibold leading-snug">{s.section.description}</span>
                {s.locked ? (
                  <span className="mt-3 flex items-center gap-2 text-[15px] font-semibold text-soft"><LockIcon className="h-4 w-4 shrink-0" />Locked · {s.unitsTotal} units</span>
                ) : (
                  <span className="mt-4 flex items-center gap-3 text-[15px] font-extrabold">
                    <Bar value={s.unitsDone} max={s.unitsTotal} label={`${s.section.title} units finished`} color="var(--color-gold)" rest="rgb(255 255 255 / 0.25)" />
                    {s.unitsDone}/{s.unitsTotal}
                  </span>
                )}
              </span>
              <LandmarkArt unitId={s.section.art} className="w-28 shrink-0 rounded-2xl bg-white p-1.5" />
            </span>
          </button>
        ))}
      </nav>
    </>
  )
}
