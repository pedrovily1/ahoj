import { expect, it } from 'vitest'
import { dictionary, loadUnit, sections } from '../content'
import { unitPool } from '../course'
import { englishHints, slovakFor } from './english'
import { mixedHints } from './vocab'

const units = await Promise.all(sections.flatMap((s) => s.units).map((u) => loadUnit(u.id)))

it('finds the form the sentence uses', () => {
  const words = (en: string, sk: string) => englishHints(en, [sk]).map((part) => part.sk)
  expect(words('My flat is small.', 'Môj byt je malý.')).toEqual(['môj', 'byt', 'je', 'malý'])
  expect(words('I have a new book.', 'Mám novú knihu.')).toEqual(['ja', 'mám', '(Slovak has no word for “a”)', 'novú', 'knihu'])
})

it('falls back on the dictionary form, also for endings and contractions', () => {
  expect(slovakFor('small')).toBe('malý')
  expect(slovakFor('Sitting')).toBe('sedieť')
  expect(slovakFor('I’m')).toBe('ja som')
  expect(slovakFor('Monday')).toBe('pondelok')
  expect(slovakFor('Slovakia')).toBe('Slovensko')
  expect(slovakFor('...')).toBeUndefined()
})

it('knows every English word in the sentences of the course', () => {
  const missing = new Set<string>()
  const check = (en: string, answers: string[]) => {
    for (const { text, sk, en: meaning } of englishHints(en, answers)) if (!sk && !meaning && /\p{L}/u.test(text) && !/^\d/.test(text)) missing.add(text)
  }
  for (const e of units.flatMap(unitPool)) {
    if (e.kind === 'translate' && e.from === 'en') check(e.prompt, e.answers)
    if (e.kind === 'translate' && e.from === 'sk') for (const answer of e.answers) check(answer, [e.prompt])
    if (e.kind === 'speak') check(e.en, [e.sk])
    // Endings, letters and Slovak words quoted in a question have no translation of their own.
    if (e.kind === 'choice') for (const part of mixedHints(e.prompt, undefined, e.choices)) if (!part.en && !part.sk && /\p{L}{3}/u.test(part.text) && !dictionary()[part.text.toLowerCase().replace(/[^\p{L}]/gu, '')]) missing.add(part.text)
  }
  expect([...missing]).toEqual([])
})
