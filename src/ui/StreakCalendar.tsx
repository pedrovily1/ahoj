import type { CalendarDay } from '../types'
import { computeCalendarRows } from './helpers'
import { SnowflakeIcon } from './Icons'

interface StreakCalendarProps {
  calendar: readonly CalendarDay[]
  perfect: boolean
}

export function StreakCalendar({ calendar, perfect }: StreakCalendarProps) {
  const rows = computeCalendarRows(calendar, perfect)

  return (
    <div className="space-y-2" aria-label="Streak calendar for the last 35 days">
      <div className="space-y-1.5">
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="grid grid-cols-7 gap-y-1">
            {row.map((cell) => {
              const barRounding = cell.inPerfectBar
                ? `${cell.perfectStart ? 'rounded-l-full' : ''} ${cell.perfectEnd ? 'rounded-r-full' : ''}`
                : ''

              return (
                <div
                  key={cell.day}
                  className={`flex items-center justify-center py-0.5 ${
                    cell.inPerfectBar ? `bg-orange-400/25 ${barRounding}` : ''
                  }`}
                >
                  <div
                    title={`${cell.day}: ${cell.status}`}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold ${
                      cell.status === 'done'
                        ? cell.inPerfectBar
                          ? 'bg-orange-500 text-white shadow-xs'
                          : 'bg-amber-400 text-amber-950'
                        : cell.status === 'frozen'
                          ? 'bg-sky-100 text-sky-600 ring-2 ring-sky-300'
                          : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {cell.status === 'frozen' ? (
                      <SnowflakeIcon className="h-4 w-4" />
                    ) : (
                      <span>{cell.dayNumber}</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
          Done
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-sky-200 ring-1 ring-sky-400" aria-hidden="true" />
          Frozen
        </span>
        {perfect && (
          <span className="inline-flex items-center gap-1.5 text-orange-600">
            <span className="h-3 w-5 rounded-full bg-orange-500" aria-hidden="true" />
            Perfect run
          </span>
        )}
      </div>
    </div>
  )
}
