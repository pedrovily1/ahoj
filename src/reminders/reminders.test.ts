import { describe, expect, it, vi } from 'vitest'
import { applyResult, freshState, setGoal, snapshot, type ProgressState } from '../progress/progress'
import { advantage, choose, COOLDOWN_DAYS, DAY, EXPLORE, HOUR, recovery, SUCCESS, type Sent } from './choose'
import { lastLesson, storkNote } from './index'
import { fill, messages, needs, type Category } from './messages'
import { drawMood, moods } from './moods'
import { CUTOFF, DAYS, describe as describeMoment, iconFor, lookAt, makePlan, missing, QUIET, SLOTS, WIDGET, WIDGET_DONE, WIDGET_NIGHT, type ReminderSettings } from './plan'
import { sceneMoods, sceneOf } from './scenes'
import { freshReminders, parseReminders, updateReminders } from './store'
import { nearestTown } from './towns'

const settings = (more: Partial<ReminderSettings> = {}): ReminderSettings => ({ ...freshReminders().settings, perDay: 2, ...more })
const facts = { unit: 'Say hello', words: ['chlieb', 'voda'] }
// Hundreds of whole plans per test: about a second alone, but far more on a busy machine.
vi.setConfig({ testTimeout: 30_000 })

/** Repeatable "random" numbers. */
function dice(seed: number) {
  return () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
}
const lesson = { lessonId: 's1u1-1', correct: 8, total: 8, words: {} }
/** Someone with a streak of `days`, last lesson at `last`. */
function learner(days: number, last: Date, change: Partial<ProgressState> = {}) {
  let s = setGoal(freshState(last), 'streakGoal', 7, last)
  for (let i = days - 1; i >= 0; i--) s = applyResult(s, lesson, new Date(last.getFullYear(), last.getMonth(), last.getDate() - i, last.getHours(), last.getMinutes()))
  return { ...s, ...change }
}
function planFor(state: ProgressState, last: Date, more: Partial<Parameters<typeof makePlan>[0]> = {}) {
  return makePlan({ now: last, last, outlook: (at) => snapshot(state, at, []), settings: settings(), facts, history: [], lessons: [last.getTime()], random: dice(7), ...more })
}
const last = new Date(2026, 9, 14, 17, 20) // a Wednesday

describe('the plan document', () => {
  it('has 300 messages, with 1-100 in its ten categories', () => {
    expect(messages).toHaveLength(300)
    const order: Category[] = ['friendly', 'streak', 'guilt', 'passive', 'urgent', 'dramatic', 'competition', 'friends', 'rewards', 'away']
    for (let id = 1; id <= 100; id++) expect(messages[id - 1]).toMatchObject({ id, category: order[Math.floor((id - 1) / 10)] })
    expect(new Set(messages.map((m) => m.text)).size).toBe(300)
  })
  it('has the Slovakia messages', () => {
    expect(messages.slice(100, 110).map((m) => fill(m.text, { name: 'Pedro', streak: 30, city: 'Banská Bystrica' }))).toEqual([
      '🇸🇰 Pedro, five minutes closer to speaking Slovak!', "🏰 Even Spiš Castle wasn't built in a day.",
      '🥟 Can you order bryndzové halušky without switching to English yet?', "🏔️ The High Tatras can wait. Your lesson can't.",
      '👀 Still using Google Translate at Tesco?', "☕ Finish today's lesson before your second espresso.",
      '😭 Another day of saying nehovorím po slovensky?', '🔥 Protect your 30-day Slovak streak!',
      '🐻 Even the bears in the Tatras know more Slovak than you.', '🇸🇰 Imagine understanding everything around you in Banská Bystrica.',
    ])
  })
  it('keeps its times, tones and tables', () => {
    expect(Object.entries(SLOTS).map(([time, s]) => [time, s.tone])).toEqual([
      ['08:00', 'Cheerful'], ['12:00', 'Casual'], ['17:00', 'Friendly'], ['19:00', 'Encouraging'],
      ['21:00', 'Concerned'], ['22:30', 'Urgent'], ['23:30', 'Dramatic'], ['00:00', 'Consequences']])
    expect(DAYS.map((d) => [d.day, d.state])).toEqual([[1, 'Friendly'], [2, 'Concerned'], [3, 'Sad'], [4, 'Disappointed'], [5, 'Dramatic'], [6, 'Resigned'], [7, 'Farewell']])
    expect(WIDGET.map((w) => [w.time, w.mood])).toEqual([['07:00', 'happy'], ['10:00', 'studying'], ['13:00', 'watching'], ['16:00', 'concerned'],
      ['19:00', 'nervous'], ['21:00', 'crying'], ['22:00', 'angry'], ['23:00', 'panicking']])
    expect(WIDGET_DONE.mood).toBe('relaxed')
    expect([0, 1, 2, 3, 5, 7, 14].map(recovery)).toEqual([0, 0.1, 0.25, 0.45, 0.7, 0.85, 1])
    expect({ CUTOFF, COOLDOWN_DAYS, QUIET, SUCCESS }).toEqual({ CUTOFF: 7, COOLDOWN_DAYS: 14, QUIET: { from: 23, to: 8 }, SUCCESS: 2 * HOUR })
    expect(EXPLORE).toBeGreaterThanOrEqual(0.1)
    expect(EXPLORE).toBeLessThanOrEqual(0.2)
  })
})

