import type { Exercise, Vocab } from '../types'
import { normalize } from './check'
import { shuffle } from './shuffle'

type Written = Extract<Exercise, { kind: 'translate' | 'listen' }>

/** Words without punctuation or notes such as "(formal)". */
function words(text: string) {
  return text.replace(/\([^)]*\)/g, ' ').replace(/[.,!?…"„“]/g, '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w))
}

/** A hint: the learner's answer up to its first mistake, with the next right word added. */
export function nudge(value: string, answers: string[]): string[] {
  const given = words(value).map(normalize)
  const start = (answer: string[]) => {
    const at = answer.findIndex((word, i) => normalize(word) !== given[i])
    return at < 0 ? answer.length : at
  }
  const target = answers.map(words).reduce((a, b) => (start(b) > start(a) ? b : a))
  return target.slice(0, start(target) + 1)
}

/** Word tiles for the canonical answer, plus up to five others from the lesson, topped up from known words. */
export function buildTiles(current: Written, exercises: Exercise[], vocab?: Vocab, random = Math.random) {
  const answer = words(current.answers[0])
  const seen = new Set(answer.map(normalize))
  const slovak = current.kind === 'listen' || current.from === 'en'

  function unused(texts: string[]) {
    const out: string[] = []
    for (const word of texts.flatMap(words)) {
      const key = normalize(word)
      if (seen.has(key)) continue
      seen.add(key)
      out.push(word)
    }
    return shuffle(out, random)
  }

  const fromLesson = unused(exercises.flatMap((e) => {
    if (e === current) return []
    switch (e.kind) {
      case 'choice': return [] // Choices have no language tag.
      case 'listen': return slovak ? [e.sk] : []
      case 'speak': return [slovak ? e.sk : e.en]
      case 'match': return e.pairs.map((pair) => pair[slovak ? 0 : 1])
      case 'translate': return (e.from === 'en') === slovak ? e.answers : [e.prompt]
    }
  }))
  const known = vocab ? unused([...(slovak ? vocab.meanings.keys() : vocab.meanings.values())]) : []
  return shuffle([...answer, ...[...fromLesson, ...known].slice(0, 5)], random)
}

/** The same tiles with `tile` at another place in the row. */
export function moveTile(order: number[], tile: number, place: number): number[] {
  const rest = order.filter((i) => i !== tile)
  const at = Math.min(Math.max(place, 0), rest.length)
  return [...rest.slice(0, at), tile, ...rest.slice(at)]
}

export interface Box { left: number; top: number; width: number; height: number }

/** Where a tile dropped at x, y goes among the others: after every tile of the rows above, and those of its own row whose middle it has passed. */
export function placeAt(others: Box[], x: number, y: number): number {
  const rows = others.map((b) => b.top)
  // Above or below all rows counts as the first or the last one.
  const row = Math.max(rows[0], ...rows.filter((top) => top <= y))
  return others.filter((b) => b.top < row || (b.top === row && b.left + b.width / 2 < x)).length
}
