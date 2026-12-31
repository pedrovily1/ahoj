import { describe, expect, it } from 'vitest'
import { applyResult, freshState } from '../progress/progress'
import type { Exercise } from '../types'
import { arrange, groupOf, isTiring, onceMore } from './pace'
import { answer, begin, isOver, skipKind, type Round } from './round'

const read = (id: string): Exercise => ({ kind: 'translate', from: 'sk', prompt: id, answers: ['x'] })
const write = (id: string): Exercise => ({ kind: 'translate', from: 'en', prompt: 'x', answers: [id] })
const listen = (id: string): Exercise => ({ kind: 'listen', sk: id, answers: [id] })
const say = (id: string): Exercise => ({ kind: 'speak', sk: id, en: 'x' })
const choice = (id: string): Exercise => ({ kind: 'choice', prompt: id, choices: ['a', 'b'], answer: 0 })

describe('order', () => {
  it('keeps tiring questions and equal kinds apart, with a light start and finish', () => {
    const list = [write('a'), write('b'), listen('c'), read('d'), read('e'), choice('f'), choice('g'), say('h')]
    for (let i = 0; i < 100; i++) {
      const out = arrange(list)
      expect(new Set(out)).toEqual(new Set(list))
      for (const [n, e] of out.entries()) {
        if (!n) continue
        expect(groupOf(e)).not.toBe(groupOf(out[n - 1]))
        expect(isTiring(e) && isTiring(out[n - 1])).toBe(false)
      }
      for (const end of [out[0], out[7]]) expect(['read', 'choice']).toContain(groupOf(end))
    }
  })
  it('does not give a sentence away with the question before it', () => {
    for (let i = 0; i < 50; i++) {
      const out = arrange([read('Dom'), listen('Dom'), choice('a'), choice('b')])
      expect(Math.abs(out.findIndex((e) => e.kind === 'listen') - out.findIndex((e) => e.kind === 'translate'))).toBeGreaterThan(1)
    }
  })
  it('copes with none, one, and only one kind', () => {
    expect(arrange([])).toEqual([])
    expect(arrange([read('a')])).toEqual([read('a')])
    expect(arrange([write('a'), write('b')])).toHaveLength(2)
  })
})

describe('mistakes that come back', () => {
  it('are at most three, two of them tiring, of different kinds, longest ago first', () => {
    const all = [say('a'), choice('b'), write('c'), write('d'), listen('e'), read('f')]
    expect(onceMore(all)).toEqual([all[2], all[5], all[4]])
    expect(onceMore([write('a'), write('b')])).toEqual([write('a'), write('b')])
    expect(onceMore([write('a'), listen('b'), write('c')])).toEqual([write('a'), listen('b')])
    expect(onceMore([choice('a'), read('b'), read('c'), write('d')])).toEqual([choice('a'), read('b'), write('d')])
    expect(onceMore([say('a')])).toEqual([say('a')])
  })
  it('never ask the same sentence twice', () => {
    expect(onceMore([read('Dom.'), write('dom'), choice('a')])).toEqual([write('dom'), choice('a')])
  })
})

describe('a lesson', () => {
  const eight = [read('a'), write('b'), choice('c'), listen('d'), read('e'), write('f'), choice('g'), read('h')]
  /** Answers until the end; `right` says whether the question at a place goes well. */
  function playAll(right: (index: number) => boolean, start: Round = begin(eight)) {
    let round = start
    let screens = 0
    for (; !isOver(round) && screens < 50; screens++) round = answer(round, right(round.index), { ['w' + round.index % 8]: right(round.index) })
    return { round, screens }
  }
  const xp = ({ correct, queue }: Round) =>
    applyResult(freshState(new Date(2026, 0, 5)), { lessonId: 'x', correct, total: queue.length, words: {} }, new Date(2026, 0, 5))

  it('without mistakes is over after its planned questions, and perfect', () => {
    const { round, screens } = playAll(() => true)
    expect(screens).toBe(8)
    expect(xp(round)).toMatchObject({ xp: 23, perfectLessons: 1 })
  })
  it('never has more than eleven screens, even when everything is wrong', () => {
    const { round, screens } = playAll(() => false)
    expect(screens).toBe(11)
    expect(round).toMatchObject({ planned: 8, correct: 0 })
    expect(round.queue.slice(0, 8)).toEqual(eight)
  })
  it('keeps the planned number while mistakes wait, and gives XP but no perfect lesson or word for a second try', () => {
    let round = answer(begin(eight), false, { a: false })
    expect(round).toMatchObject({ planned: 8, index: 1 })
    expect(round.queue).toHaveLength(8)
    round = playAll(() => true, round).round
    expect(round.queue).toHaveLength(9)
    expect(round).toMatchObject({ correct: 8, words: { a: false, w1: true, w7: true } })
    expect(round.words).not.toHaveProperty('w0')
    expect(xp(round)).toMatchObject({ xp: 18, perfectLessons: 0, today: { high: true, flawless: false } })
  })
  it('counts a word as missed when one of its first tries was wrong', () => {
    let round = answer(begin([read('a'), read('b')]), false, { dom: false })
    round = answer(round, true, { dom: true })
    expect(round.words).toEqual({ dom: false })
    expect(answer(round, true, { dom: true }).words).toEqual({ dom: false })
  })
  it('can do without listening at any point', () => {
    const spare = [choice('s')]
    const early = skipKind(begin(eight), 'listen', spare)
    expect(early).toMatchObject({ planned: 8, index: 0 })
    expect(early.queue[3]).toEqual(spare[0])
    // In the last round it is only left out, also when that ends the lesson.
    const late = playAll((i) => i !== 3).round
    const again = { ...late, index: 8 }
    expect(isOver(skipKind(again, 'listen', spare))).toBe(true)
    // The last planned question goes and nothing replaces it: the mistakes still come back.
    const last = answer(begin([read('a'), listen('b')]), false, {})
    expect(skipKind(last, 'listen', [])).toMatchObject({ planned: 1, index: 1, queue: [read('a'), read('a')] })
  })
})

it('gives no point for an answer with a hint, and does not ask it again', () => {
  const [question] = [{ kind: 'choice', question: 'Which word means "yes"?', options: ['áno', 'nie'], answer: 0 }] as unknown as Parameters<typeof begin>[0]
  const after = answer(begin([question]), true, { ano: false }, true)
  expect(after).toMatchObject({ correct: 0, index: 1, mistakes: [], words: { ano: false } })
  expect(after.queue).toHaveLength(1)
})
