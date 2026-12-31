// Which message to send: Recovering Difference Softmax (Yancey & Settles, 2020) with this phone's own results.
import type { Category, Message } from './messages'

export interface Sent {
  at: number // when it was shown
  id: number
  slot: string // the time of day it was meant for
  could: Category[] // its own category, then the others that could have been sent
}

export const HOUR = 3600000
export const DAY = 24 * HOUR
/** A reminder worked when a lesson was finished within 2 hours. */
export const SUCCESS = 2 * HOUR
export const COOLDOWN_DAYS = 14
export const EXPLORE = 0.15
/** How strong a category is again, by days since it was last sent. */
const RECOVERY: [days: number, weight: number][] = [[0, 0], [1, 0.1], [2, 0.25], [3, 0.45], [5, 0.7], [7, 0.85], [14, 1]]
const TEMPERATURE = 0.15

export function recovery(days: number) {
  let weight = 0
  for (const [from, w] of RECOVERY) if (days >= from) weight = w
  return weight
}

export const worked = (sent: Sent, lessons: number[]) => lessons.some((t) => t >= sent.at && t <= sent.at + SUCCESS)

/**
 * How much better this choice does than the others that could have been sent at those moments. Comparing it only with
 * those keeps a message from looking good just because it goes out when the learner would have practised anyway.
 */
export function advantage(history: Sent[], lessons: number[], chosen: (s: Sent) => boolean, eligible: (s: Sent) => boolean) {
  const with_ = history.filter(chosen)
  const without = history.filter((s) => eligible(s) && !chosen(s))
  const rate = (list: Sent[]) => (list.length ? list.filter((s) => worked(s, lessons)).length / list.length : 0)
  if (!with_.length || !without.length) return 0
  const trust = Math.min(with_.length, without.length)
  return (rate(with_) - rate(without)) * (trust / (trust + 5)) // a few results prove little
}

export function pickWeighted<T>(items: T[], weight: (item: T) => number, random: () => number): T | undefined {
  const weights = items.map(weight)
  let at = random() * weights.reduce((a, b) => a + b, 0)
  return items.find((_, i) => (at -= weights[i]) < 0) ?? items.findLast((_, i) => weights[i] > 0)
}

const calendarDays = (from: number, to: number) => {
  const midnight = (t: number) => new Date(t).setHours(0, 0, 0, 0)
  return Math.round((midnight(to) - midnight(from)) / DAY)
}

export interface Choice { message: Message; could: Category[] }

/** `pool` holds only messages that are true and wanted at that moment. */
export function choose(pool: Message[], at: number, history: Sent[], lessons: number[], random = Math.random): Choice | null {
  if (!pool.length) return null
  const last = new Map<number, number>()
  for (const s of history) last.set(s.id, Math.max(s.at, last.get(s.id) ?? 0))
  const daysSince = (id: number) => (last.has(id) ? calendarDays(last.get(id)!, at) : Infinity)

  let fresh = pool.filter((m) => daysSince(m.id) >= COOLDOWN_DAYS)
  // All sent lately: rather the oldest again than nothing.
  if (!fresh.length) {
    const oldest = Math.max(...pool.map((m) => daysSince(m.id)))
    fresh = pool.filter((m) => daysSince(m.id) === oldest)
  }
  const lastOf = (c: Category) => Math.max(...history.filter((s) => s.could[0] === c).map((s) => s.at), 0)
  const could = [...new Set(fresh.map((m) => m.category))]
  const rested = could.map((c) => ({ c, rest: recovery(lastOf(c) ? calendarDays(lastOf(c), at) : Infinity) }))
  const awake = rested.some((r) => r.rest > 0) ? rested.filter((r) => r.rest > 0) : rested.map((r) => ({ ...r, rest: 1 }))

  const explore = random() < EXPLORE
  const category = pickWeighted(awake, ({ c, rest }) => (explore ? 1
    : rest * Math.exp(advantage(history, lessons, (s) => s.could[0] === c, (s) => s.could.includes(c)) / TEMPERATURE)), random)!.c
  const message = pickWeighted(fresh.filter((m) => m.category === category), (m) => (explore ? 1
    : Math.exp(advantage(history, lessons, (s) => s.id === m.id, (s) => s.could[0] === category) / TEMPERATURE)), random)!
  // Its own category goes first, so the history needs no second field for it.
  return { message, could: [category, ...could.filter((c) => c !== category)] }
}
