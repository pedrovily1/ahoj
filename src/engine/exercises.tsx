import { useEffect, useRef, useState } from 'react'
import type { Exercise, Lesson, Vocab } from '../types'
import { getSetting, setSetting } from '../settings'
import { paint } from '../ui/colors'
import { MicIcon, SnailIcon, SpeakerIcon } from '../ui/Icons'
import { StitchIcon } from '../ui/JourneyArt'
import { Banner, Scene, SunButton, thread } from '../ui/LessonArt'
import { Tappable } from '../ui/Tappable'
import { normalize } from './check'
import { shuffle } from './shuffle'
import { play } from './sounds'
import { hush, recognise, saidIt, speak } from './speech'
import { buildTiles } from './tiles'
import { hints, isSlovak, mixedHints } from './vocab'

type Kind<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>
type TextProps = { value: string; onChange(value: string): void; keyboard: boolean; toggle(): void }

const heading = 'text-[26px] leading-tight short:text-[22px]'
const card = 'tile min-h-14 rounded-2xl px-4 py-3 short:min-h-12 short:py-2 text-lg font-bold leading-snug'
const quiet = 'self-center rounded-xl px-3 py-1 text-lg font-bold text-wine'

/** A Slovak sentence that plays when it appears. */
function SlovakPrompt({ sk, vocab }: { sk: string; vocab: Vocab }) {
  useEffect(() => {
    speak(sk)
    return hush
  }, [sk])
  return (
    <div className="flex items-start gap-2">
      <button type="button" aria-label="Listen" onClick={() => speak(sk)} className="shrink-0 text-wine">
        <SpeakerIcon className="h-8 w-8" />
      </button>
      <p className="text-xl font-bold leading-relaxed"><Tappable parts={hints(sk, vocab)} /></p>
    </div>
  )
}

/** What the exercise asks, said by the stork. Its Slovak words can be tapped before and after the answer is checked. */
export function Prompt({ exercise, vocab }: { exercise: Kind<'choice' | 'translate' | 'speak'>; vocab: Vocab }) {
  const says = {
    choice: 'Pick the right answer',
    speak: 'Say this in Slovak',
    translate: `Translate into ${exercise.kind === 'translate' && exercise.from === 'en' ? 'Slovak' : 'English'}`,
  }
  return <>
    <h2 className={heading}>{says[exercise.kind]}</h2>
    <Scene><Banner>
      {exercise.kind === 'choice' && <p className="text-xl font-bold leading-snug"><Tappable parts={mixedHints(exercise.prompt, vocab)} /></p>}
      {exercise.kind === 'translate' && (exercise.from === 'sk'
        ? <SlovakPrompt sk={exercise.prompt} vocab={vocab} />
        : <p className="text-xl font-bold leading-snug" lang="en">{exercise.prompt}</p>)}
      {exercise.kind === 'speak' && <>
        <SlovakPrompt sk={exercise.sk} vocab={vocab} />
        <p className="mt-1 text-base font-semibold leading-snug">{exercise.en}</p>
      </>}
    </Banner></Scene>
  </>
}

/** Once the answer is checked, Slovak options show their meanings on tap; before that it would give the answer away. */
export function Choice({ exercise, vocab, selected, pick, checked }: {
  exercise: Kind<'choice'>; vocab: Vocab; selected: number; pick(index: number): void; checked: boolean
}) {
  // Shuffled display order, so the answer's position in the content is never a tell.
  const [order] = useState(() => shuffle(exercise.choices.map((_, i) => i)))
  const spoken = isSlovak(exercise.choices, vocab)
  /** After the check, the right answer turns green and a wrong pick red. */
  const verdict = (i: number) => !checked ? '' : i === exercise.answer ? 'border-leaf! bg-leaf-pale! text-leaf-deep!'
    : i === selected ? 'border-berry! bg-berry-pale! text-berry-deep!' : 'opacity-60'
  const row = `${card} flex items-center gap-3 text-left`
  return <div className="my-auto grid gap-3">
    {order.map((i, place) => {
      const sign = <span className={checked || selected === i ? '' : 'text-ochre'}><StitchIcon pattern={thread(place + 2)} className="h-7 w-7 shrink-0" /></span>
      return checked && spoken
        ? <p key={i} className={`${row} ${verdict(i)}`}>{sign}<span><Tappable parts={hints(exercise.choices[i], vocab)} /></span></p>
        : <button key={i} type="button" lang={spoken ? 'sk' : undefined} className={`${row} ${verdict(i)}`} aria-pressed={selected === i} disabled={checked}
          onClick={() => {
            pick(i)
            if (spoken) speak(exercise.choices[i])
          }}>{sign}{exercise.choices[i]}</button>
    })}
  </div>
}

