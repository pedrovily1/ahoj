import { expect, it } from 'vitest'
import { checkAnswer, grade } from './check'

it('requires exact spelling in trophies while accepting normalized alternatives', () => {
  expect(grade('ano', ['Áno'], true).verdict).toBe('wrong')
  expect(grade('ÁNO!', ['Hej', 'Áno'], true).verdict).toBe('correct')
})

it.each([
  [' \t¡"DOBRÝ,   deň!"\n', 'Dobrý deň.'],
  ["¿What's\n that?", 'whats that'],
  ['I don’t think it’s „here“', "I don't think it's here"],
  ['Ďakujem'.normalize('NFD'), 'ďakujem'],
])('normalizes %s', (input, answer) => {
  expect(checkAnswer(input, [answer])).toBe('correct')
})

it.each([
  ['ANO', 'Áno'],
  ['ľúbim ťa', 'lubim ta'],
  ['Dakujem pekne!', 'Ďakujem pekne'],
  ['xkola', 'škola'],
  ['prosímx', 'prosím'],
  ['rosím', 'prosím'],
  ['ďakjem', 'ďakujem'],
  ['ďakuujem', 'ďakujem'],
  ['dobrá', 'dobrý'],
])('accepts %s with a spelling reminder', (input, answer) => {
  expect(checkAnswer(input, [answer])).toBe('typo')
})

it.each([
  ['ahoj', 'ahojx'],
  ['ahojx', 'ahoj'],
  ['les', 'pes'],
  ['ďakuejm', 'ďakujem'],
  ['pros', 'prosím'],
  ['prosxxx', 'prosím'],
  ['dakujam', 'ďakujem'],
  ['...', 'áno'],
  ['a-b', 'ab'],
])('rejects %s', (input, answer) => {
  expect(checkAnswer(input, [answer])).toBe('wrong')
})

it('prioritizes exact matches and shows the matching alternative for typos', () => {
  expect(checkAnswer('ano', ['áno', 'ano'])).toBe('correct')
  const answers = ['Ahoj', 'Dobrý deň']
  expect(grade('dobry den', answers)).toEqual({ verdict: 'typo', answer: 'Dobrý deň' })
  expect(grade('nie', answers)).toEqual({ verdict: 'wrong', answer: 'Ahoj' })
  expect(checkAnswer('nie', [])).toBe('wrong')
})
