import type { CalendarDay } from '../types'
import { computeCalendarRows } from './helpers'
import { FreezeIcon } from './Icons'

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
                    cell.inPerfectBar ? `bg-[#ffd9bd] ${barRounding}` : ''
                  }`}
                >
                  <div
                    title={`${cell.day}: ${cell.status}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-base font-bold ${
                      cell.status === 'done'
                        ? cell.inPerfectBar
                          ? 'bg-ember text-white'
                          : 'bg-gold text-ink'
                        : cell.status === 'frozen'
                          ? 'bg-[#dff1ff]'
                          : 'text-[#6b7c8c]'
                    }`}
                  >
                    {cell.status === 'frozen' ? (
                      <FreezeIcon className="h-7 w-7" />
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

      <div className="flex flex-wrap items-center gap-4 pt-1 text-[15px] font-bold text-soft">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-gold" aria-hidden="true" />
          Done
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[#7cc9ff]" aria-hidden="true" />
          Frozen
        </span>
        {perfect && (
          <span className="inline-flex items-center gap-1.5 text-ember-deep">
            <span className="h-3 w-5 rounded-full bg-ember" aria-hidden="true" />
            Perfect run
          </span>
        )}
      </div>
    </div>
  )
}
