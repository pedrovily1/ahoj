import { landmarks } from '../content/landmarks'
import { slotIds, unitDone } from '../course'
import type { Section } from '../types'
import { unitPaint } from './colors'
import { LandmarkArt } from './Landmark'
import { nextSlot } from './path'
import { BORDER, project } from './slovakia'
import { Stork } from './Stork'
import { Tappable } from './Tappable'

type Spot = readonly [x: number, y: number]

/** Where each place's dot goes. Places closer than a dot, such as six in Bratislava, move apart until all can be seen. */
const spots: Record<string, Spot> = {}
for (const [id, { at }] of Object.entries(landmarks)) {
  if (!at) continue
  const [x, y] = project(at)
  const free = ([x, y]: Spot) => Object.values(spots).every((s) => Math.hypot(s[0] - x, s[1] - y) >= 7)
  let spot: Spot = [x, y]
  for (let i = 1; !free(spot); i++) spot = [x + 2 * Math.sqrt(i) * Math.cos(i * 2.4), y + 2 * Math.sqrt(i) * Math.sin(i * 2.4)]
  spots[id] = spot
}

/** Slovakia with a dot for every place, the route so far, and the stork at the next stop. */
export function JourneyMap({ sections, completed }: { sections: Section[]; completed: string[] }) {
  const units = sections.flatMap((s) => s.units)
  const visited = units.filter((u) => unitDone(u, completed))
  const next = nextSlot(sections, completed)
  const at = next ? units.findIndex((u) => u.nodes.flatMap(slotIds).includes(next)) : units.length - 1
  const stop = landmarks[units[at].id]
  const route = visited.flatMap((u) => (spots[u.id] ? [spots[u.id]] : []))
  // A symbol such as halušky has no place, so the stork waits at the last real one.
  const [x, y] = units.slice(0, at + 1).map((u) => spots[u.id]).findLast(Boolean) ?? spots.s1u1
  const symbols = units.filter((u) => !landmarks[u.id].at)

  return (
    <div className="px-4 pb-5">
      <div role="img" aria-label={`Map of Slovakia. You have been to ${visited.length} of ${units.length} places.`} className="relative pt-10">
        <svg viewBox="0 0 382 198" className="w-full overflow-visible">
          <path d={BORDER} transform="translate(0 5)" fill="#7cb8e8" />
          <path d={BORDER} fill="#f3fbf2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <polyline points={route.join(' ')} fill="none" stroke="var(--color-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {sections.map((s, i) => (
            <g key={s.id} style={unitPaint(i, true)}>
              {s.units.map((u) => spots[u.id] && <Dot key={u.id} spot={spots[u.id]} visited={visited.includes(u)} />)}
            </g>
          ))}
        </svg>
        <div className="absolute inset-x-0 bottom-0 top-10">
          <div className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${x / 3.82}%`, top: `${y / 1.98}%` }}><Stork className="h-14" /></div>
        </div>
      </div>
      <p className="mt-2 text-[17px] font-bold leading-snug text-[#0b3f6d]">
        {next ? 'Next stop: ' : 'You have seen it all, up to '}<Tappable parts={[{ text: stop.sk, en: stop.en }]} />
      </p>
      <ul aria-label="Found along the way" className="mt-3 grid grid-cols-6 gap-2">
        {symbols.map((u) => {
          const found = visited.includes(u)
          return (
            <li key={u.id} className={`rounded-2xl border-2 p-1 ${found ? 'border-white bg-white' : 'border-dashed border-[#9ccbf1]'}`}>
              <LandmarkArt unitId={u.id} className={`w-full ${found ? '' : 'opacity-15 brightness-0'}`} />
              <span className="sr-only">{landmarks[u.id].en}{found ? '' : ', not found yet'}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Dot({ spot: [x, y], visited }: { spot: Spot; visited: boolean }) {
  return visited
    ? <circle cx={x} cy={y} r="4" fill="var(--c)" stroke="#fff" strokeWidth="1.5" />
    : <circle cx={x} cy={y} r="2.4" fill="#b7cbd9" />
}
