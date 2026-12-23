import { useEffect, useState } from 'react'
import type { Exercise } from '../types'
import { shuffle } from './session'
import { buildTiles } from './tiles'
import { paint } from '../ui/colors'
import { SnailIcon, SpeakerIcon } from '../ui/Icons'
import { StorkSays } from '../ui/Stork'

type Kind<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>
type TextProps = { value: string; onChange(value: string): void }

export function speak(sk: string, rate = 0.9): void {
  if (!globalThis.speechSynthesis || !globalThis.SpeechSynthesisUtterance) return
  const utterance = new SpeechSynthesisUtterance(sk)
  utterance.lang = 'sk-SK'
  utterance.rate = rate
  utterance.voice = speechSynthesis.getVoices().find(v => /^sk(-|$)/i.test(v.lang)) ?? null
  speechSynthesis.cancel()
  speechSynthesis.speak(utterance)
}

const heading = 'text-[26px] font-extrabold leading-tight'
const card = 'tile min-h-14 rounded-2xl px-4 py-3 text-lg font-bold leading-snug'

/** Each matched pair gets its own colour: fill, edge. */
const PAIR_COLORS = [
  ['#ffdce6', '#e23d6d'], ['#d6edff', '#1c8ee8'], ['#fff0c2', '#d99100'],
  ['#e9e0ff', '#7c4fe0'], ['#d3f3e2', '#08945b'], ['#ffe0c9', '#e8620f'],
]

export function Choice({ exercise, selected, pick }: {
  exercise: Kind<'choice'>; selected: number; pick(index: number): void
}) {
  // Shuffled display order, so the answer's position in the content is never a tell.
  const [order] = useState(() => shuffle(exercise.choices.map((_, i) => i)))
  return <>
    <h2 className={heading}>Pick the right answer</h2>
    <StorkSays className="h-36"><p className="text-xl font-bold leading-snug">{exercise.prompt}</p></StorkSays>
    <div className="mt-auto grid gap-3">
      {order.map(i =>
        <button key={i} type="button" className={card} aria-pressed={selected === i}
          onClick={() => pick(i)}>{exercise.choices[i]}</button>)}
    </div>
  </>
}

function Answer({ value, onChange, lang }: TextProps & { lang: string }) {
  const label = lang === 'sk' ? 'Your answer in Slovak' : 'Your answer in English'
  return <input autoFocus lang={lang} value={value} onChange={e => onChange(e.target.value)}
    autoComplete="off" spellCheck={false} aria-label={label} placeholder={label}
    className="w-full rounded-2xl border-2 border-line bg-mist p-4 text-xl font-bold placeholder:font-semibold placeholder:text-soft" />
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
    return <button key={i} type="button" aria-label={used ? `Remove ${tiles[i]}` : undefined}
      className="tile rounded-xl px-4 py-2.5 text-lg font-bold leading-6"
      onClick={() => {
        const next = used ? chosen.filter(id => id !== i) : [...chosen, i]
        setChosen(next)
        onChange(joined(next))
      }}>{tiles[i]}</button>
  }

  return <>
    <h2 className={heading}>Translate into {slovak ? 'Slovak' : 'English'}</h2>
    <StorkSays className="h-36">
      <div className="flex items-center gap-3">
        {exercise.from === 'sk' && <button type="button" aria-label="Listen" onClick={() => speak(exercise.prompt)}
          className="shrink-0 text-sky"><SpeakerIcon className="h-8 w-8" /></button>}
        <p className="text-xl font-bold leading-snug" lang={exercise.from}>{exercise.prompt}</p>
      </div>
    </StorkSays>
    {keyboard ? <Answer value={value} onChange={onChange} lang={lang} /> : <>
      <div role="group" aria-label="Your answer" lang={lang}
        className="flex min-h-[122px] flex-wrap content-start gap-x-2 gap-y-3 border-y-2 border-line bg-[linear-gradient(transparent_59px,var(--color-line)_59px,var(--color-line)_61px,transparent_61px)] py-1.5">
        {chosen.map(word)}
      </div>
      <div role="group" aria-label="Word bank" lang={lang} className="my-auto flex flex-wrap justify-center gap-x-2 gap-y-3">
        {tiles.map((t, i) => chosen.includes(i)
          ? <span key={i} aria-hidden="true"
            className="rounded-xl border-2 border-line bg-line px-4 py-2.5 text-lg font-bold leading-6 text-transparent">{t}</span>
          : word(i))}
      </div>
    </>}
    <button type="button" className="self-center rounded-xl px-3 py-1 font-display text-lg font-bold text-sky-deep" onClick={() => {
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
    <div className="my-6 flex items-end justify-center gap-4 text-white" style={paint('sky')}>
      <button type="button" aria-label="Play" className="key grid h-32 w-32 place-items-center rounded-[2rem]"
        onClick={() => speak(sk)}><SpeakerIcon className="h-18 w-18" /></button>
      <button type="button" aria-label="Play slowly" className="key grid h-18 w-18 place-items-center rounded-2xl"
        onClick={() => speak(sk, 0.5)}><SnailIcon className="h-10 w-10" /></button>
    </div>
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

  function tint(i: number) {
    if (i < 0 || links[i] < 0) return undefined
    const [background, borderColor] = PAIR_COLORS[i % PAIR_COLORS.length]
    return { background, borderColor, boxShadow: `0 3px 0 ${borderColor}` }
  }

  return <>
    <h2 className={heading}>Match the pairs</h2>
    <p className="-mt-3 text-base font-semibold text-soft">Tap a Slovak word, then its meaning.</p>
    <div className="my-auto grid grid-cols-2 gap-3">
      <div className="grid auto-rows-fr gap-3">
        {pairs.map(([sk], i) =>
          <button type="button" key={i} lang="sk" className={card} aria-pressed={left === i}
            style={left === i ? undefined : tint(i)} onClick={() => select(left === i ? -1 : i)}>{sk}</button>)}
      </div>
      <div className="grid auto-rows-fr gap-3">
        {order.map(i => {
          const linked = links.indexOf(i)
          return <button type="button" key={i} disabled={left < 0} className={card} style={tint(linked)}
            onClick={() => pair(i)}>{pairs[i][1]}{linked >= 0 && <span className="sr-only">, matched with {pairs[linked][0]}</span>}</button>
        })}
      </div>
    </div>
  </>
}
