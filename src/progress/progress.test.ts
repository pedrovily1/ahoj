import { describe, expect, it } from 'vitest'
import {
  advance, applyChest, applyResult, buy, claimQuest, claimTimedChest, freshState, addWords, INTERVALS, postpone, shift,
  isUnlocked, setGoal, snapshot, type ProgressState,
} from './progress'
import { load, openProgress, ORIGINAL_KEY, readBackup, save, serialize, STORAGE_KEY } from './storage'

const date = (d: string, time = '10:00') => new Date(d + 'T' + time)
const now = date('2026-01-10')
const start = () => freshState(now)
const view = (s: ProgressState, when = now) => snapshot(s, when, ['trophy'])
const r = (lessonId: string, correct: number, total: number) => ({ lessonId, correct, total, words: {} })

const memStore = (init: Record<string, string> = {}) => {
  const data = { ...init }
  return { getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => void (data[k] = v), data }
}

describe('xp', () => {
  it('gives 10 + 1 per correct answer', () => {
    expect(applyResult(start(), r('a', 3, 5), date('2026-01-10')).xp).toBe(13)
  })
  it('adds +5 for a perfect lesson', () => {
    expect(applyResult(start(), r('a', 5, 5), date('2026-01-10')).xp).toBe(20)
  })
  it('accumulates and does not treat an empty lesson as perfect', () => {
    const s = applyResult(applyResult(start(), r('a', 0, 0), date('2026-01-10')), r('b', 2, 2), date('2026-01-10'))
    expect(s.xp).toBe(10 + 17)
  })
})

describe('streak', () => {
  const at = (lastDay: string, streak: number): ProgressState => ({ ...start(), lastDay, streak, freezes: 0 })
  it('starts at 1', () => expect(applyResult(start(), r('a', 1, 1), date('2026-01-10')).streak).toBe(1))
  it('same day does not change it', () => expect(applyResult(at('2026-01-10', 4), r('a', 1, 1), date('2026-01-10')).streak).toBe(4))
  it('next day continues it', () => expect(applyResult(at('2026-01-10', 4), r('a', 1, 1), date('2026-01-11')).streak).toBe(5))
  it('a gap resets it to 1', () => expect(applyResult(at('2026-01-10', 4), r('a', 1, 1), date('2026-01-12')).streak).toBe(1))
  it('continues across month end', () => expect(applyResult(at('2026-02-28', 2), r('a', 1, 1), date('2026-03-01')).streak).toBe(3))
  it('continues across leap day', () => expect(applyResult(at('2028-02-29', 2), r('a', 1, 1), date('2028-03-01')).streak).toBe(3))
  it('continues across year end', () => expect(applyResult(at('2026-12-31', 7), r('a', 1, 1), date('2027-01-01')).streak).toBe(8))
  it('shows 0 on loss, keeps it otherwise', () => {
    const s = at('2026-01-10', 4)
    expect(view(s, date('2026-01-12')).streak).toBe(0)
    expect(view(s, date('2026-01-11')).streakStatus).toBe('at-risk')
    expect(view(s).streakStatus).toBe('extended')
    expect(view(start()).streakStatus).toBe('none')
  })
})

describe('completed', () => {
  it('keeps unique ids in completion order', () => {
    let s = start()
    for (const id of ['a', 'b', 'a', 'c']) s = applyResult(s, r(id, 1, 1), date('2026-01-10'))
    expect(s.completed).toEqual(['a', 'b', 'c'])
  })
})

