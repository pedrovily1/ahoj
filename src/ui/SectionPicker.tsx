import { unitDone } from '../course'
import { Bar } from './Bar'
import { face, unitPaint } from './colors'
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

/** The map of the journey with every region below it. */
export function SectionPicker({ summaries, completed, selectedIndex, onClose, onSelect }: SectionPickerProps) {
  const sections = summaries.map((s) => s.section)
  const units = sections.flatMap((s) => s.units)

  return (
    <>
      <div className="bg-[#cfeaff]">
        <div className="px-4 pt-4">
          <h1 className="text-3xl font-extrabold leading-none text-[#0b3f6d]">Your journey</h1>
          <p className="mt-1.5 text-[17px] font-bold leading-snug text-[#0b3f6d]">
            {units.filter((u) => unitDone(u, completed)).length} of {units.length} places visited
          </p>
          <button
            type="button"
            onClick={onClose}
            className="key mt-3 rounded-xl px-4 py-2 font-display text-base font-bold text-[#0b5c9f]"
            style={face('#fff', '#8cc4ef')}
          >
            Back to the stork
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
            onClick={() => onSelect(s.index)}
            className="key relative block w-full overflow-hidden rounded-3xl p-5 text-left text-white"
            style={unitPaint(s.index, true)}
          >
            <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />
            <span className="relative flex items-center gap-4">
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 font-display text-2xl font-extrabold leading-tight">
                  {s.section.title}
                  {s.locked && <LockIcon className="h-5 w-5 shrink-0" />}
                </span>
                <span className="mt-1 block text-[15px] font-semibold leading-snug">{s.section.description}</span>
                <span className="mt-4 flex items-center gap-3 text-[15px] font-extrabold">
                  <Bar value={s.unitsDone} max={s.unitsTotal} label={`${s.section.title} units finished`} />
                  {s.unitsDone}/{s.unitsTotal}
                </span>
              </span>
              <LandmarkArt unitId={s.section.art} className="w-28 shrink-0 rounded-2xl bg-white p-1.5" />
            </span>
          </button>
        ))}
      </nav>
    </>
  )
}
