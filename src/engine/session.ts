// Turns a path node into a playable Lesson.
import { REVIEW_ID, unitPool } from '../course'
import type { Exercise, Lesson, PathNode, Progress, Unit, Vocab } from '../types'
import { normalize } from './check'
import { arrange, type Group, groupOf, isTiring, slovak } from './pace'
import { REVIEW_WORDS, reviewExercises, unitTargets, wordsOf } from './review'
import { shuffle } from './shuffle'
import { buildVocab, isSlovak, mixedHints, tokens } from './vocab'

/** The most questions any lesson plans, a spoken one included. */
export const LESSON_SIZE = 8

/** Which light kinds to take, in turn, for the start, middle and end of a level, and which tiring ones go with them. */
const MIX: Record<'start' | 'middle' | 'end', { light: Group[]; tiring: Group[] }> = {
  start: { light: ['match', 'read', 'choice', 'choice'], tiring: ['listen', 'write', 'listen'] },
  middle: { light: ['match', 'read', 'choice'], tiring: ['write', 'listen'] },
  end: { light: ['read', 'match', 'choice'], tiring: ['write', 'listen', 'write'] },
}

/** For lessons drawn from a whole level or unit: three of the eight are tiring. */
const DRAW: Group[] = ['write', 'read', 'listen', 'match', 'write', 'choice', 'read', 'choice']

/** The exercises of a lesson, and what is left over for spares and a spoken one. */
interface Share { chosen: Exercise[]; left: Exercise[] }

/** Keeps `first`, then fills up to n from `rest` following the mix. No repeats. */
function pick(n: number, first: Exercise[], rest: Exercise[], mix: Group[], random: () => number): Share {
  const seen = new Set<string>()
  const fresh = (e: Exercise) => {
    const key = JSON.stringify(e)
    return !seen.has(key) && !!seen.add(key)
  }
  const chosen = first.filter(fresh).slice(0, n)
  const left = shuffle(rest, random).filter(fresh)
  for (let turn = 0; chosen.length < n && left.length; turn++) {
    const wanted = left.findIndex((e) => groupOf(e) === mix[turn % mix.length])
    chosen.push(...left.splice(Math.max(wanted, 0), 1))
  }
  return { chosen, left }
}

/** The Slovak words an exercise shows or asks for. Pairs also count whole, because only they add words to the review. */
export function slovakIn(e: Exercise, vocab: Vocab): Set<string> {
  switch (e.kind) {
    case 'match': return new Set(e.pairs.flatMap(([sk]) => ['pair ' + normalize(sk), ...tokens(sk)]))
    case 'choice': return new Set([
      ...mixedHints(e.prompt, vocab).flatMap((h) => (h.en ? tokens(h.text) : [])),
      ...(isSlovak(e.choices, vocab) ? tokens(e.choices[e.answer]) : []),
    ])
    default: return new Set(tokens(slovak(e)!))
  }
}

/**
 * Leaves out the most redundant exercises until `size` are left, but never the last one with some Slovak word: then a
 * few more than `size` stay. Where there is a choice, tiring exercises go first while they are many, then the kind there
 * is most of.
 */
export function trim(pool: Exercise[], size: number, vocab: Vocab): Exercise[] {
  const words = new Map(pool.map((e) => [e, slovakIn(e, vocab)]))
  const left = [...pool]
  while (left.length > size) {
    const uses = new Map<string, number>()
    for (const e of left) for (const word of words.get(e)!) uses.set(word, (uses.get(word) ?? 0) + 1)
    const tiring = left.filter(isTiring).length * LESSON_SIZE > left.length * 3
    const spare = (e: Exercise) => {
      const elsewhere = Math.min(4, ...[...words.get(e)!].map((word) => uses.get(word)! - 1))
      return elsewhere && elsewhere + (tiring && isTiring(e) ? 3 : 0) + left.filter((x) => groupOf(x) === groupOf(e)).length / left.length
    }
    const most = left.reduce((a, b) => (spare(b) > spare(a) ? b : a))
    if (!spare(most)) break
    left.splice(left.indexOf(most), 1)
  }
  return left
}

/**
 * One lesson's share of a level. Together the lessons use every exercise of `pool` once, each kind in the order it was
 * written, with the tiring ones spread evenly.
 */
function deal(pool: Exercise[], lesson: number, lessons: number): Exercise[] {
  const unshuffled = () => 0.999999
  let left = pool
  let chosen: Exercise[] = []
  for (let i = 0; i <= lesson; i++) {
    const done = i / lessons
    const mix = MIX[done < 1 / 3 ? 'start' : done < 2 / 3 ? 'middle' : 'end']
    const size = Math.ceil(left.length / (lessons - i))
    const tiring = left.filter(isTiring)
    const hard = pick(Math.floor(tiring.length / (lessons - i)), [], tiring, mix.tiring, unshuffled).chosen
    chosen = pick(size, hard, left.filter((e) => !isTiring(e)), mix.light, unshuffled).chosen
    left = left.filter((e) => !chosen.includes(e))
  }
  return chosen
}