describe('persistence', () => {
  it('round-trips', () => {
    const store = memStore()
    const s = applyResult(start(), r('a', 2, 3), date('2026-01-10'))
    save(s, store)
    expect(JSON.parse(store.data[STORAGE_KEY]).v).toBe(2)
    expect(load(now, store)).toEqual(s)
  })
  it('starts fresh when nothing is saved', () => {
    const store = memStore()
    expect(load(now, store)).toEqual(start())
    expect(store.data).toEqual({})
  })
  it('starts fresh on unreadable text, and sets that text aside', () => {
    for (const raw of ['{not json', '{"v":1,"xp":"5"}', '{"v":3,"xp":5}', 'null', '42']) {
      const store = memStore({ [STORAGE_KEY]: raw })
      expect(load(now, store), raw).toEqual(start())
      expect(store.data[ORIGINAL_KEY], raw).toBe(raw)
    }
  })
  it('survives no storage or throwing storage', () => {
    const broken = { getItem: () => { throw new Error('x') }, setItem: () => { throw new Error('x') } }
    expect(load(now, undefined)).toEqual(start())
    expect(load(now, broken)).toEqual(start())
    expect(() => save(start(), broken)).not.toThrow()
    expect(() => save(start())).not.toThrow() // Node: no localStorage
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

describe('chests', () => {
  it('opens a chest once for deterministic gems', () => {
    const once = applyChest(start(), 's1u1-n4-1', now)
    expect(once.xp).toBe(0)
    expect(once.gems).toBeGreaterThanOrEqual(20)
    expect(once.gems).toBeLessThanOrEqual(40)
    expect(applyChest(once, 's1u1-n4-1', now)).toEqual(once)
    expect(applyChest(start(), 's1u1-n4-1', now)).toEqual(once)
  })
})


const play = (s: ProgressState, when = now) => applyResult(s, r('trophy', 5, 5), when, true)
const monday = date('2026-01-12')
const tuesday = date('2026-01-13')

it('persists valid goals and only completes onboarding with a streak goal', () => {
  const s = setGoal(start(), 'dailyGoal', 50, now)
  expect(s.streakGoal).toBeNull()
  expect(setGoal(s, 'streakGoal', 10, now)).toEqual(s)
  expect(setGoal(s, 'dailyGoal', 14, now)).toEqual(s)
  const store = memStore()
  save(setGoal(s, 'streakGoal', 14, now), store)
  expect(load(now, store)).toMatchObject({ streakGoal: 14, dailyGoal: 50 })
})

it('spends freezes oldest first on load and never twice', () => {
  const store = memStore()
  save(play(start()), store)
  const s = load(monday, store)
  expect(view(s, monday)).toMatchObject({ freezes: 0, streak: 1, streakStatus: 'at-risk' })
  expect(view(s, monday).calendar.at(-2)?.status).toBe('frozen')
  expect(play(s, monday).streak).toBe(2)
  expect(play({ ...play(start()), freezes: 2 }, tuesday).streak).toBe(2)
  const lost = view(play(start()), tuesday)
  expect(lost.calendar.slice(-3).map(d => d.status)).toEqual(['frozen', 'none', 'none'])
  expect(lost.streakStatus).toBe('repairable')
})

it('repairs across two days, freezing only missed days, or expires at midnight', () => {
  const lost = { ...play(start()), freezes: 0 }
  const one = play(lost, monday)
  expect(view(one, monday).earnBack).toEqual({ lessonsLeft: 2, until: '2026-01-14T00:00:00' })
  const restored = view(play(play(one, tuesday), tuesday), tuesday)
  expect(restored).toMatchObject({ streak: 3, earnBack: null, streakStatus: 'extended' })
  expect(restored.calendar.slice(-4).map(d => d.status)).toEqual(['done','frozen','done','done'])
  const end = date('2026-01-14', '00:00')
  expect(view(lost, end)).toMatchObject({ streak: 0, earnBack: null, streakStatus: 'none' })
  expect(play(lost, end).streak).toBe(1)
})

it.each([7,14,30,50,100,200,365])('rewards milestone %i once', n => {
  const s = play({ ...start(), streak: n-1, lastDay: '2026-01-09' })
  expect(view(play(s))).toMatchObject({ gems: Math.ceil(n/2), freezes: 2, perfect: true })
  expect(view(s, monday).perfect).toBe(false)
})

it('claims three daily quests once alongside a timed chest, resets at midnight', () => {
  const initial = view(start()).quests
  expect(initial.map(q => q.reward)).toEqual([10,15,20])
  expect(claimQuest(start(), initial[0].id, now).gems).toBe(0)
  let s = claimTimedChest(play(play(start())), now)
  for (const q of initial) {
    s = claimQuest(s, q.id, now)
    expect(claimQuest(s, q.id, now)).toEqual(s)
  }
  expect(s).toMatchObject({ gems: 75, freezes: 2 })
  const tomorrow = view(s, date('2026-01-11', '00:00'))
  expect(tomorrow.todayXp).toBe(0)
  expect(tomorrow.quests.every(q => !q.claimed && !q.progress)).toBe(true)
  expect(tomorrow.history).toHaveLength(35)
  expect(tomorrow.calendar).toHaveLength(35)
  expect(tomorrow.history.at(-2)?.xp).toBe(40)
})

it.each(['05:59','06:00','11:59','12:00','17:59','18:00','23:59'])('checks chest at %s', time => {
  const when = date('2026-01-10', time)
  const kind = time >= '18:00' ? 'night-owl' : time >= '06:00' && time < '12:00' ? 'early-bird' : undefined
  const s = play(start(), when)
  expect(view(s, when).timedChest?.kind).toBe(kind)
  const claimed = claimTimedChest(s, when)
  expect(claimTimedChest(play(claimed, when), when).gems).toBe(kind ? 30 : 0)
})

it('expires at noon and midnight and grants both windows independently', () => {
  const morning = play(start())
  expect(claimTimedChest(morning, date('2026-01-10','12:00')).gems).toBe(0)
  const night = date('2026-01-10','18:00')
  const s = play(claimTimedChest(morning, now), night)
  expect(claimTimedChest(s, night).gems).toBe(60)
  expect(claimTimedChest(s, date('2026-01-11','00:00')).gems).toBe(30)
})

it('refuses unaffordable purchases and caps freezes, stacks boost duration', () => {
  expect(buy(start(), 'boost', now)).toEqual(start())
  expect(buy(start(), 'freeze', now)).toEqual(start())
  const s = buy({ ...start(), gems: 400 }, 'freeze', now)
  expect(s).toMatchObject({ gems: 200, freezes: 2 })
  expect(buy(s, 'freeze', now)).toEqual(s)
  const boosted = buy(buy(s, 'boost', now), 'boost', now)
  expect(boosted.gems).toBe(0)
  expect(view(boosted).boostUntil).toBe('2026-01-10T10:30:00.000')
  expect(play(boosted, date('2026-01-10','10:29')).xp).toBe(40)
  expect(play(boosted, date('2026-01-10','10:30')).xp).toBe(20)
})

it('levels all six badges, counting weekends and trophies once', () => {
  const sunday = date('2026-01-11')
  let s = play(start())
  for (let i = 0; i < 8; i++) s = play(s, sunday)
  s = play(s, monday)
  expect(view(s, monday).achievements.map(a => a.level)).toEqual([1,1,1,1,1,1])
  expect(s.weekends).toBe(1)
  expect(view(advance(s, date('2026-02-28')), date('2026-02-28')).achievements[0].goal).toBe(7)
})

it('migrates v1 and prefers v2', () => {
  const old = { xp: 123, streak: 2, completed: ['a'], lastDay: '2026-01-10' }
  const store = memStore({ 'ahoj.progress.v1': JSON.stringify({ ...old, v: 1, mistakes: [] }) })
  expect(load(now, store)).toMatchObject(old)
  save(play(start()), store)
  expect(load(now, store).xp).toBe(20)
})

describe('a damaged save', () => {
  const good = { ...play(play(start())), streakGoal: 7, words: { ahoj: { step: 1, due: '2026-01-12' } } }
  const text = (change: object) => JSON.stringify({ ...good, v: 2, ...change })

  it.each<[string, object, Partial<ProgressState>]>([
    ['an unknown daily goal', { dailyGoal: 40 }, { dailyGoal: 20 }],
    ['negative gems', { gems: -5 }, { gems: 0 }],
    ['too many freezes', { freezes: 3 }, { freezes: 1 }],
    ['a broken today', { today: {} }, { today: start().today }],
    ['one bad finished lesson', { completed: ['trophy', 7] }, {}],
    ['some bad words', { words: { ...good.words, a: null, b: { step: 6, due: '2026-01-12' }, c: { step: 0, due: 'soon' } } }, {}],
    ['one bad day', { days: { ...good.days, bad: 2, '2026-99-99': 5 } }, {}],
    ['lists that are not lists', { completed: 'trophy', words: [], days: '' }, { completed: [], words: {}, wordsAdded: false, days: {} }],
    ['a streak without its last day', { lastDay: 'yesterday' }, { lastDay: null, streak: 0 }],
    ['fewer lessons than perfect ones', { lessonsDone: 1 }, {}],
  ])('loses only %s', (_, change, expected) => {
    const store = memStore({ [STORAGE_KEY]: text(change) })
    expect(load(now, store)).toEqual({ ...good, ...expected })
    expect(store.data[ORIGINAL_KEY]).toBe(text(change))
  })
  it('keeps the fuller original when it happens again', () => {
    const store = memStore({ [STORAGE_KEY]: text({ dailyGoal: 40 }) })
    load(now, store)
    store.data[STORAGE_KEY] = '{'
    load(now, store)
    expect(store.data[ORIGINAL_KEY]).toBe(text({ dailyGoal: 40 }))
  })
  it('does not call a save from before a new field damaged', () => {
    const { weekends: _, ...older } = good
    const store = memStore({ [STORAGE_KEY]: JSON.stringify({ ...older, v: 2 }) })
    expect(load(now, store)).toEqual({ ...good, weekends: 0 })
    expect(store.data[ORIGINAL_KEY]).toBeUndefined()
  })
  it('still counts when the original cannot be set aside', () => {
    const store = { ...memStore({ [STORAGE_KEY]: text({ dailyGoal: 40 }) }), setItem: () => { throw new Error('full') } }
    expect(load(now, store).xp).toBe(good.xp)
  })
})

describe('several windows', () => {
  const lesson = (id: string) => (s: ProgressState, when: Date) => applyResult(s, r(id, 5, 5), when)

  it('keeps lessons from another window when an older one wakes up', () => {
    const store = memStore()
    const older = openProgress(now, store)
    older.update(lesson('a'), now)
    const newer = openProgress(now, store)
    newer.update(lesson('b'), now)
    newer.update(lesson('c'), now)
    expect(older.update(advance, now).state).toMatchObject({ xp: 60, lessonsDone: 3, completed: ['a', 'b', 'c'] })
    expect(load(now, store)).toMatchObject({ xp: 60, lessonsDone: 3 })
  })
  it('adds a lesson to what another window saved', () => {
    const store = memStore()
    const one = openProgress(now, store)
    const two = openProgress(now, store)
    one.update(lesson('a'), now)
    two.update(lesson('b'), now)
    expect(one.update(lesson('c'), now).state).toMatchObject({ xp: 60, completed: ['a', 'b', 'c'] })
  })
  it('writes only when something changed, so two windows cannot keep waking each other', () => {
    const store = memStore()
    let writes = 0
    const counting = { getItem: store.getItem, setItem: (k: string, v: string) => { writes++; store.setItem(k, v) } }
    const one = openProgress(now, counting)
    const two = openProgress(now, counting)
    one.update(lesson('a'), now)
    expect(writes).toBe(1)
    for (let i = 0; i < 3; i++) for (const w of [one, two]) w.update(advance, now)
    expect(writes).toBe(1)
  })
  it('keeps counting when the browser refuses to save', () => {
    const store = memStore()
    save(play(start()), store)
    const full = openProgress(now, { getItem: store.getItem, setItem: () => { throw new Error('full') } })
    full.update(lesson('a'), now)
    expect(full.update(lesson('b'), now).state).toMatchObject({ xp: 60, lessonsDone: 3 })
  })
})

describe('words', () => {
  const day = (n: number) => date(shift('2026-01-10', n))
  const lesson = (s: ProgressState, words: Record<string, boolean>, when = now, id = 'a') =>
    applyResult(s, { lessonId: id, correct: 1, total: 1, words }, when)

  it('come back after 1, 3, 7, 16, 35 and 90 days, over 120 days', () => {
    let s = lesson(start(), { pes: true, dom: true })
    const seen: number[] = []
    for (let n = 1; n <= 160; n++) {
      if (!view(s, day(n)).due.includes('pes')) continue
      seen.push(n)
      s = lesson(s, { pes: true }, day(n))
    }
    expect(seen).toEqual([1, 4, 11, 27, 62, 152])
    expect(seen.map((n, i) => n - (seen[i - 1] ?? 0))).toEqual(INTERVALS)
    expect(view(s, day(160)).due).toEqual(['dom']) // never practised again
  })
  it('come back the next day after a miss, and stay put when right too early', () => {
    let s = lesson(start(), { pes: true })
    s = lesson(s, { pes: true }, day(1))
    expect(s.words.pes).toEqual({ step: 1, due: '2026-01-14' })
    s = lesson(s, { pes: true }, day(2))
    expect(s.words.pes).toEqual({ step: 1, due: '2026-01-14' })
    expect(lesson(s, { pes: true }, day(9)).words.pes).toEqual({ step: 2, due: '2026-01-26' }) // late still counts
    s = lesson(s, { pes: false }, day(2))
    expect(s.words.pes).toEqual({ step: 0, due: '2026-01-13' })
  })
  it('are not a stop on the path when reviewed from the tab', () => {
    const s = lesson(start(), { pes: true }, now, 'review')
    expect(s).toMatchObject({ completed: [], xp: 16, streak: 1 })
  })
  it('of earlier lessons are added once, over two weeks, also after an old backup', () => {
    const { words: _, wordsAdded: __, ...before } = { ...play(start()), mistakes: [{ kind: 'choice' }] }
    const text = JSON.stringify({ ...before, v: 2 })
    const store = memStore({ [STORAGE_KEY]: text })
    const old = load(now, store)
    expect(old).toMatchObject({ xp: 20, words: {}, wordsAdded: false })
    expect(old).not.toHaveProperty('mistakes')
    expect(store.data[ORIGINAL_KEY]).toBeUndefined() // not damage
    expect(readBackup(text, now)).toEqual(old)
    const s = addWords(lesson(old, { w3: false }), Array.from({ length: 28 }, (_, i) => `w${i}`), now)
    expect(s.wordsAdded).toBe(true)
    expect(s.words.w3).toEqual({ step: 0, due: '2026-01-11' }) // an existing plan stays
    expect(view(s).due).toEqual(['w0', 'w15'])
    expect(Object.keys(s.words)).toHaveLength(28)
    save(s, store)
    expect(load(now, store)).toEqual(s)
  })
  it('that left the course do not stay due', () => {
    const s = postpone(lesson(start(), { pes: true }), ['pes', 'x'], day(3))
    expect(s.words).toEqual({ pes: { step: 0, due: '2026-04-13' } })
  })
})

describe('lessons finished before 0.4.0', () => {
  const stop = (id: string, lessons: number) => Array.from({ length: lessons }, (_, i) => `${id}-${i + 1}`)
  const unit = (id: string, ...lessons: number[]) => lessons.flatMap((n, i) => stop(`${id}-n${i + 1}`, n))
  const translated = (completed: string[]) => {
    const old = { ...start(), xp: 69, gems: 40, streak: 2, best: 2, lastDay: '2026-01-10', lessonsDone: 3, completed }
    const fromBackup = readBackup(serialize(old), now)!
    expect(load(now, memStore({ [STORAGE_KEY]: serialize(old) }))).toEqual(fromBackup)
    expect(fromBackup).toMatchObject({ xp: 69, gems: 40, streak: 2, lessonsDone: 3 })
    return fromBackup.completed
  }
  const finished = (id: string, a: number, b: number) =>
    [...stop(`${id}-a`, a), `${id}-chest-1`, ...stop(`${id}-b`, b), `${id}-review-1`, `${id}-trophy-1`]

  it('keeps finished units finished, whichever number their trophy had', () => {
    expect(translated(unit('s1u1', 4, 4, 2, 1, 1))).toEqual(finished('s1u1', 3, 3))
    expect(translated(unit('s1u8', 6, 6, 1, 2, 3, 1))).toEqual(finished('s1u8', 3, 4))
    expect(translated(unit('s3u19', 10, 1, 10, 3, 5, 1, 1))).toEqual(finished('s3u19', 4, 4))
  })
  it('keeps finished levels and starts a half-finished one over', () => {
    expect(translated(unit('s1u8', 5))).toEqual([])
    expect(translated(unit('s1u8', 6))).toEqual(stop('s1u8-a', 3))
    expect(translated(unit('s1u8', 6, 5))).toEqual(stop('s1u8-a', 3))
    expect(translated(unit('s1u8', 6, 6, 1))).toEqual([...stop('s1u8-a', 3), ...stop('s1u8-b', 4)])
    expect(translated(unit('s1u9', 6, 1, 6))).toEqual([...stop('s1u9-a', 3), ...stop('s1u9-b', 3)])
  })
  it('leaves new names alone, but finishes a won unit that has grown', () => {
    expect(translated(['s1u1-a-1', 's1u1-a-2'])).toEqual(['s1u1-a-1', 's1u1-a-2'])
    expect(translated(['s1u1-trophy-1']).sort()).toEqual(finished('s1u1', 3, 3).sort())
  })
})

describe('backup', () => {
  const played = applyResult({ ...start(), streakGoal: 7 }, r('a', 5, 5), now)
  it('restores exactly what was saved', () => {
    expect(readBackup(serialize(played), now)).toEqual(played)
  })
  it('refuses anything else, so a wrong file cannot erase progress', () => {
    for (const text of ['', 'hello', 'null', '[]', '{}', '{"v":1}', '{"v":2}', serialize({ ...played, dailyGoal: 40 }), serialize(played).replace('"xp":20', '"xp":-1'), serialize(played).slice(0, -5)]) {
      expect(readBackup(text, now), text).toBeNull()
    }
  })
  it('counts the days since an old backup as missed', () => {
    const later = readBackup(serialize({ ...played, freezes: 0 }), date('2026-02-10'))!
    expect(view(later, date('2026-02-10')).streak).toBe(0)
    expect(later.xp).toBe(20)
  })
})
