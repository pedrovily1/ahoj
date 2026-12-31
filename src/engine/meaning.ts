// What a card or tile means, for the line under the answers.
import type { Vocab } from '../types'
import { normalize } from './check'
import { slovakFor } from './english'
import { hints } from './vocab'

export type Lookup = (text: string) => string | undefined

/** One lookup for each language a word can be in. A phrase nobody listed is explained word by word. */
export function lookups(vocab: Vocab, answers: string[] = []): { sk: Lookup; en: Lookup } {
  return {
    sk(text) {
      const parts = hints(text, vocab)
      if (parts.length === 1) return parts[0].en
      return parts.flatMap(({ text: word, en }) => (en ? `${normalize(word)} = ${en}` : [])).join(' · ') || undefined
    },
    en(text) {
      const key = normalize(text)
      for (const [sk, en] of vocab.meanings) if (normalize(en) === key) return sk
      const words = text.split(/\s+/).filter(Boolean)
      if (words.length === 1) return slovakFor(text, answers) ?? hints(text, vocab)[0]?.en
      return words.flatMap((word) => { const sk = slovakFor(word, answers); return sk && !sk.startsWith('(') ? `${normalize(word)} = ${sk}` : [] }).join(' · ') || undefined
    },
  }
}
