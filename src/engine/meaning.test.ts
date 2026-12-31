import { expect, it } from 'vitest'
import { lookups } from './meaning'
import { buildVocab } from './vocab'

const { sk, en } = lookups(buildVocab([{ kind: 'match', pairs: [['pes', 'dog'], ['dobrý deň', 'good day'], ['mačka', 'cat']] }]))

it('looks a word up in both languages', () => {
  expect(sk('Pes')).toBe('dog')
  expect(sk('Dobrý deň!')).toBe('good day')
  expect(en('Dog')).toBe('pes')
  expect(sk('xyz')).toBeUndefined()
  expect(en('xyz')).toBeUndefined()
})

it('explains a phrase word by word', () => {
  expect(sk('pes mačka xyz')).toBe('pes = dog · mačka = cat')
})
