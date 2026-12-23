import type { Exercise } from '../types'
import { normalize } from './check'
import { shuffle } from './session'

type Translation = Extract<Exercise, { kind: 'translate' }>

function words(text: string) {
  return text.trim().split(/\s+/).filter(Boolean)
}

export function buildTiles(current: Translation, exercises: Exercise[], random = Math.random) {
  const answer = words(current.answers[0])
  const seen = new Set(answer.map(normalize))
  const extras: string[] = []
  const slovak = current.from === 'en'
  for (const exercise of exercises) {
    if (exercise === current) continue
    let phrases: string[]
    switch (exercise.kind) {
      case 'choice': continue // Choices have no language tag.
      case 'listen': phrases = slovak ? [exercise.sk] : []; break
      case 'match': phrases = exercise.pairs.map(pair => pair[slovak ? 0 : 1]); break
      case 'translate': phrases = exercise.from === current.from ? exercise.answers : [exercise.prompt]
    }
    for (const word of phrases.flatMap(words)) {
      const key = normalize(word)
      if (!key || seen.has(key)) continue
      seen.add(key)
      extras.push(word)
    }
  }
  return shuffle([...answer, ...shuffle(extras, random).slice(0, 5)], random)
}
