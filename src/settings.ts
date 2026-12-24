// Device settings, kept apart from progress so they can never damage it.
import { useSyncExternalStore } from 'react'

const defaults = {
  /** Developer mode: open any lesson and postcard, see the answers, save nothing. */
  dev: false,
  /** Right, wrong and finish sounds in lessons. */
  sounds: true,
  /** The learner has read the note about the microphone. */
  micNote: false,
  /** The learner has read that the device has no Slovak voice. */
  voiceNote: false,
}
type Settings = typeof defaults

const KEY = 'ahoj.settings.v1'

export function parseSettings(raw: string | null): Settings {
  const out = { ...defaults }
  try {
    const saved = JSON.parse(raw ?? '{}') as Record<string, unknown> | null
    for (const key of Object.keys(defaults) as (keyof Settings)[]) {
      const value = saved?.[key]
      if (typeof value === 'boolean') out[key] = value
    }
  } catch {
    // Damaged settings: start from the defaults.
  }
  return out
}

function read() {
  try {
    return parseSettings(globalThis.localStorage?.getItem(KEY) ?? null)
  } catch {
    return { ...defaults } // storage blocked
  }
}

let current = read()
const listeners = new Set<() => void>()

export const getSetting = (key: keyof Settings) => current[key]

export function setSetting(key: keyof Settings, value: boolean) {
  current = { ...current, [key]: value }
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(current))
  } catch {
    // Private mode: keep the setting until the page closes.
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export const useSetting = (key: keyof Settings) => useSyncExternalStore(subscribe, () => current[key])
