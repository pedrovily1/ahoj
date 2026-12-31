// The words a lesson can lean on: hints, spare tiles, and telling Slovak from English.
import { meaningOf } from '../content'
import type { Exercise, Vocab } from '../types'
import { normalize } from './check'
import { slovakFor } from './english'

export const tokens = (text: string) => normalize(text).split(' ').filter(Boolean)

/** `exercises` nearest first: the first meaning found for a word wins. */
export function buildVocab(exercises: Exercise[]): Vocab {
  const vocab: Vocab = { meanings: new Map(), sk: new Set(), en: new Set() }
  const add = (set: Set<string>, text: string) => { for (const word of tokens(text)) set.add(word) }
  for (const e of exercises) {
    switch (e.kind) {
      case 'match':
        for (const [sk, en] of e.pairs) {
          const key = normalize(sk)
          if (!vocab.meanings.has(key)) vocab.meanings.set(key, en)
          add(vocab.sk, sk)
          add(vocab.en, en)
        }
        break
      case 'translate':
        add(e.from === 'sk' ? vocab.sk : vocab.en, e.prompt)
        for (const a of e.answers) add(e.from === 'sk' ? vocab.en : vocab.sk, a)
        break
      case 'listen': add(vocab.sk, e.sk)
    }
  }
  return vocab
}

/** Choices carry no language tag, so go by their words. Unknown words and bare endings ("-om") count as not Slovak. */
export function isSlovak(texts: string[], { sk, en }: Vocab): boolean {
  const words = texts.flatMap(tokens)
  if (allSlovak(words)) return true
  let score = 0
  for (const word of words) score += Number(sk.has(word) || /[äčďĺľňôŕšťž]/.test(word)) - Number(en.has(word))
  return score > 0
}

/** A piece of text on screen. With `en` it is a Slovak word that can be tapped, with `sk` an English one, `of` which phrase and `group` it belongs to; `plain` text brings its own spaces; `mark` points out what the learner had wrong. */
export interface Hint { text: string; en?: string; sk?: string; of?: string; group?: number; plain?: boolean; mark?: boolean }

/** Marks the parts that hold a word whose place in the sentence is in `at`. */
export function markParts(parts: Hint[], at: (word: number) => boolean): Hint[] {
  let word = 0
  return parts.map((part) => {
    const from = word
    word += part.text.split(' ').length
    return { ...part, mark: Array.from({ length: word - from }, (_, i) => from + i).some(at) }
  })
}

/** A word as the dictionary has it. Hyphens stay, so an ending such as "-om" is not taken for a word. */
const bare = (word: string) => normalize(word).replace(/^[^\p{L}\d-]+|[^\p{L}\d-]+$/gu, '')
const hasLetters = (text: string) => /\p{L}/u.test(text)

/** Words of both languages. Alone they don't make a text Slovak. */
const BOTH = new Set(('a by do list more most my no on so ten to ' +
  'email euro experiment festival film hotel internet menu minister moment opera park test').split(' '))
/** Every word is in the course dictionary, and not only because English has the same word. */
function allSlovak(texts: string[]) {
  const words = texts.filter(hasLetters).map(bare)
  return words.every(meaningOf) && !words.every((w) => BOTH.has(w))
}

/** Splits a Slovak sentence into tappable parts, longest phrase from this lesson first, then word by word. */
export function hints(sentence: string, vocab?: Vocab): Hint[] {
  const words = sentence.split(/\s+/).filter(Boolean)
  const out: Hint[] = []
  for (let i = 0; i < words.length;) {
    let size = Math.min(3, words.length - i)
    let en: string | undefined
    for (; size > 0; size--) {
      en = vocab?.meanings.get(normalize(words.slice(i, i + size).join(' ')))
      if (en) break
    }
    en ??= meaningOf(bare(words[i]))
    size = Math.max(size, 1)
    const text = words.slice(i, i + size).join(' ')
    out.push(en ? { text, en } : { text })
    i += size
  }
  return out
}

/** English text with Slovak in it, such as 'Complete: "Kde je ___?" (Where is the shop?)'. A tap turns each word into the other language. */
export function mixedHints(text: string, vocab?: Vocab, answers?: string[]): Hint[] {
  const known = (word: string) => vocab?.meanings.get(bare(word)) ?? meaningOf(bare(word))
  // Quotes, brackets, slashes, colons and sentence ends keep the two languages apart.
  return text.split(/(["“”„()/]|:\s|(?<=[.?!])\s)/).flatMap((piece): Hint[] => {
    if (allSlovak(piece.split(/\s+/))) {
      const [, before, , after] = piece.match(/^(\s*)([\s\S]*?)(\s*)$/)!
      return [{ text: before, plain: true }, ...hints(piece, vocab), { text: after, plain: true }]
    }
    return piece.split(/(\s+)/).map((word) => {
      const en = hasLetters(word) && !BOTH.has(bare(word)) ? known(word) : undefined
      // Eva and Bratislava are the same in English, so there is nothing to look up.
      return en && bare(en.split(' ')[0]) !== bare(word) ? { text: word, en } : { text: word, plain: true, sk: slovakFor(word, answers) }
    })
  })
}
