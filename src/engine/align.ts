// Which words of a sentence stand for which words of its translation: "Nice to meet you" is "Teší ma", "I have" is "Mám".
// So a tapped word leads to the words that are there to pick, not to any translation from the dictionary.
import { dictionary } from '../content'
import { always, inSlovak } from '../content/english'
import { bases, clean, senses, slovakFor } from './english'
import type { Hint } from './vocab'

/** Words that lean on another one, usually the next: "to read", "I have", "do you like". */
const LEANS = new Set(('i you he she it we they to do does did will would shall should must can could may have has had am is are was were be been being ' +
  'my your his her our their its not of by at in on for with from up out off that than there let one some any ' +
  "don't doesn't didn't won't can't cannot isn't aren't wasn't weren't haven't hasn't i'm you're he's she's it's we're they're i'll you'll he'll she'll we'll they'll " +
  "i've you've we've they've i'd you'd he'd she'd we'd they'd that's there's let's").split(' '))
const ARTICLE = /^(the|an?)$/
const PRONOUN = /^(I|you|he|she|it|we|they)$/i

/** What a question starts with, before the person. */
const ASKS = /^(am|are|is|was|were|do|does|did|have|has|had|can|could|will|would|shall|should|must|may)$/
/** Slovak words too small to stand for something on their own. */
const SMALL = /^(sa|si|som|sme|ste|by|v|vo|na|do|k|ku|z|zo|s|so|o|po|od|pre|pri|za|u)$/
const isVerb = (sk: string) => /^(I|you|he|she|it|we|they|to)\b/.test(dictionary()[clean(sk)] ?? '') || (/l[aoi]?$/.test(clean(sk)) && /\((m|f|n|pl)/.test(dictionary()[clean(sk)] ?? ''))
/** Other ways to say a word, beside the ones the dictionary lists. */
const ALSO: Record<string, string> = { that: 'ktorý ktorá ktoré ktorí že to ten tá', which: 'ktorý ktorá ktoré', who: 'ktorý ktorá ktorí kto', mother: 'mama mamy mame mamu mamou', father: 'ocko otec otca', mum: 'mama', mom: 'mama', dad: 'ocko otec',
  should: 'mal mala malo mali', could: 'mohol mohla mohlo mohli', like: 'chcel chcela chceli', love: 'chcel chcela' }

const split = (text: string) => text.split(/\s+/).filter(Boolean)
const word = (text: string) => text.toLowerCase().replace(/’/g, "'").replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')
/** Which words stand in brackets: notes such as "(a man speaking)", which are not translated. */
function notes(words: string[]) {
  let open = false
  return words.map((w) => {
    if (w.startsWith('(')) open = true
    const inside = open
    if (/\)[.,!?]*$/.test(w)) open = false
    return inside
  })
}

/** What a Slovak word can be in English, each as a run of words: "he, she wants" is "he wants", "she wants" and "wants". */
function runs(sk: string): string[][] {
  const meaning = dictionary()[clean(sk)]
  if (!meaning) return []
  const out = senses(meaning).map((sense) => sense.split(' '))
  const parts = meaning.replace(/\([^)]*\)/g, '').split(/[,;/]/).map((part) => part.trim())
  const who = parts.flatMap((part) => part.split(' ')[0]).filter((w) => PRONOUN.test(w)).map((w) => w.toLowerCase())
  const verbs = parts.filter((part) => PRONOUN.test(part.split(' ')[0]) && part.includes(' ')).map((part) => part.split(' ').slice(1).map(clean))
  for (const verb of verbs) for (const w of who) out.push([w, ...verb])
  return out.filter((run) => run.length > 0 && run[0])
}

const alike = (a: string, b: string) => {
  let same = 0
  while (same < Math.min(a.length, b.length) && a[same] === b[same]) same++
  return same >= 3 && same >= Math.max(a.length, b.length) - 3
}

export interface Pair { en: number[]; sk: number[] }

