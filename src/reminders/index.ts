// Keeps the phone's plan up to date with the learner's progress.
import { useEffect } from 'react'
import { begunUnits, slotIds } from '../course'
import { useSetting } from '../settings'
import type { Progress, Section } from '../types'
import { choose, DAY } from './choose'
import { device } from './device'
import { fill, messages, needs } from './messages'
import type { Mood } from './moods'
import { CUTOFF, describe, missing, makePlan, stamp, type Facts, type Plan } from './plan'
import { getReminders, parseReminders, updateReminders, useReminders, type ReminderState } from './store'

export { device } from './device'

/** When the last lesson was finished. Lessons from before the reminders only left their day, so they count as 17:00. */
export function lastLesson(progress: Pick<Progress, 'calendar'>, lessons: number[]): Date | null {
  const known = lessons.length ? new Date(Math.max(...lessons)) : null
  const day = progress.calendar.findLast((d) => d.status === 'done')?.day
  if (!day || (known && stamp(known).slice(0, 10) >= day)) return known
  return new Date(`${day}T17:00`)
}

export function factsOf(progress: Progress, sections: Section[], state: ReminderState): Facts {
  const units = sections.flatMap((s) => s.units).filter((u) => u.ready)
  const unit = begunUnits(sections, progress.completed).length
    ? units.find((u) => u.nodes.flatMap(slotIds).some((id) => !progress.completed.includes(id))) : undefined
  return {
    unit: unit?.title,
    words: Object.keys(progress.words).filter((w) => w.length <= 14 && progress.words[w].step > 0).slice(0, 40),
    city: state.settings.place && state.city ? state.city : undefined,
  }
}

export function planNow(progress: Progress, sections: Section[], now = new Date()): Plan {
  const state = getReminders()
  return makePlan({
    now, last: lastLesson(progress, state.lessons), outlook: progress.outlook, settings: state.settings,
    facts: factsOf(progress, sections, state), history: state.history, lessons: state.lessons,
  })
}

export function noteLesson() {
  updateReminders({ lessons: [...getReminders().lessons, Date.now()] })
}

/** Sends the phone a new plan whenever progress or the settings change, and learns what it has shown. */
export function useReminderPlan(progress: Progress, sections: Section[]) {
  const { settings, lessons, city } = useReminders()
  const dev = useSetting('dev')
  useEffect(() => {
    const phone = device()
    if (!phone) return
    const sync = () => {
      if (document.visibilityState === 'hidden') return
      const { history } = parseReminders(`{"history":${phone.takeSent()}}`)
      if (history.length) updateReminders({ history: [...getReminders().history, ...history] })
      phone.setPlan(JSON.stringify(planNow(progress, sections)))
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `progress` is new on every render; these are what a plan depends on
  }, [progress.xp, progress.streak, progress.streakStatus, progress.gems, progress.freezes, progress.dailyGoal, progress.due.length, settings, lessons, city])

  // Leaving developer mode ends every test.
  useEffect(() => {
    if (dev) return
    device()?.testLook('')
    device()?.test('[]')
  }, [dev])
}

export interface Note { text: string; mood: Mood }

/** The stork's word on opening the app: a welcome after days away, otherwise once a day while today's lesson is missing. */
export function storkNote(progress: Progress, sections: Section[], now = new Date()): Note | null {
  const state = getReminders()
  const last = lastLesson(progress, state.lessons)
  if (!last || state.greeted === stamp(now).slice(0, 10) || progress.streakStatus === 'extended') return null
  const noon = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime()
  const away = Math.round((noon(now) - noon(last)) / DAY)
  const back = away >= 3
  if (!back && !state.settings.perDay) return null
  const moment = describe({ at: now, away, view: progress, facts: factsOf(progress, sections, state), settings: state.settings })
  const pool = messages.filter((m) => (back ? m.when.includes('back') : ['friendly', 'streak', 'rewards'].includes(m.category) && !missing(m, moment).length))
  const first = away > CUTOFF && pool.find((m) => m.id === 118) // the big welcome after the silence
  const choice = first ? { message: first, could: [first.category] } : choose(pool, now.getTime(), state.history, state.lessons)
  return choice && { text: fill(choice.message.text, moment.values), mood: back ? 'welcome' : needs(choice.message.text).includes('streak') ? 'happy' : 'encouraging' }
}
