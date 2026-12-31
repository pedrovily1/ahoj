import type { CalendarDay } from '../types'
import { begunWeeks, computeCalendarRows, shortDayLabel } from './helpers'
import { FreezeIcon } from './Icons'

interface StreakCalendarProps {
  calendar: readonly CalendarDay[]
  perfect: boolean
}

export function StreakCalendar({ calendar, perfect }: StreakCalendarProps) {
  const rows = begunWeeks(computeCalendarRows(calendar, perfect))
  const today = calendar[calendar.length - 1]?.day

  return (
    <div className="space-y-2" aria-label="Streak calendar">
      <div className="space-y-1.5">
        <div aria-hidden="true" className="grid grid-cols-7 text-center font-mono text-[13px] text-soft">
          {rows[0]?.map((cell) => <span key={cell.day}>{shortDayLabel(cell.day)}</span>)}
        </div>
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
                    cell.inPerfectBar ? `bg-ember-pale ${barRounding}` : ''
                  }`}
                >
                  <div
                    title={`${cell.day}: ${cell.status}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-base font-bold ${cell.day === today ? 'outline-2 outline-offset-1 outline-ink' : ''} ${
                      cell.status === 'done'
                        ? cell.inPerfectBar
                          ? 'bg-ember text-white'
                          : 'bg-gold text-ink'
                        : cell.status === 'frozen'
                          ? 'bg-sky-pale'
                          : 'text-soft'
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

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[15px] font-bold text-soft">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full border-2 border-ink" aria-hidden="true" />
          Today
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-gold" aria-hidden="true" />
          Done
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-sky" aria-hidden="true" />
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
