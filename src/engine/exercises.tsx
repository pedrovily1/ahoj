import { useEffect, useState } from 'react'
import type { Exercise } from '../types'
import { shuffle } from './session'
import { buildTiles } from './tiles'

type Kind<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>
type TextProps = { value: string; onChange(value: string): void }

export function speak(sk: string): void {
  if (!globalThis.speechSynthesis || !globalThis.SpeechSynthesisUtterance) return
  const utterance = new SpeechSynthesisUtterance(sk)
  utterance.lang = 'sk-SK'
  utterance.rate = 0.9
  utterance.voice = speechSynthesis.getVoices().find(v => /^sk(-|$)/i.test(v.lang)) ?? null
  speechSynthesis.cancel()
  speechSynthesis.speak(utterance)
}

export const button = 'min-h-12 rounded-2xl border-b-4 px-4 py-3 font-bold enabled:cursor-pointer enabled:active:translate-y-0.5'
const heading = 'text-2xl font-bold'
function tile(selected: boolean) {
  return button + ' border-2 wrap-anywhere ' + (selected
    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
    : 'border-slate-200 bg-white text-slate-800 enabled:hover:bg-slate-50')
}

export function Choice({ exercise, selected, pick }: {
  exercise: Kind<'choice'>; selected: number; pick(index: number): void
}) {
  // Shuffled display order, so the answer's position in the content is never a tell.
  const [order] = useState(() => shuffle(exercise.choices.map((_, i) => i)))
  return <>
    <h2 className={heading}>{exercise.prompt}</h2>
    {order.map(i =>
      <button key={i} type="button" className={tile(selected === i)}
        aria-pressed={selected === i} onClick={() => pick(i)}>{exercise.choices[i]}</button>)}
  </>
}

function Answer({ value, onChange, lang }: TextProps & { lang: string }) {
  const label = lang === 'sk' ? 'Your answer in Slovak' : 'Your answer in English'
  return <input autoFocus lang={lang} value={value} onChange={e => onChange(e.target.value)}
    autoComplete="off" spellCheck={false} aria-label={label} placeholder={label}
    className="w-full rounded-2xl border-2 border-slate-300 p-4 text-lg focus:border-emerald-500" />
}

export function Translate({ exercise, exercises, keyboard, toggle, value, onChange }: TextProps & {
  exercise: Kind<'translate'>; exercises: Exercise[]; keyboard: boolean; toggle(): void
}) {
  const slovak = exercise.from === 'en'
  const lang = slovak ? 'sk' : 'en'
  const [tiles] = useState(() => buildTiles(exercise, exercises))
  const [chosen, setChosen] = useState<number[]>([])
  const [draft, setDraft] = useState('')

  function joined(indices: number[]) {
    return indices.map(i => tiles[i]).join(' ')
  }

  function word(i: number) {
    const used = chosen.includes(i)
    return <button key={i} type="button" className={tile(used)} aria-pressed={used}
      onClick={() => {
        const next = used ? chosen.filter(id => id !== i) : [...chosen, i]
        setChosen(next)
        onChange(joined(next))
      }}>{tiles[i]}</button>
  }

  return <>
    <h2 className={heading}>Translate into {slovak ? 'Slovak' : 'English'}</h2>
    <p className="text-xl" lang={exercise.from}>{exercise.prompt}</p>
    {keyboard ? <Answer value={value} onChange={onChange} lang={lang} /> : <>
      <div role="group" aria-label="Your answer" lang={lang}
        className="flex min-h-16 flex-wrap gap-2 border-b-2 border-slate-200 pb-2">
        {chosen.map(word)}
      </div>
      <div role="group" aria-label="Word bank" lang={lang} className="flex flex-wrap gap-2">
        {tiles.map((_, i) => !chosen.includes(i) && word(i))}
      </div>
    </>}
    <button type="button" className={button + ' border-slate-200 text-slate-700'} onClick={() => {
      if (keyboard) setDraft(value)
      onChange(keyboard ? joined(chosen) : draft)
      toggle()
    }}>{keyboard ? 'Use word bank' : 'Use keyboard'}</button>
  </>
}

export function Listen({ sk, ...props }: TextProps & { sk: string }) {
  useEffect(() => {
    speak(sk)
    return () => globalThis.speechSynthesis?.cancel()
  }, [sk])
  return <>
    <h2 className={heading}>Type what you hear</h2>
    <button type="button" className={tile(false)} onClick={() => speak(sk)}>▶ Replay</button>
    <Answer {...props} lang="sk" />
  </>
}

export function Match({ pairs, links, update }: {
  pairs: Kind<'match'>['pairs']; links: number[]; update(links: number[]): void
}) {
  const [left, select] = useState(-1)
  const [order] = useState(() => shuffle(pairs.map((_, i) => i)))

  function pair(right: number) {
    update(links.map((current, i) => i === left ? right : current === right ? -1 : current))
    select(-1)
  }

  return <>
    <h2 className={heading}>Match the pairs</h2>
    <p>Tap a Slovak word, then its English meaning. Tap again to change a pair.</p>
    <div className="grid grid-cols-2 gap-3">
      <div className="grid gap-2">
        {pairs.map(([sk], i) =>
          <button type="button" key={i} className={tile(left === i)} aria-pressed={left === i}
            onClick={() => select(left === i ? -1 : i)}>{i + 1}. <span lang="sk">{sk}</span></button>)}
      </div>
      <div className="grid gap-2">
        {order.map(i => {
          const linked = links.indexOf(i)
          return <button type="button" key={i} disabled={left < 0} className={tile(linked >= 0)}
            onClick={() => pair(i)}>{linked >= 0 && linked + 1 + '. '}{pairs[i][1]}</button>
        })}
      </div>
    </div>
  </>
}
