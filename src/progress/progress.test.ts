import { describe, expect, it } from 'vitest'
import {
  STORAGE_KEY,
  applyResult,
  currentStreak,
  freshState,
  isUnlocked,
  load,
  save,
  type ProgressState,
} from './progress'

const r = (lessonId: string, correct: number, total: number) => ({ lessonId, correct, total, mistakes: [] })

const memStore = (init: Record<string, string> = {}) => {
  const data = { ...init }
  return { getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => void (data[k] = v), data }
}

describe('xp', () => {
  it('gives 10 + 1 per correct answer', () => {
    expect(applyResult(freshState(), r('a', 3, 5), '2026-01-10').xp).toBe(13)
  })
  it('adds +5 for a perfect lesson', () => {
    expect(applyResult(freshState(), r('a', 5, 5), '2026-01-10').xp).toBe(20)
  })
  it('accumulates and does not treat an empty lesson as perfect', () => {
    const s = applyResult(applyResult(freshState(), r('a', 0, 0), '2026-01-10'), r('b', 2, 2), '2026-01-10')
    expect(s.xp).toBe(10 + 17)
  })
})

describe('streak', () => {
  const at = (lastDay: string, streak: number): ProgressState => ({ ...freshState(), lastDay, streak })
  it('starts at 1', () => expect(applyResult(freshState(), r('a', 1, 1), '2026-01-10').streak).toBe(1))
  it('same day does not change it', () => expect(applyResult(at('2026-01-10', 4), r('a', 1, 1), '2026-01-10').streak).toBe(4))
  it('next day continues it', () => expect(applyResult(at('2026-01-10', 4), r('a', 1, 1), '2026-01-11').streak).toBe(5))
  it('a gap resets it to 1', () => expect(applyResult(at('2026-01-10', 4), r('a', 1, 1), '2026-01-12').streak).toBe(1))
  it('continues across month end', () => expect(applyResult(at('2026-02-28', 2), r('a', 1, 1), '2026-03-01').streak).toBe(3))
  it('continues across leap day', () => expect(applyResult(at('2028-02-29', 2), r('a', 1, 1), '2028-03-01').streak).toBe(3))
  it('continues across year end', () => expect(applyResult(at('2026-12-31', 7), r('a', 1, 1), '2027-01-01').streak).toBe(8))
  it('shows 0 on load after a missed day, keeps it otherwise', () => {
    expect(currentStreak(at('2026-01-10', 4), '2026-01-12')).toBe(0)
    expect(currentStreak(at('2026-01-10', 4), '2026-01-11')).toBe(4)
    expect(currentStreak(at('2026-01-10', 4), '2026-01-10')).toBe(4)
    expect(currentStreak(freshState(), '2026-01-10')).toBe(0)
  })
})

describe('completed', () => {
  it('keeps unique ids in completion order', () => {
    let s = freshState()
    for (const id of ['a', 'b', 'a', 'c']) s = applyResult(s, r(id, 1, 1), '2026-01-10')
    expect(s.completed).toEqual(['a', 'b', 'c'])
  })
})

describe('persistence', () => {
  it('round-trips', () => {
    const store = memStore()
    const s = applyResult(freshState(), r('a', 2, 3), '2026-01-10')
    save(s, store)
    expect(JSON.parse(store.data[STORAGE_KEY]).v).toBe(1)
    expect(load(store)).toEqual(s)
  })
  it('falls back to fresh on missing, corrupt, wrong-version or malformed data', () => {
    for (const raw of [undefined, '{not json', '{"v":2,"xp":5,"streak":1,"completed":[],"lastDay":null}', '{"v":1,"xp":"5"}', 'null', '42']) {
      expect(load(memStore(raw === undefined ? {} : { [STORAGE_KEY]: raw }))).toEqual(freshState())
    }
  })
  it('survives no storage or throwing storage', () => {
    const broken = { getItem: () => { throw new Error('x') }, setItem: () => { throw new Error('x') } }
    expect(load(undefined)).toEqual(freshState())
    expect(load(broken)).toEqual(freshState())
    expect(() => save(freshState(), broken)).not.toThrow()
    expect(() => save(freshState())).not.toThrow() // Node: no localStorage
  })
})

describe('isUnlocked', () => {
  const ids = ['u1-l1', 'u1-l2', 'u2-l1']
  it('first is always unlocked', () => expect(isUnlocked('u1-l1', ids, [])).toBe(true))
  it('needs the previous one completed', () => {
    expect(isUnlocked('u1-l2', ids, [])).toBe(false)
    expect(isUnlocked('u1-l2', ids, ['u1-l1'])).toBe(true)
    expect(isUnlocked('u2-l1', ids, ['u1-l1'])).toBe(false)
  })
  it('unknown id is locked', () => expect(isUnlocked('x', ids, ids)).toBe(false))
})

describe('mistakes and chests', () => {
  const ex = (prompt: string) => ({ kind: 'choice' as const, prompt, choices: ['a', 'b'], answer: 0 })
  it('keeps mistakes newest first, unique, capped', async () => {
    const { applyResult, freshState, MAX_MISTAKES } = await import('./progress')
    let s = applyResult(freshState(), { lessonId: 'a', correct: 0, total: 2, mistakes: [ex('1'), ex('2')] }, '2026-01-01')
    s = applyResult(s, { lessonId: 'b', correct: 0, total: 1, mistakes: [ex('2')] }, '2026-01-01')
    expect(s.mistakes.map((e) => (e as { prompt: string }).prompt)).toEqual(['2', '1'])
    const many = Array.from({ length: MAX_MISTAKES + 5 }, (_, i) => ex(String(i)))
    expect(applyResult(s, { lessonId: 'c', correct: 0, total: 1, mistakes: many }, '2026-01-01').mistakes).toHaveLength(MAX_MISTAKES)
  })
  it('opens a chest once for CHEST_XP', async () => {
    const { applyChest, freshState, CHEST_XP } = await import('./progress')
    const once = applyChest(freshState(), 's1u1-n4-1')
    expect(once.xp).toBe(CHEST_XP)
    expect(applyChest(once, 's1u1-n4-1')).toBe(once)
  })
})