/** The answer in word tiles, or typed. Slovak tiles speak when tapped. */
export function Written({ exercise, lesson, keyboard, toggle, value, onChange }: TextProps & {
  exercise: Kind<'translate' | 'listen'>; lesson: Lesson
}) {
  const lang = exercise.kind === 'listen' || exercise.from === 'en' ? 'sk' : 'en'
  const [tiles] = useState(() => buildTiles(exercise, lesson.exercises, lesson.vocab))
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
        if (!used && lang === 'sk') speak(tiles[i])
      }}>{tiles[i]}</button>
  }

  const label = lang === 'sk' ? 'Your answer in Slovak' : 'Your answer in English'
  return <>
    {keyboard ? <input autoFocus lang={lang} value={value} onChange={e => onChange(e.target.value)}
      autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label={label} placeholder={label}
      className="w-full rounded-2xl border-2 border-line bg-mist p-4 text-xl font-bold placeholder:font-semibold placeholder:text-soft" /> : <>
      <div role="group" aria-label="Your answer" lang={lang}
        className="flex min-h-[122px] flex-wrap content-start gap-x-2 gap-y-3 seams py-1.5">
        {chosen.map(word)}
      </div>
      <div role="group" aria-label="Word bank" lang={lang} className="my-auto flex flex-wrap justify-center gap-x-2 gap-y-3">
        {tiles.map((t, i) => chosen.includes(i)
          ? <span key={i} aria-hidden="true"
            className="rounded-xl border-2 border-dashed border-[#dccfa4] px-4 py-2.5 text-lg font-bold leading-6 text-transparent">{t}</span>
          : word(i))}
      </div>
    </>}
    <button type="button" className={quiet} onClick={() => {
      if (keyboard) setDraft(value)
      onChange(keyboard ? joined(chosen) : draft)
      toggle()
    }}>{keyboard ? 'Use word bank' : 'Use keyboard'}</button>
  </>
}

export function Listen({ exercise, lesson, cannot, ...text }: TextProps & {
  exercise: Kind<'listen'>; lesson: Lesson; cannot(): void
}) {
  const { sk } = exercise
  useEffect(() => {
    speak(sk)
    return hush
  }, [sk])
  return <>
    <h2 className={heading}>{text.keyboard ? 'Type what you hear' : 'Tap what you hear'}</h2>
    <Scene>
      <div className="flex items-center justify-center gap-2 pb-6 short:pb-2">
        <SunButton label="Play" onClick={() => speak(sk)}><SpeakerIcon className="h-10 w-10" /></SunButton>
        <button type="button" aria-label="Play slowly" onClick={() => speak(sk, 0.5)}
          className="key grid h-14 w-14 shrink-0 place-items-center rounded-full text-cream max-[359px]:-ml-3" style={paint('wine')}><SnailIcon className="h-8 w-8" /></button>
      </div>
    </Scene>
    <Written exercise={exercise} lesson={lesson} {...text} />
    <button type="button" className={quiet} onClick={cannot}>Can't listen now</button>
  </>
}

const TRIES = 3

