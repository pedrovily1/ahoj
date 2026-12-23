// The words a lesson can lean on: hints, spare tiles, and telling Slovak from English.
import type { Exercise, Vocab } from '../types'
import { normalize } from './check'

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
  let score = 0
  for (const word of texts.flatMap(tokens)) score += Number(sk.has(word) || /[äčďĺľňôŕšťž]/.test(word)) - Number(en.has(word))
  return score > 0
}

/** Splits a Slovak sentence into tappable parts, longest known phrase first, with the meaning where it is known. */
export function hints(sentence: string, { meanings }: Vocab): { text: string; en?: string }[] {
  const words = sentence.split(/\s+/).filter(Boolean)
  const out: { text: string; en?: string }[] = []
  for (let i = 0; i < words.length;) {
    let size = Math.min(3, words.length - i)
    let en: string | undefined
    for (; size > 0; size--) {
      en = meanings.get(normalize(words.slice(i, i + size).join(' ')))
      if (en) break
    }
    out.push(en ? { text: words.slice(i, i + size).join(' '), en } : { text: words[i] })
    i += Math.max(size, 1)
  }
  return out
}
