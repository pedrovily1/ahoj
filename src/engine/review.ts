// Smart review: which words a lesson practised, and which exercises bring words back.
import type { Exercise, LessonResult, Progress, Word } from '../types'
import { normalize } from './check'
import { isTiring, slovak } from './pace'
import { shuffle } from './shuffle'
import { isSlovak, tokens } from './vocab'

export const REVIEW_WORDS = 12
/** How many words in a unit's own review may come from what is due. */
const DUE_IN_UNIT = 6
const SENTENCES = 5
const TIRING = 3
const ROUND = 4

/** The words that exercises teach: the Slovak side of their pairs. The first meaning found wins. */
export function wordsOf(exercises: Exercise[]): Word[] {
  const words = new Map<string, Word>()
  for (const e of exercises) {
    if (e.kind !== 'match') continue
    for (const [sk, en] of e.pairs) {
      const key = normalize(sk)
      if (!words.has(key)) words.set(key, { key, sk, en })
    }
  }
  return [...words.values()]
}

/** Every run of up to four words in a sentence, to look up words and phrases in it. */
function spans(sentence: string): Set<string> {
  const words = tokens(sentence)
  return new Set(words.flatMap((_, i) => [1, 2, 3, 4].map((n) => words.slice(i, i + n).join(' '))))
}

/**
 * Which words one answered exercise practised, and whether each was right. Pairs count one by one. A right sentence
 * counts for every known word in it; a wrong one only against the least known, because the others are probably not why.
 */
export function practised(
  e: Exercise, right: boolean, missed: string[],
  { plans, taught, vocab }: { plans: Progress['words']; taught: Set<string>; vocab: Parameters<typeof isSlovak>[1] },
): LessonResult['words'] {
  if (e.kind === 'match') return Object.fromEntries(wordsOf([e]).map(({ key }) => [key, !missed.includes(key)]))
  const sentence = e.kind === 'choice' ? (isSlovak(e.choices, vocab) ? e.choices[e.answer] : undefined) : slovak(e)
  const known = [...spans(sentence ?? '')].filter((key) => key in plans || taught.has(key))
  if (right) return Object.fromEntries(known.map((key) => [key, true]))
  const step = (key: string) => plans[key]?.step ?? -1
  const lowest = Math.min(...known.map(step))
  return Object.fromEntries(known.filter((key) => step(key) === lowest).map((key) => [key, false]))
}

/** The words for a unit's own review: some that are due, then this unit's words, least known first. */
export function unitTargets(unitWords: Word[], known: Word[], plans: Progress['words'], due: string[]): Word[] {
  const waiting = due.flatMap((key) => known.find((w) => w.key === key) ?? []).slice(0, DUE_IN_UNIT)
  const step = (w: Word) => plans[w.key]?.step ?? -1
  const own = unitWords.filter((w) => !waiting.includes(w) && !waiting.some((x) => x.key === w.key))
  return [...waiting, ...own.sort((a, b) => step(a) - step(b))].slice(0, REVIEW_WORDS)
}

/** Match rounds with every target word in them, filled up with `others`. No round has two words of the same meaning. */
function rounds(targets: Word[], others: Word[], random: () => number): Exercise[] {
  const out: Word[][] = []
  const fits = (round: Word[], w: Word) =>
    round.length < ROUND && !round.some((x) => x.key === w.key || normalize(x.en) === normalize(w.en))
  for (const w of targets) {
    const round = out.find((r) => fits(r, w))
    if (round) round.push(w)
    else out.push([w])
  }
  const spare = shuffle(others.filter((o) => !targets.some((t) => t.key === o.key)), random)
  for (const round of out) {
    while (round.length < ROUND) {
      const at = spare.findIndex((w) => fits(round, w))
      if (at < 0) break
      round.push(...spare.splice(at, 1))
    }
  }
  return out.map((round) => ({ kind: 'match', pairs: round.map((w): [string, string] => [w.sk, w.en]) }))
}

/**
 * Brings the target words back: each one in a match round, and up to five sentences that use as many as possible, only
 * three of them tiring. Never more than `most` exercises.
 */
export function reviewExercises(targets: Word[], others: Word[], pool: Exercise[], random = Math.random, most = Infinity): Exercise[] {
  const matching = rounds(targets, others, random).slice(0, most)
  const wanted = new Set(targets.map((w) => w.key))
  const sentences = shuffle(pool, random).flatMap((e) => {
    const text = slovak(e)
    // Writing Slovak helps most, then hearing it.
    const effort = e.kind === 'translate' ? (e.from === 'en' ? 0.2 : 0) : 0.1
    return text ? [{ e, text: normalize(text), keys: [...spans(text)].filter((key) => wanted.has(key)), effort }] : []
  }).filter((s) => s.keys.length)
  const chosen: typeof sentences = []
  while (chosen.length < Math.min(SENTENCES, most - matching.length)) {
    const enough = chosen.filter((s) => isTiring(s.e)).length >= TIRING
    const gain = (s: typeof sentences[number]) => {
      const fresh = s.keys.filter((key) => wanted.has(key)).length
      return fresh && !(enough && isTiring(s.e)) && !chosen.some((c) => c.text === s.text) ? fresh + s.effort : 0
    }
    const best = sentences.reduce<typeof sentences[number] | undefined>((a, b) => (gain(b) > (a ? gain(a) : 0) ? b : a), undefined)
    if (!best) break
    chosen.push(best)
    for (const key of best.keys) wanted.delete(key)
  }
  return [...matching, ...chosen.map((s) => s.e)]
}
