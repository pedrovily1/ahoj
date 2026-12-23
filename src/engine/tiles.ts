import type { Exercise, Vocab } from '../types'
import { normalize } from './check'
import { shuffle } from './session'

type Written = Extract<Exercise, { kind: 'translate' | 'listen' }>

/** Words without punctuation or notes such as "(formal)". */
function words(text: string) {
  return text.replace(/\([^)]*\)/g, ' ').replace(/[.,!?…"„“]/g, '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w))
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
