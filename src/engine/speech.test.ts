import { afterEach, expect, it, vi } from 'vitest'
import { bestVoice, canRecognise, recognise, saidIt } from './speech'

const voice = (lang: string, name: string) => ({ lang, name })

it('prefers a natural Slovak voice and never another language', () => {
  expect(bestVoice([voice('cs-CZ', 'Zuzana'), voice('sk-SK', 'Laura'), voice('sk_SK', 'Google slovenčina')])?.name).toBe('Google slovenčina')
  expect(bestVoice([voice('sk-SK', 'Laura (compact)'), voice('sk', 'Laura')])?.name).toBe('Laura')
  expect(bestVoice([voice('en-US', 'Natural'), voice('sl-SI', 'Tina')])).toBeUndefined()
})

it('accepts speech that has most of the words', () => {
  expect(saidIt(['toto je moj brat'], 'Toto je môj brat.')).toBe(true)
  expect(saidIt(['nič', 'toto je mój prát'], 'Toto je môj brat.')).toBe(true)
  expect(saidIt(['mám 5 bratov'], 'Mám päť bratov.')).toBe(true)
  expect(saidIt(['toto'], 'Toto je môj brat.')).toBe(false)
  expect(saidIt([], 'Ahoj')).toBe(false)
})

class Fake {
  static last: Fake
  onresult?: (e: unknown) => void
  onerror?: (e: unknown) => void
  onend?: () => void
  constructor() { Fake.last = this }
  start() {}
  abort() {}
}
afterEach(() => vi.unstubAllGlobals())

it('reports guesses once, silence as no guesses, and stops offering a blocked microphone', () => {
  expect(canRecognise()).toBe(false)
  vi.stubGlobal('SpeechRecognition', Fake)
  expect(canRecognise()).toBe(true)

  const done = vi.fn()
  recognise(done)
  Fake.last.onresult?.({ results: [[{ transcript: 'ahoj' }, { transcript: 'a hoj' }]] })
  Fake.last.onend?.()
  expect(done.mock.calls).toEqual([[['ahoj', 'a hoj']]])

  const silent = vi.fn()
  recognise(silent)
  Fake.last.onend?.()
  expect(silent).toHaveBeenCalledWith([])
  expect(canRecognise()).toBe(true)

  const denied = vi.fn()
  recognise(denied)
  Fake.last.onerror?.({ error: 'not-allowed' })
  expect(denied).toHaveBeenCalledWith(null)
  expect(canRecognise()).toBe(false)
})
