import { useEffect, useState, type MouseEvent } from 'react'
import { unitDone } from '../course'
import { fog, lessonsSeen, lumps, rememberLessonsSeen, type Cloud } from './fog'
import type { SectionSummary } from './path'
import { BORDER, legs, regionSpots } from './slovakia'
import { Stork } from './Stork'

/** The view is 382 by 206 units, with this much sky above the border for the stork. */
const SKY = 36
const HEIGHT = 206 + SKY

/** Slovakia with the way from region to region. A tap chooses the region nearest to it; the list below does the same for keyboards and screen readers. */
export function JourneyMap({ regions, completed, chosen, onChoose }: {
  regions: SectionSummary[]
  completed: string[]
  chosen: number
  onChoose(index: number): void
}) {
  const sections = regions.map((r) => r.section)
  const spots = regionSpots(sections)
  const way = legs(spots)
  const [seen] = useState(lessonsSeen)
  useEffect(() => rememberLessonsSeen(completed.length), [completed.length])
  const { lying, lifting } = fog(sections, completed, seen)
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
        <path d={BORDER} fill="#e6e2a6" />
        <image href={`${import.meta.env.BASE_URL}slovakia.webp`} width="382" height="194" />
        <path d={BORDER} fill="none" stroke="#8c0000" strokeWidth="2.5" strokeLinejoin="round" />
        <Clouds clouds={lying} />
        {/* The border still shows through the clouds. */}
        <path d={BORDER} fill="none" stroke="#8c0000" strokeWidth="2.5" strokeLinejoin="round" opacity="0.55" />
        {lifting.map((cloud, i) => (
          <g key={cloud.join()} className="cloud-lift" style={{ animationDelay: `${0.6 + Math.min(i, 8) * 0.25}s` }}><Clouds clouds={[cloud]} /></g>
        ))}
        <g fill="none" strokeLinecap="round">
          <path d={way.join('')} stroke="#fdf9ec" strokeWidth="6" opacity="0.8" />
          <path d={way.slice(Math.max(0, here) + 1).join('')} stroke="#a3873c" strokeWidth="2.2" strokeDasharray="5 5" />
          <path d={way.slice(0, Math.max(0, here) + 1).join('')} stroke="#8c0000" strokeWidth="3" strokeDasharray="5 5.5" />
        </g>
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

/** Clouds seen from above: a shadow on the land, a darker rim, and light lumps on top. Together they make one bank. */
function Clouds({ clouds }: { clouds: Cloud[] }) {
  const layer = (color: string, thinner: number, dx: number, dy: number, opacity?: number) => (
    <g stroke={color} opacity={opacity} transform={`translate(${dx} ${dy})`}>
      {clouds.map((c) => <path key={c.join()} d={lumps(c)} strokeWidth={c[2] * 1.5 - thinner} />)}
    </g>
  )
  return (
    <g fill="none" strokeLinecap="round">
      {layer('#6b4210', 0, 4, 8, 0.28)}
      {layer('#cfb27c', 0, 0, 0)}
      {layer('#efdfb8', 2.4, -0.4, -1.4)}
      {layer('#f9efd6', 6, -0.8, -3)}
      {/* A curl on every other one. */}
      <path
        d={clouds.filter(([x, y]) => (x + y) % 2).map(([x, y, r]) => `M${x - r * 0.6} ${y + 2}q0-${r * 0.45} ${r * 0.5}-${r * 0.4}q${r * 0.15}-${r * 0.4} ${r * 0.6} 0`).join('')}
        stroke="#dbc493"
        strokeWidth="1.8"
      />
    </g>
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
