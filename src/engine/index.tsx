import { useEffect, useRef, useState } from 'react'
import type { Exercise, Lesson, LessonResult, Progress, Verdict } from '../types'
import { grade } from './check'
import { Choice, Listen, Match, Prompt, Speak, Written } from './exercises'
import { practised, wordsOf } from './review'
import { withoutKind } from './session'
import { play } from './sounds'
import { hush, lacksSlovakVoice, speak } from './speech'
import { hints, isSlovak } from './vocab'
import { getSetting, setSetting } from '../settings'
import { bigKey, onGold, paint } from '../ui/colors'
import { CheckIcon, CloseIcon, FlameIcon } from '../ui/Icons'
import { Flag } from '../ui/JourneyArt'
import { Band, Finale, Numbers } from '../ui/LessonArt'
import { Modal } from '../ui/Modal'
import { Tappable } from '../ui/Tappable'

export { checkAnswer } from './check'
export { canRecognise, lacksSlovakVoice, speak, unlockSpeech } from './speech'
export { buildLesson, buildReview, LESSON_SIZE } from './session'

const PRAISE = ['Výborne!', 'Super!', 'Skvelé!', 'Presne tak!', 'Paráda!'] // each word is in content/words.ts

const feedback = {
  correct: { sheet: 'bg-leaf-pale text-leaf-deep', cloth: 'bg-leaf text-cream', key: 'leaf', Icon: CheckIcon },
  typo: { sheet: 'bg-gold-pale text-[#5c3a00]', cloth: 'bg-gold text-ink', key: 'gold', Icon: CheckIcon },
  wrong: { sheet: 'bg-berry-pale text-berry-deep', cloth: 'bg-berry text-cream', key: 'berry', Icon: CloseIcon },
} as const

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
  exercise: Exercise; lesson: Lesson; dev: boolean; keyboard: boolean; toggle(): void; cannot(): void; advance(right: boolean, missed?: string[]): void
}) {
  const [selected, pick] = useState(-1)
  const [text, setText] = useState('')
  const [result, setResult] = useState<{ verdict: Verdict; answer: string } | null>(null)
  const [missed, setMissed] = useState<string[]>([]) // words of wrong pairs
  const [praise] = useState(() => PRAISE[Math.floor(Math.random() * PRAISE.length)])
  const ready = exercise.kind === 'choice' ? selected >= 0
    : exercise.kind === 'match' || exercise.kind === 'speak' ? !!result : !!text.trim()
  // These two check themselves, so they only show a button once they are done.
  const selfChecking = exercise.kind === 'match' || exercise.kind === 'speak'
  const inSlovak = exercise.kind === 'listen' || (exercise.kind === 'translate' && exercise.from === 'en')
    || (exercise.kind === 'choice' && isSlovak(exercise.choices, lesson.vocab))

  /** Shows the verdict with its sound, then says the Slovak answer if the learner has not just heard it. */
  function settle(verdict: Verdict, answer: string, say?: string) {
    setResult({ verdict, answer })
    play(verdict === 'wrong' ? 'wrong' : 'right')
    if (say) later.current = window.setTimeout(() => speak(say), 450)
  }
  const later = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(later.current), [])

  function submit() {
    if (result) return advance(result.verdict !== 'wrong', missed)
    if (!ready) return
    switch (exercise.kind) {
      case 'choice':
        return settle(selected === exercise.answer ? 'correct' : 'wrong', exercise.choices[exercise.answer],
          inSlovak ? exercise.choices[exercise.answer] : undefined)
      case 'translate':
      case 'listen': {
        const { verdict, answer } = grade(text, exercise.answers, lesson.title === 'Unit trophy')
        settle(verdict, answer, exercise.kind === 'listen' ? exercise.sk : exercise.from === 'en' ? answer : undefined)
      }
    }
  }

  const action = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    // Without the browser's own scrolling, which would pull the question away while the learner is still choosing.
    if (result || (ready && exercise.kind === 'choice')) action.current?.focus({ preventScroll: true })
    // The sheet with the verdict is tall: bring the end of the answers above it.
    if (result) window.scrollTo({ top: document.documentElement.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [result, ready, exercise.kind])

  useEffect(() => { window.scrollTo(0, 0) }, []) // the last question may have been scrolled

  const look = result && feedback[result.verdict]

  return <>
    <div className="flex min-w-0 flex-1 animate-slide flex-col gap-5 px-4 pb-6 pt-4 short:gap-3 short:pb-5 short:pt-1">
      {exercise.kind !== 'listen' && exercise.kind !== 'match' && <Prompt exercise={exercise} vocab={lesson.vocab} />}
      {exercise.kind === 'choice' && <Choice exercise={exercise} vocab={lesson.vocab} selected={selected} pick={pick} checked={!!result} />}
      {exercise.kind === 'translate' && <Written exercise={exercise} lesson={lesson}
        keyboard={keyboard} toggle={toggle} value={text} onChange={setText} verdict={result?.verdict} />}
      {exercise.kind === 'listen' && <Listen exercise={exercise} lesson={lesson} cannot={cannot}
        keyboard={keyboard} toggle={toggle} value={text} onChange={setText} verdict={result?.verdict} />}
      {exercise.kind === 'match' && <Match pairs={exercise.pairs} onDone={(missed) => { setMissed(missed); settle('correct', '') }} />}
      {exercise.kind === 'speak' && !result && <Speak exercise={exercise} cannot={cannot}
        onDone={right => settle(right ? 'correct' : 'wrong', exercise.sk, right ? undefined : exercise.sk)} />}
    </div>
    <div className={'sticky bottom-0 z-10 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 short:pb-[max(0.75rem,env(safe-area-inset-bottom))] short:pt-2.5 ' + (look ? look.sheet : selfChecking && !dev ? 'hidden' : 'border-t-2 border-line bg-cream')}>
      {dev && !result && <div className="mb-3 flex items-center justify-between gap-3 text-[15px] font-semibold leading-snug">
        <p className="max-h-24 overflow-y-auto">{solutions(exercise)}</p>
        <button type="button" onClick={() => advance(true)}
          className="shrink-0 rounded-xl border-2 border-line px-3 py-1.5 font-bold text-wine">Skip</button>
      </div>}
      <div role="status">
        {result && look && <div className="mb-4 flex animate-pop items-center short:mb-2.5 gap-3">
          <span className={`cloth h-17 w-14 shrink-0 self-start border-t-4 border-ink px-3 pt-2.5 ${look.cloth}`}>
            <look.Icon className="h-8 w-8" />
          </span>
          <div className="min-w-0">
            {result.verdict === 'correct' ? <>
              <div className="flex items-baseline gap-3">
                <strong className="folk-type text-2xl leading-tight"><Tappable parts={hints(praise)} /></strong>
                <span className="font-bold">Correct</span>
              </div>
              {inSlovak && exercise.kind !== 'choice' && <p className="text-lg font-bold leading-snug"><Tappable parts={hints(result.answer, lesson.vocab)} /></p>}
            </> : <>
              <strong className="block folk-type text-2xl leading-tight">
                {result.verdict === 'typo' ? 'Almost! Check the spelling' : exercise.kind === 'speak' ? 'Not quite. Listen:' : 'Correct answer:'}</strong>
              <p className="whitespace-pre-line text-lg font-bold leading-snug">
                {inSlovak || exercise.kind === 'speak' ? <Tappable parts={hints(result.answer, lesson.vocab)} /> : result.answer}</p>
            </>}
          </div>
        </div>}
      </div>
      {(result || !selfChecking) && <button ref={action} data-action className={bigKey} disabled={!ready} onClick={submit}
        style={{ ...paint(look ? look.key : 'wine'), ...(look?.key === 'gold' && onGold) }}>
        {result ? 'Continue' : 'Check'}
      </button>}
    </div>
  </>
}