/** A spoken exercise, made from a sentence the lesson does not use yet. */
function speaking({ chosen, left }: Share): Exercise[] {
  const used = new Set(chosen.flatMap((e) => (e.kind === 'listen' ? [e.sk] : e.kind === 'translate' ? [e.prompt, ...e.answers] : [])))
  const source = left.find((e) => {
    if (e.kind !== 'translate' || e.from !== 'sk' || used.has(e.prompt)) return false
    const length = tokens(e.prompt).length
    return length >= 2 && length <= 7
  })
  return source?.kind === 'translate' ? [{ kind: 'speak', sk: source.prompt, en: source.answers[0] }] : []
}

interface Device {
  canListen?: boolean // the device can speak Slovak
  canSpeak?: boolean // the browser can recognise Slovak speech
  random?: () => number
}

const usableOn = ({ canListen = true, canSpeak = false }: Device) =>
  (e: Exercise) => (e.kind === 'listen' ? canListen : e.kind === 'speak' ? canSpeak : true)

/** How many written questions fit, leaving room for a spoken one. */
const written = ({ canSpeak }: Device) => LESSON_SIZE - Number(!!canSpeak)

function make(id: string, title: string, share: Share, vocab: Vocab, { canSpeak = false, random = Math.random }: Device): Lesson {
  const { chosen, left } = share
  const spoken = canSpeak && chosen.length < LESSON_SIZE ? speaking(share) : []
  const spare = left.filter((e) => e.kind === 'translate' || e.kind === 'choice').slice(0, 4)
  return { id, title, exercises: arrange([...chosen, ...spoken], random), spare, vocab }
}

/** A lesson from the Review tab: up to twelve words that are due. `pool` is everything the learner has begun. */
export function buildReview({ due, plans, pool, ...device }: { due: string[]; plans: Progress['words']; pool: Exercise[] } & Device): Lesson {
  const { random = Math.random } = device
  const words = new Map(wordsOf(pool).map((w) => [w.key, w]))
  const targets = due.flatMap((key) => words.get(key) ?? []).slice(0, REVIEW_WORDS)
  const usable = pool.filter(usableOn(device))
  const chosen = reviewExercises(targets, [...words.values()].filter((w) => w.key in plans), usable, random, written(device))
  const left = shuffle(usable, random).filter((e) => !chosen.includes(e))
  return make(REVIEW_ID, 'Word review', { chosen, left }, buildVocab(pool), device)
}

export function buildLesson(args: {
  slotId: string
  node: PathNode
  unit: Unit
  again?: boolean // playing a finished lesson once more: draws at random instead of repeating the same exercises
  plans?: Progress['words'] // the words learned so far, for the unit review
  due?: string[]
  earlier: Exercise[] // pools of the units before this one, for the words the learner knows
} & Device): Lesson {
  const { slotId, node, unit, again = false, plans = {}, due = [], earlier, random = Math.random } = args
  const pool = unitPool(unit)
  const vocab = buildVocab([...(node.kind === 'level' ? node.pool : []), ...pool, ...earlier])
  const usable = usableOn(args)

  const draw = (rest: Exercise[], first: Exercise[] = []) => pick(written(args), first, rest.filter(usable), DRAW, random)

  const lesson = (title: string, share: Share) => make(slotId, title, share, vocab, args)

  switch (node.kind) {
    case 'level': {
      if (again) return lesson(node.title, draw(node.pool))
      const all = node.pool.filter(usable)
      const kept = trim(all, node.lessons * written(args), buildVocab(node.pool))
      const chosen = deal(kept, Number(slotId.split('-').pop()) - 1, node.lessons)
      // What no lesson has room for comes first when a spare or a spoken sentence is needed.
      const left = shuffle(all, random).filter((e) => !chosen.includes(e)).sort((a, b) => Number(kept.includes(a)) - Number(kept.includes(b)))
      return lesson(node.title, { chosen, left })
    }
    case 'review': {
      const known = wordsOf([...pool, ...earlier])
      const targets = unitTargets(wordsOf(pool), known, plans, due)
      const first = reviewExercises(targets, known, [...pool, ...earlier].filter(usable), random, written(args))
      return lesson('Unit review', draw(pool, first))
    }
    case 'trophy': return lesson('Unit trophy', draw(pool))
    case 'chest': return lesson('Chest', { chosen: [], left: [] })
  }
}

/** "Can't listen/speak now": swaps every exercise of that kind from `index` on for a spare one, or drops it. */
export function withoutKind(queue: Exercise[], index: number, kind: 'listen' | 'speak', spare: Exercise[]): Exercise[] {
  const spares = spare.filter((e) => !queue.includes(e))
  return queue.flatMap((e, i) => (i < index || e.kind !== kind ? [e] : spares.splice(0, 1)))
}