export function Speak({ exercise, cannot, onDone }: {
  exercise: Kind<'speak'>; cannot(): void; onDone(right: boolean): void
}) {
  const [explained, setExplained] = useState(() => getSetting('micNote'))
  const [state, setState] = useState<'idle' | 'listening' | 'again' | 'broken'>('idle')
  const [tries, setTries] = useState(0)
  const cancel = useRef<() => void>(undefined)
  useEffect(() => () => cancel.current?.(), [])

  function listen() {
    if (state === 'listening') return
    setState('listening')
    cancel.current = recognise(heard => {
      if (!heard) return setState('broken')
      const right = saidIt(heard, exercise.sk)
      if (right || tries + 1 >= TRIES) {
        setState('idle')
        return onDone(right)
      }
      setTries(tries + 1)
      setState('again')
    })
  }

  return <>
    <div className="my-auto flex flex-col items-center gap-4 text-center">
      {!explained ? <>
        <p className="text-base font-semibold leading-relaxed">
          To check your speech, your browser listens through the microphone. It may send the recording to its maker,
          such as Google or Apple, to turn it into text. Ahoj doesn't keep it.
        </p>
        <button type="button" className="key rounded-2xl px-6 py-3 text-lg font-bold text-white" style={paint('wine')}
          onClick={() => {
            setSetting('micNote', true)
            setExplained(true)
          }}>Use the microphone</button>
      </> : <>
        <SunButton label={state === 'listening' ? 'Listening' : 'Tap to speak'} onClick={listen} disabled={state === 'broken'} busy={state === 'listening'}>
          <MicIcon className="h-10 w-10" />
        </SunButton>
        <p role="status" className="text-lg font-bold">
          {{
            idle: 'Tap and speak',
            listening: 'Listening…',
            again: 'I didn’t catch that. Tap to try again.',
            broken: 'The microphone isn’t available for Slovak here.',
          }[state]}
        </p>
      </>}
    </div>
    <button type="button" className={quiet} onClick={cannot}>{state === 'broken' ? 'Go on without speaking' : 'Can’t speak now'}</button>
  </>
}

/** Tap a word and its meaning, in either order. Each pair is checked straight away. */
export function Match({ pairs, onDone }: { pairs: Kind<'match'>['pairs']; onDone(missed: string[]): void }) {
  const [picked, setPicked] = useState<{ side: 0 | 1; i: number } | null>(null)
  const [solved, setSolved] = useState<[number[], number[]]>([[], []])
  const [wrong, setWrong] = useState<{ pair: [number, number]; id: number } | null>(null)
  const [missed, setMissed] = useState<string[]>([])
  const [orders] = useState(() => [shuffle(pairs.map((_, i) => i)), shuffle(pairs.map((_, i) => i))])

  function tap(side: 0 | 1, i: number) {
    if (side === 0) speak(pairs[i][0])
    if (!picked || picked.side === side) {
      return setPicked(picked?.i === i && picked.side === side ? null : { side, i })
    }
    const [left, right] = side === 1 ? [picked.i, i] : [i, picked.i]
    setPicked(null)
    // Two words can share a meaning, so compare the text and not the position.
    if (pairs[left][1] !== pairs[right][1]) {
      play('wrong')
      setMissed([...missed, normalize(pairs[left][0]), normalize(pairs[right][0])])
      return setWrong({ pair: [left, right], id: (wrong?.id ?? 0) + 1 })
    }
    const next: typeof solved = [[...solved[0], left], [...solved[1], right]]
    setSolved(next)
    if (next[0].length === pairs.length) onDone(missed)
    else play('pair')
  }

  return <>
    <h2 className={heading}>Match the pairs</h2>
    <div className="short:hidden"><Scene><Banner><p className="text-lg font-bold leading-snug">Tap a word, then its meaning.</p></Banner></Scene></div>
    <div className="my-auto grid grid-cols-2 gap-3">
      {([0, 1] as const).map(side => <div key={side} className="grid auto-rows-fr gap-3">
        {orders[side].map(i => {
          const missed = !picked && wrong?.pair[side] === i
          const done = solved[side].includes(i)
          return <button type="button" key={missed ? `${i}-${wrong.id}` : i} lang={side ? 'en' : 'sk'} disabled={done}
            aria-label={done ? `${pairs[i][side]}, matched` : undefined}
            aria-pressed={picked?.side === side && picked.i === i} onClick={() => tap(side, i)}
            className={`${card} ${done ? 'border-dashed! border-leaf! bg-leaf-pale! text-leaf-deep! opacity-45' : ''} ${missed ? 'animate-shake border-berry! bg-berry-pale!' : ''}`}
          >{pairs[i][side]}</button>
        })}
      </div>)}
    </div>
  </>
}
