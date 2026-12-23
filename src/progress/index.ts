import { useEffect, useRef, useState } from 'react'
import { sections } from '../content'
import { slotIds } from '../course'
import type { Progress } from '../types'
import {
  advance, applyChest, applyResult, buy, claimQuest, claimTimedChest, setGoal,
  snapshot, type ProgressState,
} from './progress'
import { load, readBackup, save, serialize } from './storage'

export { isUnlocked } from './progress'

const nodes = sections.flatMap(s => s.units.flatMap(u => u.nodes))
const trophies = nodes.filter(n => n.kind === 'trophy').flatMap(slotIds)
const practice = new Set(nodes.filter(n => n.kind === 'review' || n.kind === 'practice').flatMap(slotIds))

export function useProgress(): Progress {
  const [{ state, asOf }, setState] = useState(() => {
    const asOf = new Date()
    return { state: load(asOf), asOf }
  })
  // Synchronous purchases must see earlier actions in the same React batch.
  const current = useRef(state)
  function update(rule: (s: ProgressState, now: Date) => ProgressState) {
    const before = current.current
    const now = new Date()
    const next = rule(before, now)
    current.current = next
    setState({ state: next, asOf: now })
    return next.gems < before.gems
  }

  useEffect(() => {
    save(state)
    const now = new Date()
    const boundary = new Date(now)
    boundary.setHours(now.getHours() < 12 ? 12 : 24, 0, 0, 0)
    const refresh = () => update(advance)
    const timer = window.setTimeout(refresh, Math.min(boundary.getTime(), state.boost || Infinity) - now.getTime())
    window.addEventListener('focus', refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [state])

  return {
    ...snapshot(state, asOf, trophies),
    record(result) { update((s, now) => applyResult(s, result, now, practice.has(result.lessonId))) },
    openChest(id) { update((s, now) => applyChest(s, id, now)) },
    setDailyGoal(xp) { update((s, now) => setGoal(s, 'dailyGoal', xp, now)) },
    setStreakGoal(days) { update((s, now) => setGoal(s, 'streakGoal', days, now)) },
    claimQuest(id) { update((s, now) => claimQuest(s, id, now)) },
    claimTimedChest() { update(claimTimedChest) },
    buy(item) { return update((s, now) => buy(s, item, now)) },
    backup: () => serialize(current.current),
    checkBackup(text) {
      const now = new Date()
      const saved = readBackup(text, now)
      return saved && { xp: saved.xp, lessonsDone: saved.lessonsDone, streak: snapshot(saved, now, trophies).streak }
    },
    restore(text) {
      const saved = readBackup(text, new Date())
      if (saved) update(() => saved)
    },
  }
}
