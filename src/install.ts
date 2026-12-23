// Putting Ahoj on the home screen, and using it without internet (pwa/sw.js).
import { useSyncExternalStore } from 'react'

interface InstallPrompt extends Event {
  prompt(): Promise<unknown>
}

const nav = globalThis.navigator as (Navigator & { standalone?: boolean }) | undefined

let state = {
  /** Opened from the home screen, or as its own window. */
  installed: !!nav?.standalone || !!globalThis.matchMedia?.('(display-mode: standalone)').matches,
  /** The browser can show its own install question. */
  prompt: null as InstallPrompt | null,
  /** The whole course is saved on this device. */
  offline: false,
}
const listeners = new Set<() => void>()
function set(change: Partial<typeof state>) {
  state = { ...state, ...change }
  for (const listener of listeners) listener()
}

/** iPads say they are Macs, but Macs have no touch screen. */
export const isApple = () => /iphone|ipad|ipod/i.test(nav?.userAgent ?? '') || (/mac/i.test(nav?.userAgent ?? '') && (nav?.maxTouchPoints ?? 0) > 1)

/** Call once, at start: browsers offer the install question early. */
export function setUpInstall() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    set({ prompt: e as InstallPrompt })
  })
  window.addEventListener('appinstalled', () => set({ installed: true, prompt: null }))
  if (state.installed) void nav?.storage?.persist?.().catch(() => {}) // ask the browser not to clear progress
  if (!import.meta.env.PROD || !nav?.serviceWorker) return
  window.addEventListener('load', () => {
    nav.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {}) // works online without it
    void nav.serviceWorker.ready.then(() => set({ offline: true }))
  })
}

export async function install() {
  const { prompt } = state
  set({ prompt: null }) // a browser's question works only once
  await prompt?.prompt()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}
export const useInstall = () => useSyncExternalStore(subscribe, () => state)
