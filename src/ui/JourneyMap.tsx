import type { MouseEvent } from 'react'
import { unitDone } from '../course'
import type { SectionSummary } from './path'
import { BORDER, regionSpots, type Spot } from './slovakia'
import { Stork } from './Stork'

/** The view is 382 by 206 units, with this much sky above the border for the stork. */
const SKY = 36
const HEIGHT = 206 + SKY

/** A soft line through all spots. */
function route(spots: Spot[]): string {
  return spots.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`
    const [a, b, c] = [spots[Math.max(0, i - 2)], spots[i - 1], spots[Math.min(spots.length - 1, i + 1)]]
    return `${d}C${b[0] + (x - a[0]) / 6} ${b[1] + (y - a[1]) / 6} ${x - (c[0] - b[0]) / 6} ${y - (c[1] - b[1]) / 6} ${x} ${y}`
  }, '')
}

/** Slovakia with the way from region to region. A tap chooses the region nearest to it; the list below does the same for keyboards and screen readers. */
export function JourneyMap({ regions, completed, chosen, onChoose }: {
  regions: SectionSummary[]
  completed: string[]
  chosen: number
  onChoose(index: number): void
}) {
  const spots = regionSpots(regions.map((r) => r.section))
  const here = regions.findIndex((r) => r.isCurrent)
  const [x, y] = spots[Math.max(0, here)]
  const units = regions.flatMap((r) => r.section.units)
  const visited = units.filter((u) => unitDone(u, completed)).length

  function onClick(e: MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const at = [((e.clientX - box.left) / box.width) * 382, ((e.clientY - box.top) / box.height) * HEIGHT - SKY]
    const far = spots.map((s) => Math.hypot(s[0] - at[0], s[1] - at[1]))
    onChoose(far.indexOf(Math.min(...far)))
  }

  return (
    <div role="img" aria-label={`Map of Slovakia. You have been to ${visited} of ${units.length} places.`} className="relative cursor-pointer" onClick={onClick}>
      {/* The countries around, far beyond the map on every side: 2100 by 960 units, from -850,-170. The panel cuts them off. */}
      <img
        src={`${import.meta.env.BASE_URL}neighbours.webp`}
        alt=""
        className="pointer-events-none absolute max-w-none"
        style={{ width: `${(2100 / 382) * 100}%`, left: `${(-850 / 382) * 100}%`, top: `${((SKY - 170) / HEIGHT) * 100}%` }}
      />
      <svg viewBox={`0 ${-SKY} 382 ${HEIGHT}`} className="relative block w-full overflow-visible">
        <path d={BORDER} transform="translate(0 6)" fill="#cd8417" />
        <path d={BORDER} fill="#fdf9ec" stroke="#8c0000" strokeWidth="2.5" strokeLinejoin="round" />
        <path d={route(spots.slice(Math.max(0, here)))} fill="none" stroke="#b39a55" strokeWidth="2" strokeDasharray="7 4" />
        {here > 0 && <path d={route(spots.slice(0, here + 1))} fill="none" stroke="#8c0000" strokeWidth="3" strokeDasharray="7 4" />}
        {/* The chosen one is larger, and last, so that nothing covers it. */}
        {regions.toSorted((a, b) => Number(a.index === chosen) - Number(b.index === chosen)).map((r) => (
          <g key={r.section.id} transform={`translate(${spots[r.index]})`}>
            <Knot region={r} chosen={r.index === chosen} />
          </g>
        ))}
      </svg>
      <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-full" style={{ left: `${(x / 382) * 100}%`, top: `${((y - (chosen === Math.max(0, here) ? 19 : 12) + SKY) / HEIGHT) * 100}%` }}><Stork className="h-14" /></div>
    </div>
  )
}

/** A region's sign, in the colours of the flags: gold where the stork is, red once visited, plain while it waits. */
function Knot({ region: { index, isCurrent, locked }, chosen }: { region: SectionSummary; chosen: boolean }) {
  const [cloth, thread] = isCurrent ? ['#ffc71c', '#8c0000'] : locked ? ['#fffdf6', '#6f6238'] : ['#8c0000', '#fdf9ec']
  return (
    <g transform={chosen ? 'scale(1.15)' : undefined}>
      {chosen && <path d="M0-18L18 0L0 18L-18 0Z" fill="#fdf9ec" stroke="#1c0b0b" strokeWidth="2" strokeLinejoin="round" />}
      <path d="M0-14L14 0L0 14L-14 0Z" fill={cloth} stroke={locked && !isCurrent ? '#b39a55' : '#8c0000'} strokeWidth="1.5" strokeLinejoin="round" />
      <text y="4.6" textAnchor="middle" fontSize="13" fontWeight="800" fill={thread}>{index + 1}</text>
    </g>
  )
}
