import { useCallback, useEffect, useState } from 'react'
import { sections } from '../content'
import { REVIEW_ID, slotIds } from '../course'
import type { Progress } from '../types'
import {
  addWords, advance, applyChest, applyResult, buy, claimQuest, claimTimedChest, postpone, setGoal,
  snapshot, type ProgressState,
} from './progress'
import { deleteOriginal, load, openProgress, readBackup, readOriginal, serialize, STORAGE_KEY } from './storage'

export { isUnlocked } from './progress'

const nodes = sections.flatMap(s => s.units.flatMap(u => u.nodes))
const trophies = nodes.filter(n => n.kind === 'trophy').flatMap(slotIds)
const reviews = new Set([...nodes.filter(n => n.kind === 'review').flatMap(slotIds), REVIEW_ID])

export function useProgress(): Progress {
  const [saved] = useState(() => openProgress(new Date()))
  const [{ state, asOf }, setState] = useState(() => ({ state: saved.state(), asOf: new Date() }))
  const update = useCallback((rule: (s: ProgressState, now: Date) => ProgressState) => {
    const now = new Date()
    const { before, state } = saved.update(rule, now)
    setState({ state, asOf: now })
    return state.gems < before.gems
  }, [saved])

  useEffect(() => {
    const now = new Date()
    const boundary = new Date(now)
    boundary.setHours(now.getHours() < 12 ? 12 : 24, 0, 0, 0)
    const refresh = () => update(advance)
    // Another window saved. This only shows it: writing here could make two windows wake each other forever.
    const otherWindow = (e: StorageEvent) => {
      const now = new Date()
      if (e.key === STORAGE_KEY && e.newValue) setState({ state: load(now), asOf: now })
    }
    const timer = window.setTimeout(refresh, Math.min(boundary.getTime(), state.boost || Infinity) - now.getTime())
    window.addEventListener('focus', refresh)
    window.addEventListener('storage', otherWindow)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('storage', otherWindow)
    }
  }, [state, update])

  return {
    ...snapshot(state, asOf, trophies),
    record(result) {
      // Playing a finished lesson again is practice too.
      update((s, now) => applyResult(s, result, now, reviews.has(result.lessonId) || s.completed.includes(result.lessonId)))
    },
    addWords(keys) { update((s, now) => addWords(s, keys, now)) },
    postpone(keys) { update((s, now) => postpone(s, keys, now)) },
    openChest(id) { update((s, now) => applyChest(s, id, now)) },
    setDailyGoal(xp) { update((s, now) => setGoal(s, 'dailyGoal', xp, now)) },
    setStreakGoal(days) { update((s, now) => setGoal(s, 'streakGoal', days, now)) },
    claimQuest(id) { update((s, now) => claimQuest(s, id, now)) },
    claimTimedChest() { update(claimTimedChest) },
    buy(item) { return update((s, now) => buy(s, item, now)) },
    backup: () => serialize(saved.update(advance, new Date()).state),
    checkBackup(text) {
      const now = new Date()
      const file = readBackup(text, now)
      return file && { xp: file.xp, lessonsDone: file.lessonsDone, streak: snapshot(file, now, trophies).streak }
    },
    restore(text) {
      const file = readBackup(text, new Date())
      if (file) update(() => file)
    },
    outlook: (at) => snapshot(state, at, trophies),
    original: readOriginal(),
    deleteOriginal() {
      deleteOriginal()
      update(advance)
    },
  }
}