export function LessonPlayer(props: { lesson: Lesson; plans: Progress['words']; dev?: boolean; onFinish(r: LessonResult): void; onExit(): void }) {
  const { lesson, plans, dev = false, onFinish, onExit } = props
  const [keyboard, setKeyboard] = useState(false)
  const [started] = useState(() => performance.now())
  const [seconds, setSeconds] = useState(0)
  const [queue, setQueue] = useState(lesson.exercises)
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [words, setWords] = useState<LessonResult['words']>({})
  const [taught] = useState(() => new Set(wordsOf(lesson.exercises).map((w) => w.key)))
  const [run, setRun] = useState(0)
  const [swaps, setSwaps] = useState(0)
  const exercise = queue[index]
  const total = queue.length
  const [planned, setPlanned] = useState(queue.length) // before mistakes come back at the end
  const [voiceMissing, setVoiceMissing] = useState(() => lacksSlovakVoice() && !getSetting('voiceNote'))

  const [leaving, setLeaving] = useState(false)

  function go(next: number, length: number) {
    if (next >= length) {
      setSeconds(Math.floor((performance.now() - started) / 1000))
      play('finish')
    }
    setIndex(next)
  }

  function skipKind(kind: 'listen' | 'speak') {
    hush()
    const next = withoutKind(queue, index, kind, lesson.spare)
    setPlanned(withoutKind(queue.slice(0, planned), index, kind, lesson.spare).length)
    setQueue(next)
    setSwaps(swaps + 1)
    go(index, next.length)
  }

  function advance(right: boolean, missed: string[] = []) {
    setRun(right ? run + 1 : 0)
    if (right) setCorrect(correct + 1)
    // Only the first try counts: an exercise that comes back at the end can't turn a miss into a hit.
    if (index < planned) {
      const next = { ...words }
      for (const [key, ok] of Object.entries(practised(exercise, right, missed, { plans, taught, vocab: lesson.vocab }))) next[key] = ok && next[key] !== false
      setWords(next)
    }
    const again = !right && index < planned
    if (again) setQueue([...queue, exercise])
    go(index + 1, total + Number(again))
  }

  const player = useRef<HTMLElement>(null)
  useEffect(() => {
    function enter(event: KeyboardEvent) {
      if (event.key !== 'Enter' || event.isComposing || player.current?.querySelector('dialog')) return
      if (event.target !== document.body && !player.current?.contains(event.target as Node)) return
      if (!event.repeat && event.target instanceof HTMLButtonElement) return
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

  return <section ref={player} aria-label={lesson.title} className="relative flex min-h-dvh flex-col overflow-x-clip wrap-anywhere sm:py-[max(0px,calc((100dvh-50rem)/2))]">
    <div className="flex items-center gap-2 pl-3 pr-4 pt-5 short:pt-2">
      <button aria-label="Exit lesson" onClick={() => (index > 0 && !dev ? setLeaving(true) : onExit())} className="grid h-11 w-11 shrink-0 place-items-center text-soft"><CloseIcon className="h-7 w-7" /></button>
      <Band value={index} max={total} label="Lesson progress" />
    </div>
    <div className="flex h-7 items-center justify-between pl-15 pr-4 font-mono text-[14px] text-soft short:absolute short:right-0 short:top-13">
      <span className={run > 1 ? 'short:hidden' : ''}>{index + 1} of {total}</span>
      {run > 1 && <span key={run} className="flex animate-pop items-center gap-1 text-ember-deep"><FlameIcon className="h-5 w-5" />{run}<span className="ml-1 short:sr-only">in a row</span></span>}
    </div>
    {voiceMissing && <div className="mx-4 mt-4 flex items-start gap-3 rounded-2xl bg-gold-pale p-4 text-[15px] font-semibold leading-snug">
      <p>This device has no Slovak voice, so listening exercises are left out. You can add one in the device's text-to-speech settings.</p>
      <button type="button" className="shrink-0 font-bold text-wine" onClick={() => {
        setSetting('voiceNote', true)
        setVoiceMissing(false)
      }}>Got it</button>
    </div>}
    <Step key={`${index}-${swaps}`} exercise={exercise} lesson={lesson} dev={dev} keyboard={keyboard}
      toggle={() => setKeyboard(!keyboard)} cannot={() => skipKind(exercise.kind === 'speak' ? 'speak' : 'listen')} advance={advance} />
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