describe('messages', () => {
  it('fill in completely, with and without a name', () => {
    const values = { streak: 5, next: 6, goal: 7, left: 2, rank: '12th', gap: 20, friend: 'Anna', unit: 'x', xpLeft: 9, days: 3, city: 'Nitra', word: 'pes', due: 4, lessons: '2 lessons', weekday: 'Monday', gems: 5, goalXp: 20 }
    for (const m of messages) {
      for (const key of needs(m.text)) expect(Object.keys(values), m.text).toContain(key)
      for (const name of ['', 'Pedro']) {
        const text = fill(m.text, { ...values, name })
        expect(text).not.toMatch(/[{}]|undefined| {2}/)
        expect(text.length, text).toBeLessThan(90)
      }
    }
    expect(fill(messages[100].text, {})).toBe('🇸🇰 Five minutes closer to speaking Slovak!')
    expect(fill(messages[9].text, { name: 'Pedro' })).toContain('Ahoj, Pedro!')
  })
})

describe('the plan', () => {
  it('sends the first reminder 24 hours after the last lesson and at most two a day', () => {
    for (let seed = 1; seed < 60; seed++) {
      const { pushes } = planFor(learner(4, last), last, { random: dice(seed) })
      expect(pushes.some((p) => p.at === '2026-10-15T17:20' && p.slot === '+24h')).toBe(true)
      for (const { at } of pushes) expect(pushes.filter((p) => p.at.slice(0, 10) === at.slice(0, 10)).length).toBeLessThanOrEqual(2)
      for (const p of pushes) {
        expect(p.at.slice(11) >= '08:00' && p.at.slice(11) < '23:00', p.at).toBe(true)
        expect(p.until > p.at && p.until.slice(11) <= '23:00').toBe(true)
      }
      expect(new Set(pushes.map((p) => p.id)).size).toBe(pushes.length)
    }
  })
  it('follows the seven days, then falls silent', () => {
    const { pushes, looks } = planFor(learner(4, last), last)
    expect(pushes.filter((p) => p.slot === '+24h').map((p) => p.id).slice(1)).toEqual([112, 113, 114, 115, 116, 117])
    expect(pushes.at(-1)!.at).toBe('2026-10-21T17:20')
    expect(looks.at(-1)).toMatchObject({ mood: 'silent', icon: 'asleep' })
  })
  it('moves out of the quiet hours', () => {
    const late = new Date(2026, 9, 14, 23, 40)
    expect(planFor(learner(2, late), late).pushes[0].at >= '2026-10-15T08:00').toBe(true)
    const night = new Date(2026, 9, 14, 0, 30)
    expect(planFor(learner(2, night), night).pushes.filter((p) => p.slot === '+24h')[0].at).toBe('2026-10-15T08:00')
  })
  it('only plans what is still to come', () => {
    const now = new Date(2026, 9, 15, 18, 0)
    for (const p of planFor(learner(4, last), last, { now }).pushes) expect(p.at > '2026-10-15T18:00').toBe(true)
  })
  it('sends nothing when off, before the first lesson, or from a group that is off', () => {
    expect(planFor(learner(1, last), last, { settings: settings({ perDay: 0 }) }).pushes).toEqual([])
    expect(planFor(freshState(last), last, { last: null }).pushes).toEqual([])
    const some = planFor(learner(9, last), last, { settings: settings({ groups: { practice: true, streak: false, rewards: false, comeback: false } }) })
    expect(some.pushes.length).toBeGreaterThan(0)
    expect(some.pushes.every((p) => p.group === 'practice')).toBe(true)
  })
  it('keeps to the chosen tone', () => {
    for (let seed = 1; seed < 40; seed++) {
      const used = planFor(learner(5, last, { freezes: 0 }), last, { random: dice(seed), settings: settings({ tone: 'gentle' }) }).pushes.map((p) => messages[p.id - 1].category)
      for (const c of ['guilt', 'passive', 'urgent', 'dramatic']) expect(used).not.toContain(c)
      expect(used.length).toBeGreaterThanOrEqual(7)
    }
  })
  it('sends the last-minute reminder only when asked and only when the streak would really end', () => {
    const at = (state: ProgressState, lastMinute: boolean, seed = 7) =>
      planFor(state, last, { random: dice(seed), settings: settings({ lastMinute }) }).pushes.filter((p) => p.at.slice(11) >= '23:00')
    expect(at(learner(5, last, { freezes: 0 }), false)).toEqual([])
    // One freeze: safe on the first night, at risk on the second.
    expect(at(learner(5, last, { freezes: 1 }), true).map((p) => p.at.slice(0, 10))).toEqual(['2026-10-16'])
    const times = new Set<string>()
    for (let seed = 1; seed < 200; seed++) {
      const found = at(learner(5, last, { freezes: 0 }), true, seed * 7919)
      expect(found).toHaveLength(1)
      const { id } = found[0]
      const time = found[0].at.slice(11)
      times.add(time)
      if (id === 42) expect(time).toBe('23:30')
      if (id === 48) expect(time).toBe('23:45')
      if (id === 50) expect(time).toBe('23:55')
    }
    expect([...times].sort()).toEqual(['23:30', '23:45', '23:55'])
  })
  it('never says anything untrue', () => {
    for (let seed = 1; seed < 80; seed++) {
      for (const freezes of [0, 1, 2]) {
        const state = learner(1 + (seed % 12), last, { freezes })
        for (const p of planFor(state, last, { random: dice(seed), settings: settings({ lastMinute: true }) }).pushes) {
          const when = messages[p.id - 1].when
          const view = snapshot(state, new Date(p.at), [])
          if (when.includes('loss')) expect(view).toMatchObject({ freezes: 0, streakStatus: 'at-risk' })
          if (when.includes('repair')) expect(view.earnBack).toBeTruthy()
          if (when.includes('frozen')) expect(view.calendar[33].status).toBe('frozen')
          expect(['competition', 'friends']).not.toContain(messages[p.id - 1].category)
          expect(p.id).not.toBe(90)
        }
      }
    }
  })
  it('does not lose an hour when the clocks change', () => {
    const before = new Date(2026, 9, 24, 18, 0) // clocks go back on 25 October in Slovakia
    expect(planFor(learner(3, before), before).pushes.filter((p) => p.slot === '+24h').map((p) => p.at.slice(11))).toEqual(Array(7).fill('18:00'))
  })
  it('says which messages wait and why', () => {
    const at = new Date(2026, 9, 15, 17, 20)
    const moment = describeMoment({ at, away: 1, view: snapshot(learner(4, last), at, []), facts, settings: settings() })
    expect(missing(messages[60], moment)).toEqual(['league', 'rank'])
    expect(missing(messages[1], moment)).toEqual([])
  })
})

