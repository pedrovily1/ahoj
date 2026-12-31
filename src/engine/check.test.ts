import { expect, it } from 'vitest'
import { checkAnswer, compare, grade } from './check'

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

it.each([
  ['Môj počitač je nový', 'Môj počítač je nový.', 'Only the accents are different.', 'ok near ok ok', 'ok near ok ok'],
  ['Môj pocitax je nový', 'Môj pocitac je nový', 'Only the spelling is different.', 'ok near ok ok', 'ok near ok ok'],
  ['nový je môj byt', 'Môj byt je nový.', 'The right words, in another order.', 'moved moved ok ok', 'ok ok moved moved'],
  ['Môj je malý', 'Môj byt je malý.', 'One word is missing.', 'ok ok ok', 'ok off ok ok'],
  ['Môj nový byt je malý', 'Môj byt je malý.', 'One word too many.', 'ok off ok ok ok', 'ok ok ok ok'],
  ['Môj stôl je veľký', 'Môj stôl je malý.', 'One word is different.', 'ok ok ok off', 'ok ok ok off'],
  ['my old and red car', 'my new blue car', '2 of 4 words are right.', 'ok off off off ok', 'ok off off ok'],
  ['chlapec telefón', 'To je môj syn.', '', 'off off', 'off off off off'],
  ['áno', 'Áno – dobre', 'One word is missing.', 'ok', 'ok ok off'],
])('compares %s with %s', (given, answer, note, left, right) => {
  const result = compare(given, answer)
  expect(result.note).toBe(note)
  if (note !== 'The right words, in another order.') expect(result).toMatchObject({ given: left.split(' '), answer: right.split(' ') })
  else expect(result.answer).toContain('moved')
})

it('corrects towards the accepted answer nearest to what was written', () => {
  expect(grade('I am from blue Slovakia', ['We come from Slovakia', 'I am from Slovakia'])).toEqual({ verdict: 'wrong', answer: 'I am from Slovakia' })
})
