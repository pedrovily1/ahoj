import { afterEach, expect, it, vi } from 'vitest'
import { bestVoice, canRecognise, readAloud, recognise, saidIt, speak } from './speech'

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

it('reads line by line, and another sound ends the reading without being cut off', async () => {
  const said: string[] = []
  let current: { text: string; onend?(): void; onerror?(): void } | undefined
  vi.stubGlobal('SpeechSynthesisUtterance', class { text: string; constructor(text: string) { this.text = text } })
  vi.stubGlobal('speechSynthesis', {
    getVoices: () => [voice('sk-SK', 'Laura')],
    speak: (u: typeof current) => { said.push(u!.text); current = u },
    cancel: () => { current?.onerror?.(); current = undefined },
  })
  const next = async () => { current?.onend?.(); await new Promise((r) => setTimeout(r)) }

  const marks: number[] = []
  readAloud(['a', 'b'], (i) => marks.push(i))
  await next()
  await next()
  expect([said, marks]).toEqual([['a', 'b'], [0, 1, -1]])

  const stop = readAloud(['c', 'd'], (i) => marks.push(i))
  stop()
  void speak('word')
  await new Promise((r) => setTimeout(r))
  expect(said).toEqual(['a', 'b', 'c', 'word'])
  expect(current?.text).toBe('word')
  expect(marks.slice(3)).toEqual([0, -1])
})
