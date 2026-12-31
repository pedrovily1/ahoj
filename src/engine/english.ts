// English to Slovak: what a learner sees after tapping an English word.
import { dictionary } from '../content'
import { always, inSlovak } from '../content/english'
import { normalize } from './check'
import type { Hint } from './vocab'

export const clean = (word: string) => normalize(word).replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')

const WHO = /^(i|you|he|she|it|we|they)( |$)/
/** The words a meaning stands for. "To go (on foot), walk": go, walk. "He, she wants": wants. */
export function senses(meaning: string) {
  const parts = meaning.replace(/\([^)]*\)/g, '').split(/[,;/]/).map((part) => clean(part.trim().replace(/^(to|an?|the) /i, '')))
  const verb = parts.some((part) => WHO.test(part) && part.includes(' '))
  return verb ? parts.map((part) => part.replace(WHO, '')).filter(Boolean) : parts
}

/** "Reading", "read" and "reads" are one word to look up. */
export function* bases(word: string) {
  yield word
  for (const [end, instead] of [['ies', ['y']], ['ied', ['y']], ['es', ['', 'e']], ['s', ['']], ['ing', ['', 'e']], ['ed', ['', 'e']], ['ly', ['']]] as const) {
    if (!word.endsWith(end) || word.length < end.length + (end.length > 1 ? 3 : 2)) continue
    const stem = word.slice(0, -end.length)
    for (const add of instead) yield stem + add
    if (/([^aeiou])\1$/.test(stem)) yield stem.slice(0, -1) // sitting: sit
  }
}

/** The form a dictionary would list: malý rather than malého, ísť rather than choďte. */
const plainness = (sk: string) => (/(ý|ť)$/.test(sk) ? 0 : 10) + sk.length

let reverse = new Map<string, string>()
let from: Record<string, string> | undefined // the dictionary it was made of: empty until the first unit has been loaded
function bySense() {
  const words = dictionary()
  if (from === words) return reverse
  from = words
  reverse = new Map()
  for (const [sk, en] of Object.entries(words)) {
    for (const sense of senses(en)) {
      const known = reverse.get(sense)
      if (sense && (!known || plainness(sk) < plainness(known))) reverse.set(sense, sk)
    }
  }
  return reverse
}

/** Slovak writes names, places and nationalities with a capital, but not days, months, languages or adjectives. */
const small = /^(\p{Ll}*(ý|á|é|í|íz\p{L}+|ého|ej|ú|om|ým|ých|ky|čina|činu|čine)|pondel\p{L}*|utor\p{L}*|stred\p{L}*|štvrt\p{L}*|piat\p{L}*|sobot\p{L}*|nedeľ\p{L}*|január\p{L}*|február\p{L}*|mar[ec]\p{L}*|apríl\p{L}*|máj\p{L}*|jún\p{L}*|júl\p{L}*|august\p{L}*|\p{L}+ób\p{L}+|septemb\p{L}+|októb\p{L}+|novemb\p{L}+|decemb\p{L}+)$/u
const written = (sk: string) => (/^(?!I\b)\p{Lu}/u.test(dictionary()[clean(sk)] ?? '') && !small.test(sk) ? sk[0].toUpperCase() + sk.slice(1) : sk)

/** The Slovak for an English word: the form used in one of the `answers` if there is one, else the dictionary form. */
export function slovakFor(english: string, answers: string[] = []): string | undefined {
  const plain = english.toLowerCase().replace(/’/g, "'").replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')
  if (Object.hasOwn(always, plain)) return always[plain]
  const word = plain.replace(/'s$/, '')
  if (!/\p{L}/u.test(word)) return
  const words = dictionary()
  const forms = [...new Set([...bases(plain), ...bases(word)])]
  for (const form of forms) {
    for (const sk of answers.flatMap((answer) => answer.split(/\s+/))) {
      const meaning = words[clean(sk)]
      if (meaning && senses(meaning).includes(form)) return written(sk.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '').toLowerCase())
    }
  }
  for (const form of forms) {
    if (Object.hasOwn(inSlovak, form)) return inSlovak[form]
    const sk = bySense().get(form)
    if (sk) return written(sk)
  }
}

/** An English sentence in parts that can be tapped. The few without a translation stay plain. */
export const englishHints = (sentence: string, answers?: string[]): Hint[] =>
  sentence.split(/\s+/).filter(Boolean).map((text) => {
    const sk = slovakFor(text, answers)
    const en = dictionary()[clean(text)] // a Slovak word in the English, such as bryndza
    return sk ? { text, sk } : en && en.toLowerCase() !== clean(text) ? { text, en } : { text }
  })
