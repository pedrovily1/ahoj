// Gems on their way to the counter. Progress has them already; this only decides what the screen shows meanwhile.
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent as Press } from 'react'
import { play } from '../engine/sounds'
import type { Progress } from '../types'

export interface Flight {
  id: number
  amount: number
  /** Where they come from, in the window. */
  x: number
  y: number
}

/** When the first gem lands, how long the counter then runs, and how long the result stays, in ms. */
export const LAND = 850
const COUNT = 550
const STAY = 900

let state = { flights: [] as Flight[], shown: 0, total: 0 }
const listeners = new Set<() => void>()
function set(change: Partial<typeof state>) {
  state = { ...state, ...change }
  for (const listener of listeners) listener()
}
function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}
export const useFlights = () => useSyncExternalStore(subscribe, () => state)

/** A few gems stand for the amount: enough to feel like more, never a crowd. */
export const gemsToDraw = (amount: number) => Math.min(12, Math.max(4, Math.round(amount / 3)))

/** The number on the counter, `done` (0 to 1) of the way through. Slows down at the end and always arrives exactly. */
export const countAt = (from: number, to: number, done: number) =>
  Math.round(from + (to - from) * (1 - (1 - Math.min(1, Math.max(0, done))) ** 2))

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let ids = 0
let running = 0

export function flyGems(from: number, to: number, x: number, y: number) {
  const id = ++ids
  const still = calm()
  set({ flights: [...state.flights, { id, amount: to - from, x, y }], shown: state.flights.length ? state.shown : from, total: to })
  play('gems')
  setTimeout(() => {
    const start = performance.now()
    const first = state.shown
    const run = ++running // a newer flight takes over the counter
    const step = (now: number) => {
      if (run !== running) return
      const done = still ? 1 : (now - start) / COUNT
      set({ shown: countAt(first, to, done) })
      if (done < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, still ? 0 : LAND)
  setTimeout(() => set({ flights: state.flights.filter((f) => f.id !== id) }), LAND + COUNT + STAY)
}

const middle = (box: DOMRect) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 })

const chestOf = (button: Element) => button.closest('li, section')?.querySelector('[data-chest]') ?? null

/** Lets the gems of a chest or quest fly out of its chest. Nothing else that changes gems does this. */
export function useGemFlights(progress: Progress): Progress {
  const tapped = useRef({ x: 0, y: 0, chest: null as Element | null })
  const collectedAt = useRef(-Infinity)
  const before = useRef(progress.gems)

  useEffect(() => {
    function remember(e: MouseEvent) {
      const button = (e.target as Element).closest('button')
      if (button) tapped.current = { ...middle(button.getBoundingClientRect()), chest: chestOf(button) }
    }
    document.addEventListener('click', remember, true)
    return () => document.removeEventListener('click', remember, true)
  }, [])

  // Before the browser paints, so the counter never flashes the new number first.
  useLayoutEffect(() => {
    const from = before.current
    before.current = progress.gems
    if (progress.gems > from && performance.now() - collectedAt.current < 1000) {
      const { chest } = tapped.current
      const { x, y } = chest?.isConnected ? middle(chest.getBoundingClientRect()) : tapped.current
      flyGems(from, progress.gems, x, y)
    }
    collectedAt.current = -Infinity
  }, [progress.gems])

  const collect = () => { collectedAt.current = performance.now() }
  return {
    ...progress,
    openChest(id) { collect(); progress.openChest(id) },
    claimQuest(id) { collect(); progress.claimQuest(id) },
    claimTimedChest() { collect(); progress.claimTimedChest() },
  }
}

/** Developer mode: opens a chest for a moment and plays its gems, as often as you like. Nothing is saved. */
export function useGemTest(gems: number) {
  const [presses, setPresses] = useState(0)
  useEffect(() => {
    if (!presses) return
    const timer = setTimeout(() => setPresses(0), LAND + COUNT + STAY)
    return () => clearTimeout(timer)
  }, [presses])
  return {
    testing: presses > 0,
    test(e: Press, amount: number) {
      const { x, y } = middle((chestOf(e.currentTarget) ?? e.currentTarget).getBoundingClientRect())
      const from = state.flights.length ? state.total : gems
      flyGems(from, from + amount, x, y)
      setPresses((n) => n + 1)
    },
  }
}
