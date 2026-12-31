// The rhythm of a lesson: which questions are tiring, in what order they come, and which mistakes come back.
import type { Exercise } from '../types'
import { normalize } from './check'

export type Group = 'match' | 'choice' | 'read' | 'listen' | 'speak' | 'write'
export const groupOf = (e: Exercise): Group => (e.kind === 'translate' ? (e.from === 'sk' ? 'read' : 'write') : e.kind)

/** The Slovak sentence of an exercise, or nothing when it has none. */
export function slovak(e: Exercise): string | undefined {
  switch (e.kind) {
    case 'translate': return e.from === 'sk' ? e.prompt : e.answers[0]
    case 'listen':
    case 'speak': return e.sk
  }
}

/** Building a Slovak sentence word by word, or any long sentence. The rest is done with a few taps. */
export const isTiring = (e: Exercise) => ['listen', 'write'].includes(groupOf(e)) || (slovak(e)?.length ?? 0) > 42

const EASE: Group[] = ['match', 'choice', 'read', 'listen', 'speak', 'write']

/**
 * The best order: tiring questions stand apart, no kind follows itself, a sentence is not given away by the question
 * before it, and the lesson opens and ends lightly. What breaks a rule costs points; the cheapest order of all wins.
 */
export function arrange(exercises: Exercise[], random = Math.random): Exercise[] {
  const n = exercises.length
  const items = exercises.map((e) => {
    const text = slovak(e)
    return { group: groupOf(e), tiring: isTiring(e), text: text && normalize(text), ease: EASE.indexOf(groupOf(e)), luck: Array.from({ length: n }, () => random() * 6) }
  })
  const next = (a: number, b: number) => {
    const [x, y] = [items[a], items[b]]
    return (x.tiring && y.tiring ? 100 : 0) + (x.group === y.group ? 90 : 0) + (x.text && x.text === y.text ? 60 : 0)
  }
  const place = (i: number, at: number) => {
    const { group, tiring, ease, luck } = items[i]
    if (at === 0) return luck[at] + (tiring || group === 'speak' ? 70 : 0)
    if (at === n - 1) return luck[at] + (tiring || group === 'speak' ? 40 : 0)
    return luck[at] + ease * (1 - at / n) // easy kinds rather early
  }
  // Cheapest way to go on from each set of questions already asked (as bits) and the last of them.
  const memo = new Map<number, { cost: number; pick: number }>()
  const best = (asked: number, last: number, at: number): { cost: number; pick: number } => {
    if (at === n) return { cost: 0, pick: -1 }
    const key = asked * (n + 1) + last + 1
    let found = memo.get(key)
    if (!found) {
      found = { cost: Infinity, pick: -1 }
      for (let i = 0; i < n; i++) {
        if (asked & (1 << i)) continue
        const cost = place(i, at) + (at ? next(last, i) : 0) + best(asked | (1 << i), i, at + 1).cost
        if (cost < found.cost) found = { cost, pick: i }
      }
      memo.set(key, found)
    }
    return found
  }
  const out: Exercise[] = []
  for (let asked = 0, last = -1; out.length < n;) {
    last = best(asked, last, out.length).pick
    asked |= 1 << last
    out.push(exercises[last])
  }
  return out
}

/** How many mistakes come back after the planned questions. */
export const ONCE_MORE = 3

/** Most useful to repeat first. Saying it comes last: it already had three tries. */
const WORTH: Group[] = ['write', 'listen', 'read', 'choice', 'match', 'speak']

/**
 * The mistakes for the "Once more" round: of different kinds if possible, no sentence twice and at most two tiring ones,
 * longest ago first. An easy one goes between two tiring ones. Words of the others come back in the Review tab.
 */
export function onceMore(mistakes: Exercise[]): Exercise[] {
  const rest = [...mistakes].sort((a, b) => WORTH.indexOf(groupOf(a)) - WORTH.indexOf(groupOf(b)))
  const out: Exercise[] = []
  while (out.length < ONCE_MORE && rest.length) {
    const other = rest.findIndex((e) => !out.some((o) => groupOf(o) === groupOf(e)))
    const [e] = rest.splice(Math.max(other, 0), 1)
    const same = (o: Exercise) => !!slovak(o) && normalize(slovak(o)!) === normalize(slovak(e) ?? '')
    if (!out.some(same) && !(isTiring(e) && out.filter(isTiring).length === 2)) out.push(e)
  }
  const found = mistakes.filter((e) => out.includes(e))
  const tiring = found.filter(isTiring)
  return tiring.length === 2 ? [tiring[0], ...found.filter((e) => !isTiring(e)), tiring[1]] : found
}