/** Groups the words of both sentences by what they mean. Every word is in one group, except notes and articles that stand alone. */
export function align(english: string, slovak: string): Pair[] {
  const en = split(english), sk = split(slovak)
  const skip = notes(en).map((note, i) => note || !/[\p{L}\d]/u.test(en[i]))
  const skSkip = notes(sk).map((note, i) => note || !/[\p{L}\d]/u.test(sk[i]))
  const forms = en.map((w) => [...new Set([word(w), clean(w), ...bases(clean(w))])])
  const far = (i: number, j: number) => Math.abs(i / en.length - j / sk.length)

  const found: { en: number[]; sk: number; score: number }[] = []
  sk.forEach((s, j) => {
    if (skSkip[j]) return
    for (const run of runs(s)) {
      for (let i = 0; i + run.length <= en.length; i++) {
        const at = run.map((_, k) => i + k)
        if (at.some((k) => skip[k])) continue
        if (run.every((w, k) => forms[i + k].includes(w))) {
          const exact = run.every((w, k) => forms[i + k][0] === w || forms[i + k][1] === w)
          found.push({ en: at, sk: j, score: run.length * 2 + Number(exact) - far(i, j) })
        }
      }
    }
    en.forEach((w, i) => {
      if (skip[i] || ARTICLE.test(word(w))) return
      const same = clean(w) === clean(s)
      const weak = SMALL.test(clean(s)) ? 0.4 : 0 // "should" is "mal" rather than "by"
      const listed = [always[word(w)], ...forms[i].map((form) => (Object.hasOwn(ALSO, form) ? ALSO[form] : undefined)), ...forms[i].map((form) => (Object.hasOwn(inSlovak, form) ? inSlovak[form] : undefined)), slovakFor(w)]
        .flatMap((text) => (text ?? '').replace(/\(.*\)/, '').split(/[\s,]+/)).filter(Boolean)
      if (same || listed.some((form) => clean(form) === clean(s))) found.push({ en: [i], sk: j, score: 1.9 - weak - far(i, j) })
      else if (listed.some((form) => alike(clean(form), clean(s)))) found.push({ en: [i], sk: j, score: 1.2 - far(i, j) })
    })
  })
  found.sort((a, b) => b.score - a.score)

  const ofEn: (Pair | undefined)[] = en.map(() => undefined), ofSk: (Pair | undefined)[] = sk.map(() => undefined)
  const add = (pair: Pair, side: 'en' | 'sk', i: number) => {
    pair[side].push(i)
    ;(side === 'en' ? ofEn : ofSk)[i] = pair
  }
  for (const { en: at, sk: j } of found) {
    if (ofSk[j] || at.some((i) => ofEn[i])) continue
    const pair: Pair = { en: [], sk: [] }
    for (const i of at) add(pair, 'en', i)
    add(pair, 'sk', j)
  }

  /** The group beside word `i`, looking first to the right, or first to the left. */
  const beside = (all: (Pair | undefined)[], i: number, back = false) => {
    const after = all.slice(i + 1).find(Boolean), before = all.slice(0, i).findLast(Boolean)
    return back ? before ?? after : after ?? before
  }
  // What is left on both sides belongs together, as one phrase rather than as guesses: "Never mind" and "To nevadí".
  const leftEn = en.flatMap((w, i) => (skip[i] || ofEn[i] || ARTICLE.test(word(w)) || LEANS.has(word(w)) ? [] : [i]))
  const leftSk = sk.flatMap((s, j) => (skSkip[j] || ofSk[j] || SMALL.test(clean(s)) ? [] : [j]))
  if (leftEn.length && leftSk.length) {
    const pair: Pair = { en: [], sk: [] }
    for (const i of leftEn) add(pair, 'en', i)
    for (const j of leftSk) add(pair, 'sk', j)
  }
  // Small words go with the word they belong to: "sa" with its verb, "po" with what follows, "to" and "I" with the verb.
  const verbs = ofSk.map((pair, j) => (isVerb(sk[j]) ? pair : undefined))
  const small: (Pair | undefined)[] = []
  sk.forEach((s, j) => {
    small[j] = skSkip[j] || ofSk[j] ? undefined : home(clean(s), j)
  })
  function home(c: string, j: number) {
    if (j && clean(sk[j - 1]) === 'by') return ofSk[j - 1] ?? small[j - 1] // "by som"
    if (c === 'nie') return beside(ofSk, j)
    if (!/^(sa|si|som|sme|ste|by)$/.test(c) && !isVerb(sk[j])) return beside(ofSk, j, !SMALL.test(c))
    const at = verbs.flatMap((pair, k) => (pair ? [k] : [])).sort((a, b) => Math.abs(a - j) - Math.abs(b - j))[0]
    return at === undefined ? beside(ofSk, j, true) : verbs[at]
  }
  const lean = en.map((w, i) => {
    if (skip[i] || ofEn[i] || ARTICLE.test(word(w))) return
    const asked = PRONOUN.test(word(w)) && i > 0 && ofEn[i - 1] && ASKS.test(word(en[i - 1])) // "Are you", "Can you"
    return beside(ofEn, i, !!asked || /[.,!?]$/.test(w) || /^(be|been|there|up|out|off|back|away)$/.test(word(w)))
  })
  small.forEach((pair, j) => pair && add(pair, 'sk', j))
  lean.forEach((pair, i) => pair && add(pair, 'en', i))
  const pairs = [...new Set([...ofEn, ...ofSk])].filter((pair) => !!pair)
  if (!pairs.length) return [{ en: en.flatMap((_, i) => (skip[i] ? [] : [i])), sk: sk.flatMap((_, j) => (skSkip[j] ? [] : [j])) }]
  for (const pair of pairs) for (const side of ['en', 'sk'] as const) pair[side].sort((a, b) => a - b)
  return pairs
}

/** Words of a group as they are read: with the articles between them, and with dots where other words stand there. */
const phrase = (words: string[], at: number[]) => at.map((i, k) => {
  const between = k ? words.slice(at[k - 1] + 1, i) : []
  const joined = between.every((w) => ARTICLE.test(word(w))) ? [...between, words[i]] : ['…', words[i]]
  return joined.map((w) => (w === '…' ? w : w.replace(/[.,!?…"„“()]/g, ''))).join(' ')
}).join(' ')

/** The words of a sentence, each with the words of its `translation` that say the same. `side` is the language of the sentence. */
export function sentenceHints(text: string, side: 'en' | 'sk', translation: string): Hint[] {
  const words = split(text), other = split(translation)
  const pairs = side === 'en' ? align(text, translation) : align(translation, text)
  const there = side === 'en' ? 'sk' : 'en'
  return words.map((w, i): Hint => {
    const group = pairs.findIndex((pair) => pair[side].includes(i))
    const pair = pairs[group]
    if (pair?.[there].length) return { text: w, [there]: phrase(other, pair[there]), of: phrase(words, pair[side]), group }
    const sk = side === 'en' ? slovakFor(w) : undefined
    const en = sk ? undefined : dictionary()[clean(w)] // Slovak in a note, too: "(use treba)"
    return { text: w, ...(sk && { sk }), ...(en && { en }) }
  })
}
