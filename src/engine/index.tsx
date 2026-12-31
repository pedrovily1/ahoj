import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Exercise, Lesson, LessonResult, Progress, Verdict } from '../types'
import { compare, grade, type Mark } from './check'
import { sentenceHints } from './align'
import { englishHints } from './english'
import { Choice, FillGap, Listen, Match, Prompt, Speak, Written } from './exercises'
import { fill, gapOf } from './gap'
import { lookups } from './meaning'
import { onceMore } from './pace'
import { practised, wordsOf } from './review'
import { answer, begin, isOver, skipKind, type Round } from './round'
import { play } from './sounds'
import { hush, isSpeaking, lacksSlovakVoice, onSpeaking, speak } from './speech'
import { hints, isSlovak, markParts } from './vocab'
import { getSetting, setSetting } from '../settings'
import { bigKey, paint } from '../ui/colors'
import { CheckIcon, CloseIcon, FlameIcon, SpeakerIcon } from '../ui/Icons'
import { Flag } from '../ui/JourneyArt'
import { Bar } from '../ui/Bar'
import { Finale, Numbers } from '../ui/LessonArt'
import { Modal } from '../ui/Modal'
import { Reaction } from '../ui/reaction'
import type { StorkPose } from '../ui/Stork'
import { Tappable } from '../ui/Tappable'

export { checkAnswer } from './check'
export { canRecognise, lacksSlovakVoice, speak, unlockSpeech } from './speech'
export { buildLesson, buildReview, LESSON_SIZE } from './session'

const PRAISE = ['Výborne!', 'Super!', 'Skvelé!', 'Presne tak!', 'Paráda!'] // each word is in content/words.ts

const feedback = {
  correct: { sheet: 'bg-leaf-pale text-leaf-deep', cloth: 'bg-leaf text-cream', Icon: CheckIcon },
  typo: { sheet: 'bg-gold-pale text-[#5c3a00]', cloth: 'bg-gold text-ink', Icon: CheckIcon },
  wrong: { sheet: 'bg-berry-pale text-berry-deep', cloth: 'bg-berry text-cream', Icon: CloseIcon },
} as const

/** Right after the verdict appears, a tap was meant for what stood there before. */
const TOO_SOON = 250

/** Every accepted answer, shown in developer mode. */
function solutions(e: Exercise): string {
  switch (e.kind) {
    case 'choice': return e.choices[e.answer]
    case 'match': return e.pairs.map(pair => pair.join(' = ')).join(' · ')
    case 'speak': return e.sk
    default: return e.answers.join(' / ')
  }
}

