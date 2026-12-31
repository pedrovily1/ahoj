import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import type { Exercise, Lesson, Vocab } from '../types'
import { getSetting, setSetting } from '../settings'
import { paint } from '../ui/colors'
import { calm } from '../ui/gems'
import { CheckIcon, CloseIcon, MicIcon, SnailIcon, SpeakerIcon } from '../ui/Icons'
import { StitchIcon } from '../ui/JourneyArt'
import { Banner, Scene, SunButton, thread } from '../ui/LessonArt'
import { Tappable } from '../ui/Tappable'
import { normalize, type Mark } from './check'
import { sentenceHints } from './align'
import { englishHints } from './english'
import { useFlight } from './flight'
import { fill, type Gap } from './gap'
import type { lookups } from './meaning'
import { shuffle } from './shuffle'
import { play } from './sounds'
import { hush, recognise, saidIt, speak } from './speech'
import { buildTiles, moveTile, nudge, placeAt } from './tiles'
import { isSlovak, mixedHints } from './vocab'

type Kind<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>
type Lookups = ReturnType<typeof lookups>
type TextProps = { lookup: Lookups; value: string; onChange(value: string): void; keyboard: boolean; toggle(): void; onHint(): void; marks?: Mark[] }

/** What to do. It takes the focus when the question appears, so that screen readers read it and Tab goes on from there. */
function Ask({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!(document.activeElement instanceof HTMLInputElement)) ref.current?.focus({ preventScroll: true })
  }, [])
  return <h2 ref={ref} id="ask" tabIndex={-1} aria-describedby="question" className="text-[1.375rem] leading-tight short:pr-20 short:text-xl huge:pr-0">{children}</h2>
}

/** Sideways the question stands on the left and what to tap on the right. */
const left = 'flex min-w-0 flex-col gap-4 short:gap-2'
const right = 'rail:col-start-2 rail:row-span-2 rail:row-start-1 rail:pt-1'
const card = 'tile min-h-14 rounded-2xl px-4 py-3 short:min-h-12 short:py-2 text-lg font-bold leading-snug'
const roomy = '[@media(min-height:780px)]:min-h-17 [@media(min-height:780px)]:text-xl' // taller cards on tall phones
const quiet = 'min-h-11 self-center rounded-xl px-3 py-1 text-lg font-bold text-wine short:px-2 short:py-0.5 short:text-base'

/** A long sentence gets smaller letters and a smaller stork, so the answers stay in view. */
const isLong = (text: string) => text.length > 42

