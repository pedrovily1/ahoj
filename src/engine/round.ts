// Where the learner is in a lesson: the planned questions first, then a short "Once more" round of mistakes.
import type { Exercise, LessonResult } from '../types'
import { onceMore } from './pace'
import { withoutKind } from './session'

export interface Round {
  queue: Exercise[]
  planned: number // how many of the queue were planned; the rest is the "Once more" round
  index: number // the question on screen; past the end when the lesson is over
  mistakes: Exercise[] // planned questions answered wrong
  correct: number // right answers in both rounds, for XP and accuracy
  words: LessonResult['words'] // by the first try only
}

export const begin = (queue: Exercise[]): Round => ({ queue, planned: queue.length, index: 0, mistakes: [], correct: 0, words: {} })

export const isOver = ({ index, queue }: Round) => index >= queue.length

/** After the last planned question, the mistakes worth repeating join the queue, once. */
function withMistakes(round: Round): Round {
  const { queue, planned, index, mistakes } = round
  return index === planned && queue.length === planned ? { ...round, queue: [...queue, ...onceMore(mistakes)] } : round
}

/** The question on screen was answered. `practised` tells which words it practised, and whether each was right. A hint gives no XP. */
export function answer(round: Round, right: boolean, practised: LessonResult['words'], helped = false): Round {
  const { queue, planned, index } = round
  const next = { ...round, index: index + 1, correct: round.correct + Number(right && !helped) }
  // Only the first try counts: an exercise that comes back can't turn a miss into a hit.
  if (index < planned) {
    next.words = { ...round.words }
    for (const [key, ok] of Object.entries(practised)) next.words[key] = ok && next.words[key] !== false
    if (!right) next.mistakes = [...round.mistakes, queue[index]]
  }
  return withMistakes(next)
}

/** "Can't listen/speak now", from the question on screen on. The "Once more" round gets no new questions instead. */
export function skipKind(round: Round, kind: 'listen' | 'speak', spare: Exercise[]): Round {
  const { queue, planned, index, mistakes } = round
  const plan = withoutKind(queue.slice(0, planned), index, kind, spare)
  const again = withoutKind(queue.slice(planned), index - planned, kind, [])
  return withMistakes({ ...round, queue: [...plan, ...again], planned: plan.length, mistakes: mistakes.filter((e) => e.kind !== kind) })
}
