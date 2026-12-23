import { expect, it } from 'vitest'
import { buildVocab, hints, isSlovak } from './vocab'

const vocab = buildVocab([
  { kind: 'match', pairs: [['dobrý deň', 'good day'], ['pes', 'dog'], ['dom', 'house']] },
  { kind: 'match', pairs: [['pes', 'hound']] },
  { kind: 'translate', from: 'sk', prompt: 'Kde je môj pes?', answers: ['Where is my dog?'] },
])

it('knows the first meaning of each word', () => {
  expect(vocab.meanings.get('pes')).toBe('dog')
})

it('gives hints for known words and phrases, ignoring punctuation and case', () => {
  expect(hints('Dobrý deň, kde je pes?', vocab)).toEqual([
    { text: 'Dobrý deň,', en: 'good day' }, { text: 'kde' }, { text: 'je' }, { text: 'pes?', en: 'dog' },
  ])
})

it('tells Slovak choices from English ones', () => {
  expect(isSlovak(['pes', 'dom', 'je'], vocab)).toBe(true)
  expect(isSlovak(['Where is Mrs Nováková?', 'my dog'], vocab)).toBe(false)
  expect(isSlovak(['-om', '-ou'], vocab)).toBe(false)
})
