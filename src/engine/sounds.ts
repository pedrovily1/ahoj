// Short lesson sounds, made on the fly so there is nothing to download.
import { getSetting } from '../settings'

type Note = [hz: number, at: number, length: number]
const SOUNDS = {
  right: [[660, 0, 0.12], [990, 0.09, 0.22]],
  wrong: [[260, 0, 0.16], [196, 0.13, 0.26]],
  pair: [[880, 0, 0.12]],
  gems: [[1319, 0, 0.1], [1568, 0.07, 0.12]], // out of the chest
  landed: [[1976, 0, 0.1], [2349, 0.1, 0.1], [2637, 0.2, 0.3]], // on the counter
  rattle: [[150, 0, 0.07], [196, 0.08, 0.07], [150, 0.16, 0.07], [220, 0.24, 0.08]],
  burst: [[98, 0, 0.35], [523, 0.02, 0.5], [784, 0.08, 0.5], [1047, 0.14, 0.6]],
  finish: [[523, 0, 0.16], [659, 0.12, 0.16], [784, 0.24, 0.16], [1047, 0.36, 0.45]],
} satisfies Record<string, Note[]>

let audio: AudioContext | undefined

export function play(sound: keyof typeof SOUNDS) {
  if (!getSetting('sounds') || !globalThis.AudioContext) return
  audio ??= new AudioContext()
  void audio.resume()
  for (const [hz, at, length] of SOUNDS[sound]) {
    const start = audio.currentTime + at
    const tone = audio.createOscillator()
    const volume = audio.createGain()
    tone.type = 'triangle'
    tone.frequency.value = hz
    volume.gain.setValueAtTime(0.0001, start)
    volume.gain.exponentialRampToValueAtTime(0.16, start + 0.015)
    volume.gain.exponentialRampToValueAtTime(0.0001, start + length)
    tone.connect(volume).connect(audio.destination)
    tone.start(start)
    tone.stop(start + length)
  }
}
