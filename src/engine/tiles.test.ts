import { expect, it } from 'vitest'
import type { Exercise } from '../types'
import { buildTiles } from './tiles'

const sk = { kind: 'translate', from: 'en', prompt: 'Yes, yes!', answers: ['Áno, áno!', 'Hej'] } as const satisfies Exercise
const en = { kind: 'translate', from: 'sk', prompt: 'Dobrý deň', answers: ['Good day'] } as const satisfies Exercise
const lesson: Exercise[] = [
  sk, en,
  { kind: 'listen', sk: 'ÁNO dobrý večer', answers: ['ÁNO dobrý večer'] },
  { kind: 'match', pairs: [['pes', 'dog'], ['mačka', 'cat']] },
  { kind: 'choice', prompt: '?', choices: ['unknown'], answer: 0 },
]

it('keeps repeated answer tiles and filters Slovak distractors by normalized spelling', () => {
  const tiles = buildTiles(sk, lesson, () => 0)
  expect(tiles.slice(0, 2)).not.toEqual(sk.answers[0].split(' '))
  expect(tiles.sort()).toEqual(['Áno,', 'áno!', 'Dobrý', 'deň', 'večer', 'pes', 'mačka'].sort())
})

it('uses only available English words and skips the current question', () => {
  expect(buildTiles(en, lesson).sort()).toEqual(['Good', 'day', 'Yes,', 'dog', 'cat'].sort())
  expect(buildTiles(sk, [sk]).sort()).toEqual(['Áno,', 'áno!'].sort())
})

it('caps distractors at five', () => {
  expect(buildTiles(sk, [...lesson, { kind: 'listen', sk: 'Ako sa máš?', answers: ['Ako sa máš?'] }])).toHaveLength(7)
})
