import { beforeAll, expect, it, vi } from 'vitest'
import { loadUnit, sections } from '../content'
import { unitPool } from '../course'
import { sentenceHints } from './align'
import { buildTiles } from './tiles'

const pairs = (text: string, side: 'en' | 'sk', translation: string) => {
  const seen = new Set<string>()
  for (const part of sentenceHints(text, side, translation)) if (part.of) seen.add(`${part.of} = ${part.sk ?? part.en}`)
  return [...seen]
}
let units: Awaited<ReturnType<typeof loadUnit>>[]
beforeAll(async () => { units = await Promise.all(sections.flatMap((s) => s.units).map((u) => loadUnit(u.id))) })

it('leads each word to the words of the answer', () => {
  expect(pairs('My flat is small.', 'en', 'Môj byt je malý.')).toEqual(['My = Môj', 'flat = byt', 'is = je', 'small = malý'])
  expect(pairs('I have a new book.', 'en', 'Mám novú knihu.')).toEqual(['I have = Mám', 'new = novú', 'book = knihu'])
  expect(pairs('Máte súrodencov?', 'sk', 'Do you have siblings?')).toEqual(['Máte = Do you have', 'súrodencov = siblings'])
  expect(pairs('Mal by som ísť domov.', 'sk', 'I should go home.')).toEqual(['Mal by som = I should', 'ísť = go', 'domov = home'])
})

it('keeps a set phrase together', () => {
  expect(pairs('Nice to meet you.', 'en', 'Teší ma.')).toEqual(['Nice to meet you = Teší ma'])
  expect(pairs('Nice to meet you, I am Eva.', 'en', 'Teší ma, som Eva.')).toEqual(['Nice to meet you = Teší ma', 'I am = som', 'Eva = Eva'])
  expect(pairs('How are you?', 'en', 'Ako sa máš?')).toEqual(['How are you = Ako sa máš'])
})

it('gives every word of every sentence something, from the tiles where the answer has it', () => {
  const nothing = new Set<string>(), elsewhere = new Set<string>()
  for (const e of units.flatMap(unitPool)) {
    if (e.kind !== 'translate') continue
    const tiles = new Set(buildTiles(e, [e]))
    for (const part of sentenceHints(e.prompt, e.from, e.answers[0])) {
      const shown = part.sk ?? part.en
      if (!shown && /\p{L}/u.test(part.text) && !/^\d/.test(part.text)) nothing.add(part.text)
      if (!part.of || !shown) continue
      for (const word of shown.split(' ')) if (word !== '…' && !tiles.has(word)) elsewhere.add(`${word}: ${e.prompt}`)
    }
  }
  expect([...elsewhere]).toEqual([])
  expect([...nothing]).toEqual([])
})

// The journey asks for words before the first unit, and the dictionary with it, has been downloaded.
it('finds words that were asked for before the dictionary was there', async () => {
  vi.resetModules()
  const english = await import('./english')
  expect(english.slovakFor('nice')).toBeUndefined()
  await (await import('../content')).loadUnit('s1u1')
  expect(english.slovakFor('nice')).toBe('milý')
})
