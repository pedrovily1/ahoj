import { LockIcon } from './NodeIcons'
import type { SectionSummary } from './path'

interface SectionPickerProps {
  summaries: SectionSummary[]
  selectedIndex: number
  isOpen: boolean
  onToggle(): void
  onSelect(index: number): void
}

export function SectionPicker({
  summaries,
  selectedIndex,
  isOpen,
  onToggle,
  onSelect,
}: SectionPickerProps) {
  const active = summaries[selectedIndex]
  if (!active) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
            {active.section.title}
          </p>
          <p className="truncate text-sm font-semibold text-slate-700">
            {active.unitsDone} / {active.unitsTotal} units completed
          </p>
        </div>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="section-picker-panel"
          onClick={onToggle}
          className="shrink-0 rounded-2xl border-2 border-b-4 border-sky-500 bg-sky-50 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide text-sky-800 transition hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2"
        >
          {isOpen ? 'Back to path' : 'Sections'}
        </button>
      </div>

      {isOpen && (
        <nav
          id="section-picker-panel"
          aria-label="Course sections"
          className="space-y-3"
        >
          {summaries.map((s) => {
            const isSelected = s.index === selectedIndex
            const pct = s.unitsTotal > 0 ? Math.round((s.unitsDone / s.unitsTotal) * 100) : 0
            return (
              <button
                key={s.section.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(s.index)}
                className={`block w-full rounded-2xl border-2 border-b-4 p-4 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 active:translate-y-0.5 active:border-b-2 ${
                  isSelected
                    ? 'border-sky-500 bg-sky-50/70'
                    : s.locked
                      ? 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-100/80'
                      : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-extrabold text-slate-900">
                    {s.section.title}
                  </span>
                  {s.locked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-600">
                      <LockIcon className="h-3.5 w-3.5" />
                      Locked
                    </span>
                  ) : s.isCurrent ? (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800">
                      Current
                    </span>
                  ) : null}
                </div>

                <p className="mt-1 text-sm text-slate-600">{s.section.description}</p>

                <div className="mt-3 flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${s.locked ? 'bg-slate-400' : 'bg-emerald-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="shrink-0 text-xs font-bold text-slate-600">
                    {s.unitsDone} / {s.unitsTotal} units
                  </span>
                </div>
              </button>
            )
          })}
        </nav>
      )}
    </div>
  )
}