function Step({ exercise, lesson, dev, keyboard, toggle, cannot, advance }: {
  exercise: Exercise; lesson: Lesson; dev: boolean; keyboard: boolean; toggle(): void; cannot(): void; advance(right: boolean, missed?: string[], helped?: boolean): void
}) {
  const [selected, pick] = useState(-1)
  const [text, setText] = useState('')
  const [result, setResult] = useState<{ verdict: Verdict; answer: string; diff?: ReturnType<typeof compare> } | null>(null)
  const [helped, setHelped] = useState(false) // took a hint
  const [missed, setMissed] = useState<string[]>([]) // words of wrong pairs
  const [praise] = useState(() => PRAISE[Math.floor(Math.random() * PRAISE.length)])
  const ready = !!result || (exercise.kind === 'choice' ? selected >= 0 : !!text.trim())
  // These two check themselves, so they only show a button once they are done.
  const selfChecking = exercise.kind === 'match' || exercise.kind === 'speak'
  const lookup = lookups(lesson.vocab, exercise.kind === 'translate' && exercise.from === 'sk' ? [exercise.prompt] : [])
  const gap = exercise.kind === 'choice' ? gapOf(exercise.prompt) : null
  const inSlovak = exercise.kind === 'listen' || (exercise.kind === 'translate' && exercise.from === 'en')
    || (exercise.kind === 'choice' && isSlovak(gap ? [fill(gap.line, exercise.choices[exercise.answer])] : exercise.choices, lesson.vocab))

  // The stork answers every step: a pair in a match game only for a moment.
  const speaking = useSyncExternalStore(onSpeaking, isSpeaking)
  const [glance, setGlance] = useState<StorkPose>()
  useEffect(() => {
    const over = glance && window.setTimeout(() => setGlance(undefined), 900)
    return () => window.clearTimeout(over)
  }, [glance])
  const pose = result ? (result.verdict === 'wrong' ? 'kind' : 'nod') : glance ?? (speaking ? 'listen' : ready ? 'think' : 'stand')

  const settledAt = useRef(0)

  /** Shows the verdict with its sound, then says the Slovak answer if the learner has not just heard it. */
  function settle(verdict: Verdict, answer: string, say?: string, given = '') {
    setResult({ verdict, answer, diff: given ? compare(given, answer) : undefined })
    settledAt.current = performance.now()
    play(verdict === 'wrong' ? 'wrong' : 'right')
    if (say) later.current = window.setTimeout(() => speak(say), 450)
  }
  const later = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(later.current), [])

  function submit() {
    if (result) return performance.now() - settledAt.current < TOO_SOON ? undefined : advance(result.verdict !== 'wrong', missed, helped)
    if (!ready) return
    switch (exercise.kind) {
      case 'choice': {
        const right = exercise.choices[exercise.answer]
        const answer = gap ? fill(gap.line, right) : right
        return settle(selected === exercise.answer ? 'correct' : 'wrong', answer, inSlovak ? answer : undefined, gap ? fill(gap.line, exercise.choices[selected]) : exercise.choices[selected])
      }
      case 'translate':
      case 'listen': {
        const { verdict, answer } = grade(text, exercise.answers, lesson.title === 'Unit trophy')
        settle(verdict, answer, exercise.kind === 'listen' ? exercise.sk : exercise.from === 'en' ? answer : undefined, text)
      }
    }
  }

  const verdict = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!result) return
    // Screen readers read the verdict once, and Tab goes on to the words of the answer and Continue.
    verdict.current?.focus({ preventScroll: true })
    // The sheet with the verdict is tall: bring the end of the answers above it.
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [result])

  useEffect(() => { window.scrollTo(0, 0) }, []) // the last question may have been scrolled

  const look = result && feedback[result.verdict]
  const slovakAnswer = inSlovak || exercise.kind === 'speak'
  /** The right answer. What the learner had otherwise stands out, unless that is most of it. */
  function answerParts({ answer, diff }: { answer: string; diff?: { answer: Mark[] } }) {
    const parts = exercise.kind === 'translate' ? sentenceHints(answer, slovakAnswer ? 'sk' : 'en', exercise.prompt)
      : slovakAnswer ? hints(answer, lesson.vocab) : englishHints(answer)
    return diff && diff.answer.filter((mark) => mark === 'ok').length * 2 >= diff.answer.length ? markParts(parts, (word) => (diff.answer[word] ?? 'ok') !== 'ok') : parts
  }

  return <Reaction value={pose}>
    <div className="flex min-w-0 flex-1 animate-slide flex-col gap-4 px-4 pb-4 pt-2 short:gap-2 short:pb-0 short:pt-1 rail:grid rail:grid-cols-2 rail:grid-rows-[auto_1fr] rail:gap-x-6">
      {exercise.kind !== 'listen' && exercise.kind !== 'match' && !gap && <Prompt exercise={exercise} vocab={lesson.vocab} />}
      {exercise.kind === 'choice' && (gap
        ? <FillGap exercise={exercise} gap={gap} vocab={lesson.vocab} selected={selected} pick={pick} checked={!!result} lookup={lookup} />
        : <Choice exercise={exercise} vocab={lesson.vocab} selected={selected} pick={pick} check={submit} checked={!!result} lookup={lookup} />)}
      {exercise.kind === 'translate' && <Written exercise={exercise} lesson={lesson}
        lookup={lookup} keyboard={keyboard} toggle={toggle} value={text} onChange={setText} onHint={() => setHelped(true)} marks={result?.diff?.given} />}
      {exercise.kind === 'listen' && <Listen exercise={exercise} lesson={lesson} cannot={cannot}
        lookup={lookup} keyboard={keyboard} toggle={toggle} value={text} onChange={setText} onHint={() => setHelped(true)} marks={result?.diff?.given} />}
      {exercise.kind === 'match' && <Match pairs={exercise.pairs} lookup={lookup} onPair={right => setGlance(right ? 'nod' : 'kind')} onDone={(missed) => { setMissed(missed); settle('correct', '') }} />}
      {exercise.kind === 'speak' && !result && <Speak exercise={exercise} cannot={cannot}
        onDone={right => settle(right ? 'correct' : 'wrong', exercise.sk, right ? undefined : exercise.sk)} />}
    </div>
    <div className={'sticky bottom-0 z-10 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 short:pb-[max(0.5rem,env(safe-area-inset-bottom))] short:pt-2 ' + (look ? look.sheet + ' rail:flex rail:items-center rail:justify-between rail:gap-4' : selfChecking && !dev ? 'hidden' : 'border-t-2 border-line bg-cream')}>
      {dev && !result && <div className="mb-3 flex items-center justify-between gap-3 text-[15px] font-semibold leading-snug">
        <p className="max-h-24 overflow-y-auto">{solutions(exercise)}</p>
        <button type="button" onClick={() => advance(true)}
          className="shrink-0 rounded-xl border-2 border-line px-3 py-1.5 font-bold text-wine">Skip</button>
      </div>}
      {result && look && <div ref={verdict} role="group" tabIndex={-1} aria-labelledby="verdict" aria-describedby="answer"
        className="mb-3 flex max-h-[45dvh] animate-pop items-start gap-3 overflow-y-auto short:mb-2 rail:mb-0">
        <span className={`cloth h-15 w-12 shrink-0 huge:hidden border-t-4 border-ink px-2 pt-2 ${look.cloth}`}>
          <look.Icon className="h-8 w-8" />
        </span>
        <div className="min-w-0 flex-1">
          <div id="verdict" className="flex flex-wrap items-baseline gap-x-3">
            <strong className="folk-type text-[1.375rem] leading-tight">
              {result.verdict === 'correct' ? <Tappable parts={hints(praise)} /> : result.verdict === 'typo' ? 'Almost!' : 'Not quite'}</strong>
            <span className="font-bold leading-snug">{result.verdict === 'correct'
              ? helped ? 'Correct, with a hint: no XP for this one' : 'Correct'
              : exercise.kind !== 'choice' && result.diff?.note}</span>
          </div>
          {(result.verdict !== 'correct' || (inSlovak && exercise.kind !== 'choice')) && result.answer && <p id="answer" lang={slovakAnswer ? 'sk' : undefined}
            className="whitespace-pre-line text-xl font-bold leading-normal text-ink">
            {result.verdict !== 'correct' && <span className="sr-only" lang="en">The right answer: </span>}
            <Tappable parts={answerParts(result)} /></p>}
        </div>
        {slovakAnswer && result.answer && <button type="button" aria-label="Listen again" onClick={() => speak(result.answer)}
          className="grid h-11 w-11 shrink-0 place-items-center text-wine"><SpeakerIcon className="h-7 w-7" /></button>}
      </div>}
      {(result || !selfChecking) && <button data-action className={`${bigKey} short:min-h-13 short:py-2 ${result ? 'rail:w-72 rail:shrink-0' : ''}`} disabled={!ready} onClick={submit}
        style={paint('wine')}>
        {result ? 'Continue' : 'Check'}
      </button>}
    </div>
  </Reaction>
}

