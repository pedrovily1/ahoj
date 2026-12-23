import { expect, it } from 'vitest'
import type { Exercise } from '../types'
import { buildTiles } from './tiles'
import { buildVocab } from './vocab'

const sk = { kind: 'translate', from: 'en', prompt: 'Yes, yes!', answers: ['Áno, áno!', 'Hej'] } as const satisfies Exercise
const en = { kind: 'translate', from: 'sk', prompt: 'Dobrý deň', answers: ['Good day'] } as const satisfies Exercise
const listen = { kind: 'listen', sk: 'ÁNO dobrý večer', answers: ['ÁNO dobrý večer'] } as const satisfies Exercise
const lesson: Exercise[] = [
  sk, en, listen,
  { kind: 'match', pairs: [['pes', 'dog'], ['mačka', 'cat (female)']] },
  { kind: 'choice', prompt: '?', choices: ['unknown'], answer: 0 },
]

it('keeps repeated answer tiles, drops punctuation and filters Slovak distractors by normalized spelling', () => {
  const tiles = buildTiles(sk, lesson, undefined, () => 0)
  expect(tiles.slice(0, 2)).not.toEqual(['Áno', 'áno'])
  expect(tiles.sort()).toEqual(['Áno', 'áno', 'Dobrý', 'deň', 'večer', 'pes', 'mačka'].sort())
})

it('uses only available English words, without notes, and skips the current question', () => {
  expect(buildTiles(en, lesson).sort()).toEqual(['Good', 'day', 'Yes', 'dog', 'cat'].sort())
  expect(buildTiles(sk, [sk]).sort()).toEqual(['Áno', 'áno'].sort())
})

it('builds Slovak tiles for listening', () => {
  expect(buildTiles(listen, lesson).sort()).toEqual(['ÁNO', 'dobrý', 'večer', 'Hej', 'deň', 'pes', 'mačka'].sort())
})

it('caps distractors at five, taking lesson words before other known words', () => {
  expect(buildTiles(sk, [...lesson, { kind: 'listen', sk: 'Ako sa máš?', answers: ['Ako sa máš?'] }])).toHaveLength(7)
  const vocab = buildVocab([{ kind: 'match', pairs: [['a', '1'], ['b', '2'], ['c', '3'], ['d', '4'], ['e', '5'], ['f', '6']] }])
  const tiles = buildTiles(sk, [en], vocab)
  expect(tiles).toHaveLength(7)
  expect(tiles).toEqual(expect.arrayContaining(['Dobrý', 'deň']))
})
