import type { MouseEvent } from 'react'
import { landmarks } from '../content/landmarks'
import { unitDone } from '../course'
import type { SectionSummary } from './path'
import { BORDER, project, regionSpots, type Spot } from './slovakia'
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
  const units = regions.flatMap((r) => r.section.units.map((unit) => ({ unit, index: r.index })))
  const visited = units.filter(({ unit }) => unitDone(unit, completed)).length

  function onClick(e: MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const at = [((e.clientX - box.left) / box.width) * 382, ((e.clientY - box.top) / box.height) * HEIGHT - SKY]
    const far = spots.map((s) => Math.hypot(s[0] - at[0], s[1] - at[1]))
    onChoose(far.indexOf(Math.min(...far)))
  }

  return (
    <div role="img" aria-label={`Map of Slovakia. You have been to ${visited} of ${units.length} places.`} className="relative cursor-pointer" onClick={onClick}>
      <svg viewBox={`0 ${-SKY} 382 ${HEIGHT}`} className="block w-full overflow-visible">
        <path d={BORDER} transform="translate(0 6)" fill="#cd8417" />
        <path d={BORDER} fill="#fdf9ec" stroke="#8c0000" strokeWidth="2.5" strokeLinejoin="round" />
        {units.map(({ unit, index }) => {
          const { at } = landmarks[unit.id]
          if (!at) return null
          const [cx, cy] = project(at)
          return <circle key={unit.id} cx={cx} cy={cy} r={index === chosen ? 3 : 2} fill={index === chosen ? '#cd8417' : '#e6d6a4'} />
        })}
        <path d={route(spots.slice(Math.max(0, here)))} fill="none" stroke="#b39a55" strokeWidth="2.5" strokeDasharray="1 6" strokeLinecap="round" />
        {here > 0 && <path d={route(spots.slice(0, here + 1))} fill="none" stroke="#8c0000" strokeWidth="3" strokeDasharray="7 4" />}
        {/* The chosen one last, so that nothing covers it. */}
        {regions.toSorted((a, b) => Number(a.index === chosen) - Number(b.index === chosen)).map((r) => (
          <g key={r.section.id} transform={`translate(${spots[r.index]})`}>
            {r.index === chosen && <circle r="17" fill="#fdf9ec" stroke="#1c0b0b" strokeWidth="3" />}
            <Knot region={r} />
          </g>
        ))}
      </svg>
      <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-full" style={{ left: `${(x / 382) * 100}%`, top: `${((y - 11 + SKY) / HEIGHT) * 100}%` }}><Stork className="h-14" /></div>
    </div>
  )
}

/** A region's sign, in the colours of the flags: gold where the stork is, red once visited, plain while it waits. */
function Knot({ region: { index, isCurrent, locked } }: { region: SectionSummary }) {
  const [cloth, thread] = isCurrent ? ['#ffc71c', '#8c0000'] : locked ? ['#fffdf6', '#6f6238'] : ['#8c0000', '#fdf9ec']
  return (
    <>
      <path d="M0-14L14 0L0 14L-14 0Z" fill={cloth} stroke={locked && !isCurrent ? '#b39a55' : '#8c0000'} strokeWidth="1.5" strokeLinejoin="round" />
      <text y="4.6" textAnchor="middle" fontSize="13" fontWeight="800" fill={thread}>{index + 1}</text>
    </>
  )
}
