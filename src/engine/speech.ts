// The device's own Slovak voice, and the browser's Slovak speech recognition.
import { normalize, oneEdit, stripMarks } from './check'
import { tokens } from './vocab'

const synth = () => globalThis.speechSynthesis as SpeechSynthesis | undefined

/** The best Slovak voice: higher-quality ones say so in their name. */
export function bestVoice<V extends { lang: string; name: string }>(voices: V[]): V | undefined {
  const quality = (v: V) => (/natural|neural|premium|enhanced|online|google/i.test(v.name) ? 2 : /compact|espeak/i.test(v.name) ? 0 : 1)
  return voices.filter((v) => /^sk(?![a-z])/i.test(v.lang)).sort((a, b) => quality(b) - quality(a))[0]
}

/** True only when the device has listed its voices and none is Slovak. Some never list any but still speak. */
export function lacksSlovakVoice(): boolean {
  const s = synth()
  if (!s) return true
  const voices = s.getVoices()
  return voices.length > 0 && !bestVoice(voices)
}

// Some browsers load voices only after the first request, so ask early.
synth()?.getVoices()

let saying: SpeechSynthesisUtterance | undefined
const listeners = new Set<() => void>()
function setSaying(utterance?: SpeechSynthesisUtterance) {
  saying = utterance
  for (const listener of listeners) listener()
}
/** For useSyncExternalStore: whether Slovak is being spoken right now. */
export const isSpeaking = () => !!saying
export function onSpeaking(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Resolves when the sentence has been said, was stopped, or cannot be said on this device. */
export function speak(sk: string, rate = 0.9): Promise<void> {
  const s = synth()
  if (!s || lacksSlovakVoice()) return Promise.resolve() // Another language's voice would teach the wrong sounds.
  const utterance = new SpeechSynthesisUtterance(sk)
  utterance.lang = 'sk-SK'
  utterance.rate = rate
  utterance.voice = bestVoice(s.getVoices()) ?? null
  return new Promise((done) => {
    utterance.onend = utterance.onerror = () => {
      if (saying === utterance) setSaying() // and not when the next sentence has cut it off
      done()
    }
    s.cancel()
    setSaying(utterance)
    s.speak(utterance)
  })
}

export function hush() {
  synth()?.cancel()
  if (saying) setSaying()
}

/** Says lines one after another; `onLine` gets the line being said, and -1 at the end. Returns a function that lets no further line start. */
export function readAloud(lines: string[], onLine: (line: number) => void): () => void {
  let on = true
  void (async () => {
    for (let i = 0; on && i < lines.length; i++) {
      onLine(i)
      await speak(lines[i])
    }
    onLine(-1)
  })()
  return () => { on = false }
}

/** Call from a tap: iPhones allow speech later only after one utterance started by the learner. */
export function unlockSpeech() {
  const s = synth()
  if (!s || s.speaking) return
  const silent = new SpeechSynthesisUtterance(' ')
  silent.volume = 0
  s.speak(silent)
}

interface Recognition {
  lang: string
  maxAlternatives: number
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  abort(): void
}
const Recogniser = () => {
  const g = globalThis as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
  return g.SpeechRecognition ?? g.webkitSpeechRecognition
}

let blocked = false // no permission, no Slovak or no connection: stop offering it until the page reloads
export const canRecognise = () => !blocked && !!Recogniser()

/** Listens for one Slovak sentence. `done` gets every guess, or null when recognition is unavailable. Returns a cancel function. */
export function recognise(done: (heard: string[] | null) => void): () => void {
  const Recognise = Recogniser()
  if (!Recognise) {
    done(null)
    return () => {}
  }
  hush()
  const r = new Recognise()
  let finished = false
  const finish = (heard: string[] | null) => {
    if (finished) return
    finished = true
    if (!heard) blocked = true
    done(heard)
  }
  r.lang = 'sk-SK'
  r.maxAlternatives = 5
  r.onresult = (e) => finish(Array.from(e.results[0] ?? [], (guess) => guess.transcript))
  r.onerror = (e) => finish(e.error === 'no-speech' || e.error === 'aborted' ? [] : null)
  r.onend = () => finish([])
  try {
    r.start()
  } catch {
    finish(null)
  }
  return () => {
    finished = true
    r.abort()
  }
}

/** Forgiving on purpose: recognition mishears, so most of the words in any one guess are enough. */
export function saidIt(heard: string[], sk: string): boolean {
  const target = tokens(sk).map(stripMarks)
  return heard.some((guess) => {
    const words = tokens(normalize(guess)).map(stripMarks)
    let hits = 0
    for (const word of target) {
      // Recognisers often write numbers as digits ("päť" -> "5").
      const at = words.findIndex((w) => w === word || oneEdit(w, word) || /^\d+$/.test(w))
      if (at < 0) continue
      words.splice(at, 1)
      hits++
    }
    return hits > 0 && hits / target.length >= 0.6
  })
}
