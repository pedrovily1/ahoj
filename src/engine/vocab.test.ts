import { beforeAll, expect, it } from 'vitest'
import { loadUnit } from '../content'
import { buildVocab, hints, isSlovak, mixedHints, markParts } from './vocab'

beforeAll(() => loadUnit('s1u1')) // brings the dictionary

const vocab = buildVocab([
  { kind: 'match', pairs: [['dobrý deň', 'good day'], ['pes', 'dog'], ['dom', 'house']] },
  { kind: 'match', pairs: [['pes', 'hound']] },
  { kind: 'translate', from: 'sk', prompt: 'Kde je môj pes?', answers: ['Where is my dog?'] },
])

it('knows the first meaning of each word', () => {
  expect(vocab.meanings.get('pes')).toBe('dog')
})

it('gives hints from the lesson first, then from the dictionary, ignoring punctuation and case', () => {
  expect(hints('Dobrý deň, kde je pes?', vocab)).toEqual([
    { text: 'Dobrý deň,', en: 'good day' }, { text: 'kde', en: 'where' }, { text: 'je', en: 'is, eats' }, { text: 'pes?', en: 'dog' },
  ])
})

it('tells Slovak choices from English ones', () => {
  expect(isSlovak(['pes', 'dom', 'je'], vocab)).toBe(true)
  expect(isSlovak(['Where is Mrs Nováková?', 'my dog'], vocab)).toBe(false)
  expect(isSlovak(['-om', '-ou'], vocab)).toBe(false)
  expect(isSlovak(['parku', 'park', 'parkom'], vocab)).toBe(true) // no accents, and not in this lesson
  expect(isSlovak(['a', 'on', 'to'], vocab)).toBe(false) // words of both languages
})

it('finds the Slovak in English text', () => {
  const tappable = (text: string) => mixedHints(text, vocab).filter((h) => h.en).map((h) => h.text)
  expect(tappable('Complete: "Kde je ___ park?" (Where is the park?)')).toEqual(['Kde', 'je', 'park?'])
  expect(tappable('Put nie in front of the verb: a man on a hill.')).toEqual(['nie'])
  expect(tappable('Endings such as -om and -ou.')).toEqual([])
  expect(tappable('Do you want to go to the park?')).toEqual([])
  expect(tappable('Eva lives in Bratislava.')).toEqual([])
})

it('marks the part that holds a wrong word, also inside a phrase', () => {
  const parts = [{ text: 'To je', en: 'This is' }, { text: 'malý', en: 'small' }, { text: 'stôl.' }]
  expect(markParts(parts, (word) => word === 1).map((p) => p.mark)).toEqual([true, false, false])
  expect(markParts(parts, (word) => word === 3).map((p) => p.mark)).toEqual([false, false, true])
})
