// Turns a path node into a playable Lesson.
import { REVIEW_ID, unitPool } from '../course'
import type { Exercise, Lesson, PathNode, Progress, Unit, Vocab } from '../types'
import { REVIEW_WORDS, reviewExercises, unitTargets, wordsOf } from './review'
import { shuffle } from './shuffle'
import { buildVocab, tokens } from './vocab'

export const LESSON_SIZE = 8
export const TROPHY_SIZE = 10

type Group = 'match' | 'choice' | 'read' | 'listen' | 'speak' | 'write'
const groupOf = (e: Exercise): Group => (e.kind === 'translate' ? (e.from === 'sk' ? 'read' : 'write') : e.kind)

/** Easy to hard: recognise, understand, hear, say, then build Slovak yourself. */
const ORDER: Group[] = ['match', 'choice', 'read', 'listen', 'speak', 'write']

/** Which kinds to take, in turn, for the start, middle and end of a level. */
const MIX: Record<'start' | 'middle' | 'end', Group[]> = {
  start: ['match', 'read', 'choice', 'listen', 'choice', 'write', 'match', 'read'],
  middle: ['match', 'read', 'listen', 'write', 'choice', 'read', 'listen', 'write'],
  end: ['write', 'read', 'listen', 'write', 'match', 'read', 'listen', 'write'],
}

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

/**
 * One lesson's share of a level. Together the lessons use every exercise once, easy kinds first and each kind in the
 * order it was written.
 */
function deal(pool: Exercise[], lesson: number, lessons: number, random: () => number): Share {
  let share: Share = { chosen: [], left: pool }
  for (let i = 0; i <= lesson; i++) {
    const done = i / lessons
    const mix = MIX[done < 1 / 3 ? 'start' : done < 2 / 3 ? 'middle' : 'end']
    share = pick(Math.ceil(share.left.length / (lessons - i)), [], share.left, mix, () => 0.999999) // no shuffling
  }
  const { chosen } = share
  return { chosen, left: shuffle(pool, random).filter((e) => !chosen.includes(e)) }
}

const inOrder = (exercises: Exercise[]) => [...exercises].sort((a, b) => ORDER.indexOf(groupOf(a)) - ORDER.indexOf(groupOf(b)))

/** Roughly easy to hard, but opens with a varied easy kind and avoids the same kind twice in a row. */
export function arrange(exercises: Exercise[], random = Math.random): Exercise[] {
  const left = exercises
    .map((exercise) => ({ exercise, group: groupOf(exercise), score: ORDER.indexOf(groupOf(exercise)) + random() * 3 }))
    .sort((a, b) => a.score - b.score)
  const opener = shuffle<Group>(['match', 'choice', 'read'], random).find((g) => left.some((x) => x.group === g))
  const out: typeof left = []
  while (left.length) {
    const last = out.at(-1)?.group
    // A kind that fills more than half of what is left must go now, or it ends up next to itself.
    const crowded = left.findIndex((x) => x.group !== last && left.filter((y) => y.group === x.group).length * 2 > left.length)
    const at = !out.length && opener ? left.findIndex((x) => x.group === opener)
      : crowded >= 0 ? crowded
      : left.findIndex((x) => x.group !== last)
    out.push(...left.splice(Math.max(at, 0), 1))
  }
  return out.map((x) => x.exercise)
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

function make(id: string, title: string, share: Share, vocab: Vocab, { canSpeak = false, random = Math.random }: Device): Lesson {
  const { chosen, left } = share
  const spoken = canSpeak && !chosen.some((e) => e.kind === 'speak') ? speaking(share) : []
  const spare = inOrder(left.filter((e) => e.kind === 'translate' || e.kind === 'choice').slice(0, 4))
  return { id, title, exercises: arrange([...chosen, ...spoken], random), spare, vocab }
}

/** A lesson from the Review tab: up to twelve words that are due. `pool` is everything the learner has begun. */
export function buildReview({ due, plans, pool, ...device }: { due: string[]; plans: Progress['words']; pool: Exercise[] } & Device): Lesson {
  const { random = Math.random } = device
  const words = new Map(wordsOf(pool).map((w) => [w.key, w]))
  const targets = due.flatMap((key) => words.get(key) ?? []).slice(0, REVIEW_WORDS)
  const usable = pool.filter(usableOn(device))
  const chosen = reviewExercises(targets, [...words.values()].filter((w) => w.key in plans), usable, random)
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

  const draw = (size: number, mix: Group[], rest: Exercise[], first: Exercise[] = []) =>
    pick(size, first, rest.filter(usable), mix, random)

  const lesson = (title: string, share: Share) => make(slotId, title, share, vocab, args)

  switch (node.kind) {
    case 'level': {
      const at = Number(slotId.split('-').pop()) - 1
      return lesson(node.title, again ? draw(LESSON_SIZE, MIX.end, node.pool) : deal(node.pool.filter(usable), at, node.lessons, random))
    }
    case 'review': {
      const known = wordsOf([...pool, ...earlier])
      const targets = unitTargets(wordsOf(pool), known, plans, due)
      const first = reviewExercises(targets, known, [...pool, ...earlier].filter(usable), random)
      return lesson('Unit review', draw(Math.max(LESSON_SIZE, first.length), MIX.middle, pool, first))
    }
    case 'trophy': return lesson('Unit trophy', draw(TROPHY_SIZE, MIX.end, pool))
    case 'chest': return lesson('Chest', { chosen: [], left: [] })
  }
}

/** "Can't listen/speak now": swaps every exercise of that kind from `index` on for a spare one, or drops it. */
export function withoutKind(queue: Exercise[], index: number, kind: 'listen' | 'speak', spare: Exercise[]): Exercise[] {
  const spares = spare.filter((e) => !queue.includes(e))
  return queue.flatMap((e, i) => (i < index || e.kind !== kind ? [e] : spares.splice(0, 1)))
}