/** A Slovak sentence that plays when it appears. */
function SlovakPrompt({ sk, en }: { sk: string; en: string }) {
  useEffect(() => {
    speak(sk)
    return hush
  }, [sk])
  return (
    <div className={`font-bold ${isLong(sk) ? 'text-xl leading-[1.55] short:text-lg short:leading-normal' : 'text-2xl leading-normal short:text-xl'}`}>
      <button type="button" aria-label="Listen" onClick={() => speak(sk)} className="relative mr-2 align-middle text-wine after:absolute after:-inset-2">
        <SpeakerIcon className="h-7 w-7" />
      </button>
      <span lang="sk"><Tappable below parts={sentenceHints(sk, 'sk', en)} /></span>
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
  const long = isLong(exercise.kind === 'speak' ? exercise.sk : exercise.prompt)
  const text = `font-bold leading-snug ${long ? 'text-lg' : 'text-[1.375rem] short:text-xl'}`
  return <div className={left}>
    <Ask>{says[exercise.kind]}</Ask>
    <Scene small={long}><Banner><div id="question">
      {exercise.kind === 'choice' && <p className={text}><Tappable below parts={mixedHints(exercise.prompt, vocab, exercise.choices)} /></p>}
      {exercise.kind === 'translate' && (exercise.from === 'sk'
        ? <SlovakPrompt sk={exercise.prompt} en={exercise.answers[0]} />
        : <p className={text} lang="en"><Tappable below parts={sentenceHints(exercise.prompt, 'en', exercise.answers[0])} /></p>)}
      {exercise.kind === 'speak' && <>
        <SlovakPrompt sk={exercise.sk} en={exercise.en} />
        <p className="mt-1 text-base font-semibold leading-snug" lang="en"><Tappable below parts={sentenceHints(exercise.en, 'en', exercise.sk)} /></p>
      </>}
    </div></Banner></Scene>
  </div>
}

/** For someone without a pointer: names what gets the focus once the tapped button is gone. */
function useFocusNext() {
  const next = useRef<string>(undefined)
  useLayoutEffect(() => {
    if (next.current) document.querySelector<HTMLElement>(next.current)?.focus()
    next.current = undefined
  })
  return (selector: string) => { next.current = selector }
}

/** The keys 1 to 9 pick an answer. */
function useNumberKeys(pick: (place: number) => void) {
  const latest = useRef(pick)
  useEffect(() => { latest.current = pick })
  useEffect(() => {
    function press(e: KeyboardEvent) {
      if (/^[1-9]$/.test(e.key) && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && !document.querySelector('dialog')) latest.current(Number(e.key) - 1)
    }
    document.addEventListener('keydown', press)
    return () => document.removeEventListener('keydown', press)
  }, [])
}

type ChoiceProps = { exercise: Kind<'choice'>; vocab: Vocab; selected: number; pick(index: number): void; checked: boolean; lookup: Lookups }

/** After the check, the right answer turns green and a wrong pick red. */
const verdict = ({ exercise, selected, checked }: ChoiceProps, i: number) => !checked ? '' : i === exercise.answer ? 'border-leaf! bg-leaf-pale! text-leaf-deep!'
  : i === selected ? 'border-berry! bg-berry-pale! text-berry-deep!' : 'opacity-70'

/** Right and wrong have their own signs, so they do not depend on colour. */
function Sign({ of, i }: { of: ChoiceProps; i: number }) {
  if (!of.checked || (i !== of.exercise.answer && i !== of.selected)) return null
  const right = i === of.exercise.answer
  const Icon = right ? CheckIcon : CloseIcon
  return <span><Icon className="h-7 w-7 shrink-0" /><span className="sr-only" lang="en">{right ? 'Right answer: ' : 'Your answer: '}</span></span>
}

/** The word that was tapped last, with its meaning. Its place is always kept, so nothing moves when it appears. */
function Meaning({ text, lang = 'en', lookup, className = '' }: { text?: string; lang?: 'sk' | 'en'; lookup: Lookups; className?: string }) {
  const means = text && lookup[lang](text)?.replace(/ \([^()]*=[^()]*\)/, '') // no examples such as (dnes večer = tonight): too long
  const byWord = means?.includes(' = ') // each word of a phrase comes with its own meaning
  const long = means && text.length + means.length > 36
  return <div role="status" className={`h-9 text-center font-semibold ${long ? 'text-[14px] leading-4.5 short:leading-3.5!' : 'text-lg leading-9'} ${className}`}>
    {means && <>{!byWord && <><span lang={lang} className="text-wine">{text}</span> = </>}<span lang={lang === 'sk' ? 'en' : 'sk'}>{means}</span></>}
  </div>
}

/** The first tap on a card says it and shows its meaning, the second one checks it. After the check, taps only explain. */
export function Choice(props: ChoiceProps & { check(): void }) {
  const { exercise, vocab, selected, pick, check, checked, lookup } = props
  // Shuffled display order, so the answer's position in the content is never a tell.
  const [order] = useState(() => shuffle(exercise.choices.map((_, i) => i)))
  const [last, setLast] = useState(-1)
  const lang = isSlovak(exercise.choices, vocab) ? 'sk' : undefined
  function tap(i: number) {
    if (!checked && selected === i) return check()
    if (!checked) pick(i)
    setLast(i)
    if (lang) speak(exercise.choices[i])
  }
  useNumberKeys((place) => { if (place < order.length) tap(order[place]) })
  return <div className={`grid content-start ${right}`}>
    <div role="group" aria-labelledby="ask" className="grid gap-3 short:gap-2">
      {order.map((i, place) => (
        <button key={i} type="button" lang={lang} aria-keyshortcuts={`${place + 1}`} aria-pressed={!checked && selected === i}
          className={`${card} ${roomy} flex items-center gap-3 text-left ${verdict(props, i)}`} onClick={() => tap(i)}>
          {checked && (i === exercise.answer || i === selected) ? <Sign of={props} i={i} /> : <span className={checked || selected === i ? '' : 'text-ochre'}><StitchIcon pattern={thread(place + 2)} className="h-7 w-7 shrink-0" /></span>}
          {exercise.choices[i]}
        </button>
      ))}
    </div>
    <Meaning text={exercise.choices[last]} lang={lang} lookup={lookup} className={`mt-2 ${last < 0 ? '' : 'bg-cream short:sticky short:bottom-21 short:z-1'}`} />
  </div>
}

/** A choice that asks for the missing word of a sentence: the word flies into the gap, and back when it is tapped there. */
export function FillGap({ gap, ...props }: ChoiceProps & { gap: Gap }) {
  const { exercise, vocab, selected, pick, checked, lookup } = props
  const [order] = useState(() => shuffle(exercise.choices.map((_, i) => i)))
  const [last, setLast] = useState(-1)
  const root = useRef<HTMLDivElement>(null)
  const mark = useFlight(root)
  const focusNext = useFocusNext()
  const size = 'rounded-xl px-4 py-2.5 text-lg font-bold leading-6 short:py-2'
  const line = mixedHints(gap.line, vocab)
  const lang = isSlovak([gap.line], vocab) ? 'sk' : undefined

  function tap(i: number, byKey = false) {
    const back = selected === i
    setLast(i)
    if (lang && !back) speak(exercise.choices[i])
    if (checked) return
    mark()
    pick(back ? -1 : i)
    if (byKey) focusNext(back ? `[data-fly="${i}"]` : '[data-action]')
  }
  useNumberKeys((place) => { if (place < order.length) tap(order[place]) })

  return <>
    <div className={left}>
      <Ask>{gap.task}</Ask>
      <Scene><Banner>
        <p id="question" className="text-lg font-bold leading-snug">{gap.hint ? <><span className="font-semibold text-soft">In English: </span><Tappable below parts={englishHints(gap.hint, lang && [fill(gap.line, exercise.choices[exercise.answer])])} /></> : 'Which word is missing?'}</p>
      </Banner></Scene>
    </div>
    <div ref={root} className={right}>
      <div className="relative z-1 text-center text-xl font-bold leading-[2.6]">
        <Tappable below parts={line} gap={
          // As wide as the longest word, so the sentence stays where it is and the gap gives nothing away.
          <span className="mx-1 inline-grid max-w-full whitespace-normal align-middle">
            {order.map((i) => <span key={i} aria-hidden="true" className={`col-start-1 row-start-1 h-0 overflow-hidden border-x-2 ${size} py-0!`}>{exercise.choices[i]}</span>)}
            <span className="col-start-1 row-start-1 grid min-h-14 items-center border-b-3 border-dashed border-ochre pb-1">
              {selected < 0 ? <span className="sr-only">blank</span>
                : <button key={selected} type="button" data-fly={selected} lang={lang} aria-label={checked ? undefined : `Remove ${exercise.choices[selected]}`}
                  className={`tile justify-self-center ${size} ${verdict(props, selected)}`} onClick={e => tap(selected, e.detail === 0)}><span className="flex items-center gap-2"><Sign of={props} i={selected} />{exercise.choices[selected]}</span></button>}
            </span>
          </span>
        } />
      </div>
      <Meaning text={exercise.choices[last]} lang={lang} lookup={lookup} className="my-1" />
      <div role="group" aria-label="Words" lang={lang} className="flex flex-wrap justify-center gap-3">
        {order.map((i, place) => i === selected
          ? <span key={i} aria-hidden="true" className={`border-2 border-dashed border-seam text-transparent ${size}`}>{exercise.choices[i]}</span>
          : <button key={i} type="button" data-fly={i} aria-keyshortcuts={`${place + 1}`}
            className={`tile min-w-14 ${size} ${verdict(props, i)}`} onClick={e => tap(i, e.detail === 0)}><span className="flex items-center gap-2"><Sign of={props} i={i} />{exercise.choices[i]}</span></button>)}
      </div>
    </div>
  </>
}

/** How each word of a checked answer looks. Wrong ones are struck through too, so colour is not needed to tell. */
const judged: Record<Mark, string> = {
  ok: 'border-leaf! bg-leaf-pale!',
  near: 'border-ochre! bg-gold-pale! underline decoration-dotted decoration-2 underline-offset-4',
  moved: 'border-dashed! border-ochre! bg-gold-pale!',
  off: 'border-berry! bg-berry-pale! line-through decoration-berry decoration-2',
}

/** Dashed seams to lay the words on, one under each row of tiles however many there are. */
const seams = {
  backgroundImage: 'repeating-linear-gradient(90deg, #c9a94f 0 11px, transparent 11px 18px)',
  mask: 'linear-gradient(transparent calc(100% - 2.5px), #000 0) 0 -4px / 100% var(--row)',
}

/** The answer in word tiles, or typed. Slovak tiles speak when tapped. Words of the answer can be dragged, or moved with the arrow keys. */
export function Written({ exercise, lesson, lookup, keyboard, toggle, value, onChange, onHint, marks, children }: TextProps & {
  exercise: Kind<'translate' | 'listen'>; lesson: Lesson; children?: ReactNode
}) {
  const lang = exercise.kind === 'listen' || exercise.from === 'en' ? 'sk' : 'en'
  const [tiles] = useState(() => buildTiles(exercise, lesson.exercises, lesson.vocab))
  // Small tiles on small phones, and everywhere once there are many.
  const many = tiles.length > 12
  const size = `rounded-xl text-lg font-bold leading-6 ${many ? 'px-3 py-2' : 'px-4 py-2.5 short:px-3 short:py-2'}`
  const gap = `gap-x-2 ${many ? 'gap-y-2 short:gap-y-1' : 'gap-y-3 short:gap-y-1'}`
  const [chosen, setChosen] = useState<number[]>([])
  const [draft, setDraft] = useState('')
  const [hinted, setHinted] = useState('') // set once a hint has found nothing to add

  function joined(indices: number[]) {
    return indices.map(i => tiles[i]).join(' ')
  }

  const root = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const drag = useRef<{ tile: number; el: HTMLElement; x: number; y: number; dx: number; dy: number; on: boolean }>(undefined)
  // While a word is dragged the others only change their `order`: moving its element would make the browser let go of it.
  const [held, setHeld] = useState<{ tile: number; row: number[] } | null>(null)
  const mark = useFlight(root, held ? `${held.tile}` : undefined)
  const focusNext = useFocusNext()
  const [last, setLast] = useState(-1)

  /** Puts the dragged tile under the finger, wherever its place in the row is now. */
  function carry() {
    const d = drag.current
    const box = line.current?.getBoundingClientRect()
    if (d?.on && box) d.el.style.transform = `translate(${d.x - d.dx - box.left - d.el.offsetLeft}px, ${d.y - d.dy - box.top - d.el.offsetTop}px)`
  }
  useLayoutEffect(carry, [chosen])

  function change(next: number[]) {
    mark()
    setChosen(next)
    onChange(joined(next))
  }

  function hint() {
    onHint()
    const answered = nudge(value, keyboard ? exercise.answers : exercise.answers.slice(0, 1)) // tiles hold only the first answer
    setHinted(normalize(answered.join(' ')) === normalize(value) ? value : '')
    if (keyboard) return onChange(answered.join(' ') + ' ')
    const indices: number[] = []
    for (const word of answered) {
      const same = (i: number) => !indices.includes(i) && normalize(tiles[i]) === normalize(word)
      indices.push(chosen.find(same) ?? tiles.findIndex((_, i) => same(i)))
    }
    change(indices)
    setLast(indices[indices.length - 1])
    if (lang === 'sk') speak(tiles[indices[indices.length - 1]])
  }

  function tap(i: number, byKey: boolean) {
    setLast(i)
    if (marks) return void (lang === 'sk' && speak(tiles[i])) // now taps only explain
    const used = chosen.includes(i)
    const next = used ? chosen.filter(id => id !== i) : [...chosen, i]
    // The button is gone in a moment, so someone without a pointer goes on at the next word.
    const others = used ? next : tiles.map((_, id) => id).filter(id => !next.includes(id))
    const after = others[used ? Math.min(chosen.indexOf(i), next.length - 1) : Math.max(others.findIndex(id => id > i), 0)]
    if (byKey) focusNext(after !== undefined ? `[data-fly="${after}"]` : used ? `[data-fly="${i}"]` : '[data-action]')
    change(next)
    if (!used && lang === 'sk') speak(tiles[i])
  }

  function move(e: PointerEvent) {
    const d = drag.current
    if (!d || !e.isPrimary) return
    if (!d.on) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return
      d.on = true
      d.el.setPointerCapture(e.pointerId)
      setHeld({ tile: d.tile, row: chosen })
    }
    d.x = e.clientX
    d.y = e.clientY
    carry()
    const box = line.current!.getBoundingClientRect()
    const others = [...line.current!.querySelectorAll<HTMLElement>('[data-fly]')].filter(el => el !== d.el)
      .sort((a, b) => chosen.indexOf(Number(a.dataset.fly)) - chosen.indexOf(Number(b.dataset.fly)))
      .map(el => ({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight }))
    const next = moveTile(chosen, d.tile, placeAt(others, d.x - box.left, d.y - box.top))
    if (next.some((id, at) => id !== chosen[at])) change(next)
  }

  function drop() {
    const d = drag.current
    if (!d?.on) return void (drag.current = undefined)
    mark()
    d.el.style.transform = ''
    setHeld(null)
    window.setTimeout(() => { drag.current = undefined }) // after the click that ends a drag
  }

  function word(i: number) {
    const used = chosen.includes(i)
    const lifted = held?.tile === i
    return <button key={i} type="button" data-fly={i} aria-label={used && !marks ? `Remove ${tiles[i]}` : undefined}
      aria-keyshortcuts={used && !marks ? 'ArrowLeft ArrowRight' : undefined} style={held && used ? { order: chosen.indexOf(i) } : undefined}
      className={`tile ${size} ${marks && used ? judged[marks[chosen.indexOf(i)]] : ''} ${used && !marks ? 'touch-none' : ''} ${lifted ? 'z-1 border-ochre! bg-gold-pale! transition-none!' : ''}`}
      onPointerDown={used && !marks ? e => {
        if (!e.isPrimary || e.button) return
        const box = e.currentTarget.getBoundingClientRect()
        drag.current = { tile: i, el: e.currentTarget, x: e.clientX, y: e.clientY, dx: e.clientX - box.left, dy: e.clientY - box.top, on: false }
      } : undefined}
      onPointerMove={used ? move : undefined} onPointerUp={drop} onPointerCancel={drop}
      onKeyDown={used && !marks ? e => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
        if (!step || e.altKey || e.ctrlKey || e.metaKey) return
        e.preventDefault()
        focusNext(`[data-fly="${i}"]`)
        change(moveTile(chosen, i, chosen.indexOf(i) + step))
      } : undefined}
      onClick={e => { if (!drag.current?.on) tap(i, e.detail === 0) }}>{tiles[i]}</button>
  }

  const tools = <div className="flex flex-wrap justify-center gap-x-1">
    <button type="button" className={quiet} onClick={hint}>{hinted && hinted === value ? 'That’s all' : 'Hint'}</button>
    <button type="button" className={quiet} onClick={() => {
      if (keyboard) setDraft(value)
      onChange(keyboard ? joined(chosen) : draft)
      toggle()
    }}>{keyboard ? 'Word bank' : 'Keyboard'}</button>{children}
  </div>

  const label = lang === 'sk' ? 'Your answer in Slovak' : 'Your answer in English'
  return <>
    {keyboard && marks ? <p lang={lang} className="flex min-h-16 flex-wrap items-center rail:col-start-1 gap-x-1.5 gap-y-1 rounded-2xl border-2 border-edge bg-white px-3 py-2 text-xl font-bold short:min-h-14">
      {value.split(/\s+/).filter(Boolean).map((text, i) => <span key={i} className={`rounded-lg border-2 px-1.5 ${judged[marks[i]]}`}>{text}</span>)}
    </p> : keyboard ? <input autoFocus enterKeyHint="done" aria-describedby="ask question" lang={lang} value={value} onChange={e => onChange(e.target.value)}
      autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label={label} placeholder={label}
      className="w-full self-start rail:col-start-1 rounded-2xl border-2 border-edge bg-white p-4 text-xl font-bold placeholder:font-semibold placeholder:text-soft short:py-3" />  : <div ref={root} className="contents">
      {/* Above the bank, so a word flies over it. */}
      <div ref={line} role="group" aria-label="Your answer" lang={lang}
        className={`relative z-1 flex min-h-[calc(2*var(--row))] flex-wrap content-start rail:col-start-1 ${gap} ${many ? 'pb-2 [--row:3.25rem] short:pb-1 short:[--row:3rem] rail:[--row:2.75rem]' : 'pb-3 [--row:3.75rem] short:pb-1 short:[--row:3rem] rail:[--row:2.75rem]'}`}>
        <span aria-hidden="true" className="absolute inset-0" style={seams} />
        {(held?.row ?? chosen).map(word)}
      </div>
      <p role="status" className="sr-only">{chosen.length > 0 && !marks && <>Your answer: <span lang={lang}>{joined(chosen)}</span></>}</p>
      <Meaning text={tiles[last]} lang={lang} lookup={lookup} className="-my-3.5 rail:col-start-1 rail:-mt-5! short:-my-3 short:h-7 short:leading-7" />
      {!marks && <div className={`mt-auto flex flex-col gap-3 short:gap-0.5 ${right} rail:mt-0`}>
        <div role="group" aria-label="Word bank" lang={lang} className={`flex flex-wrap justify-center ${gap}`}>
          {tiles.map((t, i) => chosen.includes(i)
            ? <span key={i} aria-hidden="true"
              className={`border-2 border-dashed border-seam text-transparent ${size}`}>{t}</span>
            : word(i))}
        </div>
        {tools}
      </div>}
    </div>}
    {keyboard && !marks && <div className={`mt-auto ${right} rail:mt-0`}>{tools}</div>}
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
    <div className={left}>
    <Ask>{text.keyboard ? 'Type what you hear' : 'Tap what you hear'}</Ask>
    <Scene>
      <div className="flex items-center justify-center gap-3 pb-2 short:pb-1">
        <SunButton label="Play" onClick={() => speak(sk)}><SpeakerIcon className="h-10 w-10" /></SunButton>
        <button type="button" aria-label="Play slowly" onClick={() => speak(sk, 0.5)}
          className="key grid h-14 w-14 shrink-0 place-items-center rounded-full text-cream short:h-12 short:w-12" style={paint('wine')}><SnailIcon className="h-8 w-8" /></button>
      </div>
    </Scene>
    </div>
    <Written exercise={exercise} lesson={lesson} {...text}>
      <button type="button" className={quiet} onClick={cannot}>Can’t listen now</button>
    </Written>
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

  return <div className={`flex flex-col items-center gap-3 text-center ${right} [@media(min-height:780px)]:pt-8`}>
      {state === 'broken' ? <>
        <p role="status" className="text-lg font-bold">The microphone isn’t available for Slovak here.</p>
        <button type="button" className="key min-h-11 rounded-2xl px-6 py-3 text-lg font-bold text-white" style={paint('wine')} onClick={cannot}>Go on without speaking</button>
      </> : !explained ? <>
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
        <SunButton label={state === 'listening' ? 'Listening' : 'Tap to speak'} onClick={listen} busy={state === 'listening'}>
          <MicIcon className="h-10 w-10" />
        </SunButton>
        <p role="status" className="text-lg font-bold">
          {{
            idle: 'Tap and speak',
            listening: 'Listening…',
            again: 'I didn’t catch that. Tap to try again.',
          }[state]}
        </p>
      </>}
      {state !== 'broken' && <button type="button" className={quiet} onClick={cannot}>Can’t speak now</button>}
  </div>
}