describe('widget and icon', () => {
  const see = (state: ProgressState, at: Date) => lookAt(at, last, snapshot(state, at, []))
  it('relaxes after a lesson and worries in the evening', () => {
    const s = learner(4, last, { freezes: 0 })
    expect(see(s, last)).toMatchObject({ mood: 'relaxed', icon: 'happy', streak: 4 })
    expect(see(s, new Date(2026, 9, 15, 0, 0))).toMatchObject({ mood: 'silent', icon: 'normal' })
    expect(see(s, new Date(2026, 9, 15, 20, 59))).toMatchObject({ mood: 'nervous', icon: 'normal' })
    expect(see(s, new Date(2026, 9, 15, 21, 0))).toMatchObject({ mood: 'crying', icon: 'worried' })
    expect(see(s, new Date(2026, 9, 16, 9, 0))).toMatchObject({ icon: 'sad', streak: 0 })
    expect(see(s, new Date(2026, 9, 22, 9, 0))).toMatchObject({ mood: 'silent', icon: 'asleep' })
  })
  it('puts on the woolly hat after a freeze', () => {
    const at = new Date(2026, 9, 16, 9, 0)
    expect(iconFor(at, 2, snapshot(learner(4, last, { freezes: 1 }), at, []))).toBe('frozen')
  })
  it('has a drawing for every mood', () => {
    expect(moods).toHaveLength(17)
    for (const m of moods) expect(drawMood(m).length).toBeGreaterThan(10)
  })
})

