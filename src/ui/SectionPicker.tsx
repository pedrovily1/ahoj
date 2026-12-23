import { Bar } from './Bar'
import { face, paint, type Color } from './colors'
import { LockIcon } from './Icons'
import type { SectionSummary } from './path'
import { LandmarkArt } from './Landmark'
import { Terrain } from './Scenery'
import { Stork } from './Stork'

interface SectionPickerProps {
  summaries: SectionSummary[]
  selectedIndex: number
  isOpen: boolean
  onToggle(): void
  onSelect(index: number): void
}

const SECTION_COLORS: Color[] = ['leaf', 'berry', 'plum']
/** The course travels across Slovakia: where each section goes, and the drawing that stands for it. */
const REGIONS = [
  { name: 'Bratislava and the west', art: 's1u1' },
  { name: 'Orava, Liptov and the Tatras', art: 's2u21' },
  { name: 'Spiš, Košice and the east', art: 's3u21' },
]

export function SectionPicker({ summaries, selectedIndex, isOpen, onToggle, onSelect }: SectionPickerProps) {
  const active = summaries[selectedIndex]
  if (!active) return null

  return (
    <>
      <div data-bar className="relative overflow-hidden bg-[#cfeaff]" style={paint('sky')}>
        <Terrain section={active.index} className="absolute inset-x-0 bottom-0 h-36" />
        <div className="relative flex min-h-48 items-start justify-between gap-2 px-4 pt-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-extrabold leading-none text-[#0b3f6d]">{active.section.title}</h1>
            <p className="mt-1.5 text-[17px] font-bold leading-snug text-[#0b3f6d]">{REGIONS[active.index % REGIONS.length].name}</p>
            <p className="text-[15px] font-bold text-[#0b4f88]">
              {active.unitsDone} of {active.unitsTotal} units finished
            </p>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="section-picker-panel"
              onClick={onToggle}
              className="key mt-3 rounded-xl px-4 py-2 font-display text-base font-bold text-[#0b5c9f]"
              style={face('#fff', '#8cc4ef')}
            >
              {isOpen ? 'Back to path' : 'All sections'}
            </button>
          </div>
          <Stork pose={isOpen ? 'read' : 'wave'} className="mr-6 mt-3 h-40 shrink-0 max-[359px]:mt-10 max-[359px]:h-32" />
        </div>
      </div>

      {isOpen && (
        <nav id="section-picker-panel" aria-label="Course sections" className="space-y-5 px-4 py-6">
          {summaries.map((s) => {
            const region = REGIONS[s.index % REGIONS.length]
            return (
              <button
                key={s.section.id}
                type="button"
                aria-pressed={s.index === selectedIndex}
                onClick={() => onSelect(s.index)}
                className="key relative block w-full overflow-hidden rounded-3xl p-5 text-left text-white"
                style={paint(SECTION_COLORS[s.index % SECTION_COLORS.length])}
              >
                <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />
                <span className="relative flex items-center gap-4">
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-display text-2xl font-extrabold">
                      {s.section.title}
                      {s.locked && <LockIcon className="h-5 w-5" />}
                    </span>
                    <span className="block text-[17px] font-bold leading-snug">{region.name}</span>
                    <span className="mt-1 block text-[15px] font-semibold leading-snug">{s.section.description}</span>
                    <span className="mt-4 flex items-center gap-3 text-[15px] font-extrabold">
                      <Bar value={s.unitsDone} max={s.unitsTotal} label={`${s.section.title} units finished`} />
                      {s.unitsDone}/{s.unitsTotal}
                    </span>
                  </span>
                  <LandmarkArt unitId={region.art} className="w-28 shrink-0 rounded-2xl bg-white p-1.5" />
                </span>
              </button>
            )
          })}
        </nav>
      )}
    </>
  )
}