const isWordy = (text: string) => text.length > 18 || /\S{10}/.test(text)

/** The thread between two matched cards, over the space between them. */
const Seam = () => (
  <span aria-hidden="true" className="sewn absolute inset-y-1 left-full z-1 flex w-4 flex-col items-center justify-evenly text-wine short:w-3">
    {[0, 1, 2].map(i => <svg key={i} viewBox="0 0 10 6" className="h-2 w-6 shrink-0"><path d="M0 0.5l10 5m0-5l-10 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>)}
  </span>
)

/** Tap a word and its meaning, in either order. Each pair is checked straight away, and its cards are sewn together side by side. */
export function Match({ pairs, lookup, onPair, onDone }: { pairs: Kind<'match'>['pairs']; lookup: Lookups; onPair(right: boolean): void; onDone(missed: string[]): void }) {
  const [picked, setPicked] = useState<{ side: 0 | 1; i: number } | null>(null)
  const [solved, setSolved] = useState<[number[], number[]]>([[], []])
  const [wrong, setWrong] = useState<[number, number] | null>(null)
  const [missed, setMissed] = useState<string[]>([])
  const [orders, setOrders] = useState(() => [shuffle(pairs.map((_, i) => i)), shuffle(pairs.map((_, i) => i))])
  const root = useRef<HTMLDivElement>(null)
  const mark = useFlight(root)
  const joinedAt = useRef(0)
  const [last, setLast] = useState<{ side: 0 | 1; i: number } | null>(null)
  const [said, setSaid] = useState('') // for screen readers

  // Both cards are out of the game, so someone without a pointer goes on at the first word that is left.
  const focusNext = useRef(false)
  useLayoutEffect(() => {
    if (focusNext.current) root.current?.querySelector<HTMLElement>('button[data-open]')?.focus()
    focusNext.current = false
  }, [solved])
  // Not through a new key: that would take the focus off the card.
  useEffect(() => {
    if (wrong && !calm()) for (const card of root.current?.querySelectorAll('.missed') ?? []) card.animate({ transform: ['none', 'translateX(-6px)', 'translateX(6px)', 'translateX(-6px)', 'translateX(6px)', 'none'] }, 350)
  }, [wrong])

  function tap(side: 0 | 1, i: number, { detail, timeStamp }: MouseEvent) {
    if (side === 0) speak(pairs[i][0])
    if (solved[side].includes(i)) return setLast({ side, i })
    // One tap picks a card. Its meaning would point at the partner, so that takes a second tap; a third puts it down.
    const again = picked?.side === side && picked.i === i
    setLast(again && !last ? { side, i } : null)
    if (again) return last ? setPicked(null) : undefined
    if (!picked || picked.side === side) return setPicked({ side, i })
    const [left, right] = side === 1 ? [picked.i, i] : [i, picked.i]
    // Two words can share a meaning, so compare the text and not the position.
    if (pairs[left][1] !== pairs[right][1]) {
      // A card has just moved under the finger, so that tap may have been meant for another one.
      if (timeStamp - joinedAt.current < 350) return
      setPicked(null)
      play('wrong')
      onPair(false)
      setSaid(`${pairs[left][0]} is not ${pairs[right][1]}`)
      setMissed([...missed, normalize(pairs[left][0]), normalize(pairs[right][0])])
      return setWrong([left, right])
    }
    setPicked(null)
    setWrong(null)
    mark()
    joinedAt.current = timeStamp
    // The meaning comes to its word, and the card that was there takes its place.
    const [words, meanings] = orders
    const place = words.indexOf(left)
    setOrders([words, meanings.map((id, at) => (at === place ? right : id === right ? meanings[place] : id))])
    const next: typeof solved = [[...solved[0], left], [...solved[1], right]]
    setSolved(next)
    setLast({ side: 0, i: left })
    setSaid('') // the line below names the pair
    if (detail === 0) focusNext.current = true // pressed with a key or a screen reader
    if (next[0].length === pairs.length) return onDone(missed)
    play('pair')
    onPair(true)
  }

  const size = pairs.flat().some(isWordy) ? 'px-2! py-2! text-base! leading-tight!' : roomy
  return <>
    <Ask>Match the pairs</Ask>
    <div className="short:hidden"><Scene><Banner><p id="question" className="text-lg font-bold leading-snug">Tap a word, then its meaning. Stuck? Tap the word twice.</p></Banner></Scene></div>
    <p role="status" className="sr-only">{said}</p>
    <div ref={root} className="grid grid-cols-2 gap-4 short:gap-3 rail:col-span-2">
      {([0, 1] as const).map(side => <div key={side} className="grid auto-rows-fr gap-3 short:gap-2">
        {orders[side].map(i => {
          const missed = !picked && wrong?.[side] === i
          const done = solved[side].includes(i)
          return <button type="button" key={i} data-fly={side ? i : undefined} lang={side ? 'en' : 'sk'} data-open={done ? undefined : ''}
            aria-label={done ? `${pairs[i][side]}, matched` : undefined}
            aria-pressed={picked?.side === side && picked.i === i} onClick={e => tap(side, i, e)}
            className={`${card} ${size} ${done ? `border-transparent! bg-leaf-pale! text-leaf-deep! ${side ? 'rounded-l-md' : 'rounded-r-md'}` : ''} ${missed ? 'missed border-berry! bg-berry-pale!' : ''}`}
          >{pairs[i][side]}{done && side === 0 && <Seam />}
            {missed && <CloseIcon className="absolute right-1.5 top-1.5 h-4 w-4 text-berry" />}</button>
        })}
      </div>)}
    </div>
    <Meaning text={last ? pairs[last.i][last.side] : undefined} lang={last?.side ? 'en' : 'sk'} lookup={lookup} className="-my-3 rail:col-span-2 short:-my-1.5" />
  </>
}