describe('choosing', () => {
  const at = last.getTime()
  const sent = (id: number, days: number, could: Category[]): Sent => ({ at: at - days * DAY, id, slot: '+24h', could })
  it('never repeats a message within 14 days while others are left', () => {
    const pool = messages.slice(0, 10)
    const history = pool.slice(0, 9).map((m, i) => sent(m.id, i + 1, ['friendly']))
    for (let seed = 1; seed < 30; seed++) expect(choose(pool, at, history, [], dice(seed))!.message.id).toBe(10)
    expect(choose(pool, at, [...history, sent(10, 13, ['friendly'])], [], dice(1))!.message.id).toBe(10)
    expect(choose([], at, [], [])).toBeNull()
  })
  it('learns which kind works on this phone', () => {
    const pool = [...messages.slice(0, 10), ...messages.slice(30, 40)]
    const history: Sent[] = []
    const lessons: number[] = []
    for (let i = 0; i < 30; i++) {
      const funny = i % 2 === 0
      const s = sent(funny ? 31 + (i % 10) : 1 + (i % 10), 30 + i, funny ? ['passive', 'friendly'] : ['friendly', 'passive'])
      history.push(s)
      if (funny) lessons.push(s.at + HOUR)
    }
    expect(advantage(history, lessons, (s) => s.could[0] === 'passive', (s) => s.could.includes('passive'))).toBeGreaterThan(0.5)
    let funny = 0
    for (let seed = 1; seed <= 200; seed++) if (choose(pool, at, history, lessons, dice(seed * 104729))!.message.category === 'passive') funny++
    expect(funny).toBeGreaterThan(160)
    expect(funny).toBeLessThan(200) // still tries the others
  })
})

describe('saved reminders', () => {
  it('survive damage', () => {
    for (const raw of [null, '', '{', '[]', 'null', '7', '{"settings":[],"history":{},"lessons":"x"}']) expect(parseReminders(raw)).toEqual(freshReminders())
    const odd = parseReminders('{"settings":{"perDay":9,"tone":"loud","name":"Pedro"},"lessons":[1,"2",null],"history":[{"at":1},{"at":1,"id":2,"slot":"+24h","could":["friendly"]}]}')
    expect(odd.settings).toMatchObject({ perDay: 0, tone: 'dramatic', name: 'Pedro' })
    expect(odd.lessons).toEqual([1])
    expect(odd.history).toHaveLength(1)
    expect(parseReminders(JSON.stringify(odd))).toEqual(odd)
  })
})

describe('the stork in the app', () => {
  const at = (days: number) => new Date(last.getFullYear(), last.getMonth(), last.getDate() + days, 9)
  const note = (days: number) => {
    const state = learner(12, last)
    updateReminders({ settings: settings(), lessons: [last.getTime()], greeted: '' })
    return storkNote(snapshot(state, at(days), []) as never, [], at(days))
  }

  it('says one thing a day until the lesson is done', () => {
    expect(note(0)).toBeNull()
    expect(note(1)?.text).toBeTruthy()
    updateReminders({ greeted: '2026-10-15' })
    expect(storkNote(snapshot(learner(12, last), at(1), []) as never, [], at(1))).toBeNull()
  })

  it('welcomes back, and most of all after the silence', () => {
    expect(note(4)?.mood).toBe('welcome')
    expect(note(CUTOFF + 1)?.text).toMatch(/^YOU'RE BACK! I knew you'd return!/)
  })

  it('knows the last lesson, also from before the reminders', () => {
    const calendar = [{ day: '2026-10-13', status: 'done' }, { day: '2026-10-14', status: 'open' }] as never
    expect(lastLesson({ calendar }, [])).toEqual(new Date(2026, 9, 13, 17))
    expect(lastLesson({ calendar }, [last.getTime()])).toEqual(last)
    expect(lastLesson({ calendar: [] }, [])).toBeNull()
  })

  it('names a town only near one', () => {
    expect(nearestTown(48.72, 21.26)).toBe('Košice')
    expect(nearestTown(49.05, 20.31)).toBe('Poprad')
    expect(nearestTown(50.08, 14.43)).toBeUndefined() // Prague
  })
})

it('has its own landmark for every moment of the widget', () => {
  const shown = [...WIDGET, WIDGET_DONE, WIDGET_NIGHT].map((w) => w.mood)
  expect([...sceneMoods].sort()).toEqual([...shown].sort())
  expect(new Set(shown.map((m) => sceneOf(m).name)).size).toBe(shown.length)
  for (const m of shown) for (const { d } of sceneOf(m).paths) expect(d).not.toMatch(/undefined|NaN/)
})
