// The journey through one region: where everything stands along the way, and how the stork gets from stop to stop.
// Distances are in drawing units; x runs from the start of the region to its end, y is the height above the ground.
import { slotIds } from '../course'
import type { Land, PathNode, Section, Unit } from '../types'
import type { Pattern } from './stitch'

/** One flag or chest: a lesson slot. */
export interface Stop {
  slot: string
  node: PathNode
  unitIndex: number
  /** Counts the lessons of the unit from 1; a chest has the number of the lesson before it. */
  lesson: number
  pattern: Pattern
  x: number
  /** Where the stork stands at this stop. */
  stand: number
}

export interface Crossing {
  kind: 'river' | 'mountain'
  x: number
  end: number
  /** Rocks or ledges to jump on. */
  steps: { x: number; y: number }[]
}

export interface Stretch {
  unit: Unit
  index: number
  start: number
  end: number
  stops: Stop[]
  crossing?: Crossing
  /** The middle of the gate into the unit. */
  gate: number
}

export interface Way {
  width: number
  stretches: Stretch[]
  stops: Stop[]
}

const LEAD = 570
const TAIL = 230
/** Room for a tree between a river or mountain and the stork at the next flag. */
const SHORE = 125
const GAP = 180
/** Room for the gate between two units, and how far before the first flag it stands. */
const GATE = 190
const GATE_REACH = 255
const FLAG_REACH = 105
const CHEST_REACH = 95
/** The view centres a little ahead of the stork, so both it and its flag show. */
export const AHEAD = 60

const LESSONS: Pattern[] = ['tulip', 'heart', 'bird', 'diamond', 'fir']

const RIVER = { width: 400, steps: [60, 153, 246, 339].map((x) => ({ x, y: 6 })) }
const MOUNTAIN = { width: 452, steps: [[50, 44], [130, 96], [220, 150], [315, 92], [400, 42]].map(([x, y]) => ({ x, y })) }

/** Mountains to climb where the land is high, with a river in every third unit; rivers in the lowlands, and by turns in between. */
export const crossingKind = (land: Land, index: number): Crossing['kind'] =>
  (land === 'peaks' && index % 3 !== 2) || (land === 'hills' && index % 2 === 1) ? 'mountain' : 'river'

export function layOut(section: Section): Way {
  let x = LEAD
  const stretches = section.units.map((unit, index): Stretch => {
    const start = index === 0 ? 0 : x - GAP / 2
    if (index > 0) x += GATE
    const gate = x - GATE_REACH
    let lesson = 0
    let crossing: Crossing | undefined
    const stops = unit.nodes.flatMap((node) => slotIds(node).map((slot): Stop => {
      const chest = node.kind === 'chest'
      if (!chest) lesson += 1
      const pattern = node.kind === 'trophy' ? 'cup' : node.kind === 'review' ? 'star' : chest ? 'heart' : LESSONS[(lesson - 1) % LESSONS.length]
      const stop = { slot, node, unitIndex: index, lesson, pattern, x, stand: x - (chest ? CHEST_REACH : FLAG_REACH) }
      if (chest) {
        const kind = crossingKind(section.land, index)
        const { width, steps } = kind === 'river' ? RIVER : MOUNTAIN
        const from = x + 110
        crossing = { kind, x: from, end: from + width, steps: steps.map((s) => ({ x: from + s.x, y: s.y })) }
        x = from + width + SHORE + FLAG_REACH
      } else {
        x += GAP
      }
      return stop
    }))
    x += TAIL
    return { unit, index, start, end: x - GAP / 2, stops, crossing, gate }
  })
  return { width: x + 60, stretches, stops: stretches.flatMap((s) => s.stops) }
}

/** The stop nearest to the middle of the view. */
export function stopAt(stops: Stop[], middle: number): number {
  let best = 0
  stops.forEach((s, i) => {
    if (Math.abs(s.stand + AHEAD - middle) < Math.abs(stops[best].stand + AHEAD - middle)) best = i
  })
  return best
}

/** The unit whose first flag is nearest to a place on the way. */
export const knotAt = (way: Way, x: number) =>
  way.stretches.reduce((best, { stops, index }) => (Math.abs(stops[0].x - x) < Math.abs(way.stretches[best].stops[0].x - x) ? index : best), 0)

interface Leg { kind: 'walk' | 'hop' | 'glide' | 'land'; from: { x: number; y: number }; to: { x: number; y: number }; time: number }
export interface Pose { kind: 'stand' | Leg['kind']; x: number; y: number; done: number; x0: number }

const SPEED = 200
const HOP = 0.48
const LANDING = 0.1
/** From the top of a mountain the stork sails down, and touches the ground this far behind it. */
const GLIDE = 1.5
const TOUCHDOWN = 100

const hop = (from: Leg['from'], to: Leg['to'], kind: 'hop' | 'glide' = 'hop'): Leg[] =>
  [{ kind, from, to, time: kind === 'glide' ? GLIDE : HOP }, { kind: 'land', from: to, to, time: LANDING }]

/** A crouch and one jump on the spot. */
export const greeting = (x: number): Leg[] => {
  const at = { x, y: 0 }
  return [{ kind: 'land', from: at, to: at, time: 0.12 }, ...hop(at, at)]
}

/** The way forward from one place to another: on foot, with a jump from rock to rock, and down from a mountain on the wing. */
export function route(way: Way, from: number, to: number): Leg[] {
  const legs: Leg[] = []
  let at = { x: from, y: 0 }
  const go = (x: number) => {
    if (x <= at.x) return
    const next = { x, y: 0 }
    legs.push({ kind: 'walk', from: at, to: next, time: (x - at.x) / SPEED })
    at = next
  }
  for (const { crossing } of way.stretches) {
    if (!crossing || crossing.x < from || crossing.end > to) continue
    go(crossing.x - 26)
    const { kind, steps, end } = crossing
    const jump = (next: Leg['to'], how?: 'glide') => { legs.push(...hop(at, next, how)); at = next }
    if (kind === 'river') [...steps, { x: end + 26, y: 0 }].forEach((next) => jump(next))
    else {
      const top = steps.reduce((a, b) => (b.y > a.y ? b : a))
      steps.slice(0, steps.indexOf(top) + 1).forEach((next) => jump(next))
      jump({ x: end + TOUCHDOWN, y: 0 }, 'glide')
    }
  }
  go(to)
  return legs
}

export const lasts = (legs: Leg[]) => legs.reduce((sum, l) => sum + l.time, 0)

/** Where the stork is after `time` seconds on the way. */
export function poseAt(legs: Leg[], time: number): Pose {
  for (const { kind, from, to, time: length } of legs) {
    if (time < length) {
      const done = time / length
      if (kind === 'glide') {
        const along = 1 - (1 - done) ** 1.3
        const sink = along * along * (3 - 2 * along)
        return { kind, x: from.x + (to.x - from.x) * along, y: from.y + (to.y - from.y) * sink + 104 * along * (1 - along), done, x0: from.x }
      }
      const jump = kind === 'hop' ? 4 * (46 + Math.abs(to.y - from.y) * 0.25) * done * (1 - done) : 0
      return { kind, x: from.x + (to.x - from.x) * done, y: from.y + (to.y - from.y) * done + jump, done, x0: from.x }
    }
    time -= length
  }
  const { x, y } = legs.at(-1)?.to ?? { x: 0, y: 0 }
  return { kind: 'stand', x, y, done: 1, x0: x }
}
