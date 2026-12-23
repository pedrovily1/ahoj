// Turns a path node into a playable Lesson by sampling exercise pools.
import { unitPool } from '../course'
import type { Exercise, Lesson, PathNode, Unit } from '../types'
import { buildVocab, tokens } from './vocab'

export const LESSON_SIZE = 8
export const TROPHY_SIZE = 10
export const MAX_RECENT_MISTAKES = 5

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

type Group = 'match' | 'choice' | 'read' | 'listen' | 'speak' | 'write'
const groupOf = (e: Exercise): Group => (e.kind === 'translate' ? (e.from === 'sk' ? 'read' : 'write') : e.kind)

/** Easy to hard: recognise, understand, hear, say, then build Slovak yourself. */
const ORDER: Group[] = ['match', 'choice', 'read', 'listen', 'speak', 'write']

/** Which kinds to draw, in turn, for the start, middle and end of a level. */
const MIX: Record<'start' | 'middle' | 'end', Group[]> = {
  start: ['match', 'read', 'choice', 'listen', 'choice', 'write', 'match', 'read'],
  middle: ['match', 'read', 'listen', 'write', 'choice', 'read', 'listen', 'write'],
  end: ['write', 'read', 'listen', 'write', 'match', 'read', 'listen', 'write'],
}

/** Keeps `first`, then fills up to n from `rest` following the mix. No repeats. */
function pick(n: number, first: Exercise[], rest: Exercise[], mix: Group[], random: () => number) {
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

/** Swaps one exercise for a spoken one, made from a sentence the lesson does not use yet. */
function addSpeaking(chosen: Exercise[], left: Exercise[]): Exercise[] {
  const used = new Set(chosen.flatMap((e) => (e.kind === 'listen' ? [e.sk] : e.kind === 'translate' ? [e.prompt, ...e.answers] : [])))
  const source = left.find((e) => {
    if (e.kind !== 'translate' || e.from !== 'sk' || used.has(e.prompt)) return false
    const length = tokens(e.prompt).length
    return length >= 2 && length <= 7
  })
  if (source?.kind !== 'translate') return chosen
  const count = (g: Group) => chosen.filter((e) => groupOf(e) === g).length
  const group = count('listen') > 1 ? 'listen' : count('read') > 1 ? 'read' : undefined
  const at = chosen.findLastIndex((e) => groupOf(e) === group)
  return at < 0 ? chosen : chosen.with(at, { kind: 'speak', sk: source.prompt, en: source.answers[0] })
}

export function buildLesson(args: {
  slotId: string
  node: PathNode
  unit: Unit
  mistakes: Exercise[] // learner's recent mistakes, newest first
  earlier: Exercise[] // pools of levels before this node
  canListen?: boolean // the device can speak Slovak
  canSpeak?: boolean // the browser can recognise Slovak speech
  random?: () => number
}): Lesson {
  const { slotId, node, unit, mistakes, earlier, canListen = true, canSpeak = false, random = Math.random } = args
  const pool = unitPool(unit)
  const vocab = buildVocab([...(node.kind === 'level' ? node.pool : []), ...pool, ...earlier])
  const usable = (e: Exercise) => (e.kind === 'listen' ? canListen : e.kind === 'speak' ? canSpeak : true)

  function make(title: string, size: number, mix: Group[], rest: Exercise[], first: Exercise[] = []): Lesson {
    const { chosen, left } = pick(size, first.filter(usable), rest.filter(usable), mix, random)
    const exercises = canSpeak && !chosen.some((e) => e.kind === 'speak') ? addSpeaking(chosen, left) : chosen
    const spare = inOrder(left.filter((e) => e.kind === 'translate' || e.kind === 'choice').slice(0, 4))
    return { id: slotId, title, exercises: arrange(exercises, random), spare, vocab }
  }

  switch (node.kind) {
    case 'level': {
      const done = (Number(slotId.split('-').pop()) - 1) / node.lessons // 0 at the first lesson of the level
      return make(node.title, LESSON_SIZE, MIX[done < 1 / 3 ? 'start' : done < 2 / 3 ? 'middle' : 'end'], node.pool)
    }
    case 'practice':
      return make('Personal practice', LESSON_SIZE, MIX.middle, [...pool, ...earlier], mistakes.slice(0, MAX_RECENT_MISTAKES))
    case 'review': return make('Unit review', LESSON_SIZE, MIX.middle, pool)
    case 'trophy': return make('Unit trophy', TROPHY_SIZE, MIX.end, pool)
    case 'chest': return make('Chest', 0, MIX.start, [])
  }
}

/** "Can't listen/speak now": swaps every exercise of that kind from `index` on for a spare one, or drops it. */
export function withoutKind(queue: Exercise[], index: number, kind: 'listen' | 'speak', spare: Exercise[]): Exercise[] {
  const spares = spare.filter((e) => !queue.includes(e))
  return queue.flatMap((e, i) => (i < index || e.kind !== kind ? [e] : spares.splice(0, 1)))
}