export function LessonPlayer(props: { lesson: Lesson; plans: Progress['words']; dev?: boolean; onFinish(r: LessonResult): void; onExit(): void }) {
  const { lesson, plans, dev = false, onFinish, onExit } = props
  const [keyboard, setKeyboard] = useState(false)
  const [started] = useState(() => performance.now())
  const [seconds, setSeconds] = useState(0)
  const [round, setRound] = useState(() => begin(lesson.exercises))
  const { queue, planned, index, correct, words } = round
  const [taught] = useState(() => new Set(wordsOf(lesson.exercises).map((w) => w.key)))
  const [run, setRun] = useState(0)
  const [swaps, setSwaps] = useState(0)
  const exercise = queue[index]
  const total = queue.length
  const [voiceMissing, setVoiceMissing] = useState(() => lacksSlovakVoice() && !getSetting('voiceNote'))

  const [leaving, setLeaving] = useState(false)

  function go(next: Round) {
    if (isOver(next)) {
      setSeconds(Math.floor((performance.now() - started) / 1000))
      play('finish')
    }
    setRound(next)
  }

  function cannot(kind: 'listen' | 'speak') {
    hush()
    setSwaps(swaps + 1)
    go(skipKind(round, kind, lesson.spare))
  }

  /** An answer with a hint earns no XP and its word comes back sooner, but the question is not asked again. */
  function advance(right: boolean, missed: string[] = [], helped = false) {
    setRun(right ? run + Number(!helped) : 0)
    go(answer(round, right, practised(exercise, right && !helped, missed, { plans, taught, vocab: lesson.vocab }), helped))
  }

  const player = useRef<HTMLElement>(null)
  useEffect(() => {
    function enter(event: KeyboardEvent) {
      // Space works on the verdict too, as if Continue had the focus.
      const onVerdict = event.target instanceof HTMLElement && event.target.getAttribute('aria-labelledby') === 'verdict'
      if (!(event.key === 'Enter' || (event.key === ' ' && onVerdict)) || event.isComposing || player.current?.querySelector('dialog')) return
      if (event.target !== document.body && !player.current?.contains(event.target as Node)) return
      // On the chosen answer, Enter checks it instead of choosing it again.
      if (!event.repeat && event.target instanceof HTMLButtonElement && !event.target.closest('[aria-labelledby="ask"] [aria-pressed="true"]')) return
      event.preventDefault()
      if (!event.repeat) player.current?.querySelector<HTMLButtonElement>('[data-action]')?.click()
    }
    document.addEventListener('keydown', enter)
    return () => document.removeEventListener('keydown', enter)
  }, [])

  if (!exercise) {
    const accuracy = Math.round(100 * correct / (total || 1))
    const stats = [
      { label: 'XP', look: 'text-ochre', value: '+' + (10 + correct + (total && correct === total ? 5 : 0)) },
      { label: 'Right', look: 'text-leaf', value: accuracy + '%' },
      { label: 'Time', look: 'text-sky', value: Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') },
    ]
    return <section ref={player} aria-label="Lesson results">
      <Finale confetti title={accuracy === 100 ? 'Perfect lesson!' : 'Lesson complete!'} detail={lesson.title}
        prop={<div className="h-44 w-27"><Flag pattern={lesson.title === 'Unit trophy' ? 'cup' : 'heart'} state="completed" turn /></div>}
        onNext={() => onFinish({ lessonId: lesson.id, correct, total, words })}>
        <Numbers of={stats} className="mt-6 short:mt-3" />
        {dev && <p className="mt-4 font-bold">Developer mode: this lesson was not saved.</p>}
      </Finale>
    </section>
  }

  const again = index >= planned
  const comingBack = onceMore(round.mistakes).length
  // A word of encouragement beside the counter, with nothing to tap.
  const milestone = again || planned < 5 ? '' : index === Math.ceil(planned / 2) ? 'halfway!' : index + 1 === planned && !comingBack ? 'last one' : ''
  const streak = run > 1 && !again && !milestone

  return <section ref={player} aria-label={lesson.title} className="relative flex min-h-dvh flex-col overflow-x-clip wrap-anywhere rail:mx-[calc((100%-min(100vw,60rem))/2)] sm:py-[max(0px,calc((100dvh-50rem)/2))]">
    <div className="flex items-center gap-2 pl-3 pr-4 pt-5 short:pt-2">
      <button aria-label="Exit lesson" onClick={() => (index > 0 && !dev ? setLeaving(true) : onExit())} className="grid h-11 w-11 shrink-0 place-items-center text-soft"><CloseIcon className="h-7 w-7" /></button>
      <Bar value={Math.min(index, planned)} max={planned} label="Lesson progress" />
      {again && <div className="flex animate-pop" style={{ width: 0.5 + 1.75 * (total - planned) + 'rem' }}>
        <Bar value={index - planned} max={total - planned} label="Once more" color="var(--color-honey)" /></div>}
    </div>
    <div className="flex h-7 items-center justify-between pl-15 pr-4 font-mono text-[14px] text-soft short:absolute short:right-0 short:top-13 huge:static rail:right-1/2">
      {/* Small phones held upright have no room beside the title, so they get the short form. */}
      <span className={streak ? 'short:hidden' : ''}>
        {again ? <span className="font-bold text-wine"><span className="short:max-[480px]:hidden">Once more: </span>
          <span className="hidden short:max-[480px]:inline">Again </span>{index - planned + 1}<span className="short:max-[480px]:hidden"> of </span>
          <span className="hidden short:max-[480px]:inline">/</span>{total - planned}</span> : <>
          {index + 1} of {planned}
          {milestone ? <span className="ml-2 inline-block animate-pop rounded-full bg-leaf-pale px-2.5 font-bold text-leaf-deep short:max-[480px]:hidden">{milestone}</span>
            : comingBack > 0 && <><span className="short:max-[480px]:hidden">, then {comingBack} again</span>
              <span className="hidden short:max-[480px]:inline"> +{comingBack}</span></>}
        </>}
      </span>
      <span role="status" className="sr-only">{again && index === planned ? 'Once more: the questions you missed' : milestone}</span>
      {streak && <span key={run} className="flex animate-pop items-center gap-1 text-ember-deep"><FlameIcon className="h-5 w-5" />{run}<span className="ml-1 max-[359px]:sr-only short:sr-only">in a row</span></span>}
    </div>
    {voiceMissing && <div className="mx-4 mt-4 flex items-start gap-3 rounded-2xl bg-gold-pale p-4 text-[15px] font-semibold leading-snug">
      <p>This device has no Slovak voice, so listening exercises are left out. You can add one in the device's text-to-speech settings.</p>
      <button type="button" className="shrink-0 font-bold text-wine" onClick={() => {
        setSetting('voiceNote', true)
        setVoiceMissing(false)
      }}>Got it</button>
    </div>}
    <Step key={`${index}-${swaps}`} exercise={exercise} lesson={lesson} dev={dev} keyboard={keyboard}
      toggle={() => setKeyboard(!keyboard)} cannot={() => cannot(exercise.kind === 'speak' ? 'speak' : 'listen')} advance={advance} />
    {leaving && <Modal label="Leave this lesson?" onClose={() => setLeaving(false)}>
      <div className="px-6 pb-6 pt-7">
        <h2 className="text-[30px] leading-tight text-wine">Leave this lesson?</h2>
        <p className="mb-5 mt-2 text-lg font-semibold leading-snug">Your answers so far won’t be saved, and you won’t get XP for them.</p>
        <button autoFocus type="button" className={bigKey} onClick={() => setLeaving(false)}>Keep learning</button>
        <button type="button" className="mt-2 min-h-12 w-full rounded-xl text-lg font-bold text-wine" onClick={onExit}>Leave lesson</button>
      </div>
    </Modal>}
  </section>
}
