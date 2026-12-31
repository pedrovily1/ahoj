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
import { Flag, Sun } from '../ui/JourneyArt'
import { Band, Ground, Hills, Peaks } from '../ui/LessonArt'
import { Confetti } from '../ui/Scenery'
import { Stork } from '../ui/Stork'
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
    if (result || (ready && exercise.kind === 'choice')) {
      action.current?.focus()
    }
  }, [result, ready, exercise.kind])

  const look = result && feedback[result.verdict]

  return <>
    <div className="flex min-w-0 flex-1 animate-slide flex-col gap-5 px-4 pb-8 pt-4 short:gap-3 short:pb-5 short:pt-1">
      {exercise.kind !== 'listen' && exercise.kind !== 'match' && <Prompt exercise={exercise} vocab={lesson.vocab} />}
      {exercise.kind === 'choice' && <Choice exercise={exercise} vocab={lesson.vocab} selected={selected} pick={pick} checked={!!result} />}
      <fieldset disabled={!!result} className="contents">
      {exercise.kind === 'translate' && <Written exercise={exercise} lesson={lesson}
        keyboard={keyboard} toggle={toggle} value={text} onChange={setText} />}
      {exercise.kind === 'listen' && <Listen exercise={exercise} lesson={lesson} cannot={cannot}
        keyboard={keyboard} toggle={toggle} value={text} onChange={setText} />}
      {exercise.kind === 'match' && <Match pairs={exercise.pairs} onDone={(missed) => { setMissed(missed); settle('correct', '') }} />}
      {exercise.kind === 'speak' && <Speak exercise={exercise} cannot={cannot}
        onDone={right => settle(right ? 'correct' : 'wrong', exercise.sk, right ? undefined : exercise.sk)} />}
      </fieldset>
    </div>
    <div className={'sticky bottom-0 z-10 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 short:pt-3 ' + (look ? look.sheet : selfChecking && !dev ? 'hidden' : 'border-t-2 border-line bg-cream')}>
      {dev && !result && <div className="mb-3 flex items-center justify-between gap-3 text-[15px] font-semibold leading-snug">
        <p className="max-h-24 overflow-y-auto">{solutions(exercise)}</p>
        <button type="button" onClick={() => advance(true)}
          className="shrink-0 rounded-xl border-2 border-line px-3 py-1.5 font-bold text-wine">Skip</button>
      </div>}
      <div role="status">
        {result && look && <div className="mb-4 flex animate-pop items-center gap-3">
          <span className={`cloth h-17 w-14 shrink-0 self-start border-t-4 border-ink px-3 pt-2.5 ${look.cloth}`}>
            <look.Icon className="h-8 w-8" />
          </span>
          <div className="min-w-0">
            {result.verdict === 'correct' ? <>
              <strong className="block folk-type text-2xl leading-tight"><Tappable parts={hints(praise)} /></strong>
              <span className="font-bold">Correct</span>
              {inSlovak && <p className="text-lg font-bold leading-snug"><Tappable parts={hints(result.answer, lesson.vocab)} /></p>}
            </> : <>
              <strong className="block folk-type text-2xl leading-tight">
                {result.verdict === 'typo' ? 'Almost! Check the spelling' : 'Correct answer:'}</strong>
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
      if (event.key !== 'Enter' || event.isComposing) return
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
    return <section ref={player} className="relative flex min-h-dvh flex-col overflow-hidden bg-cream">
      <Confetti />
      <div className="px-6 pt-10 short:pt-5">
        <h1 className="animate-pop text-[46px] leading-[1.1] text-wine max-[359px]:text-[40px]">{accuracy === 100 ? 'Perfect lesson!' : 'Lesson complete!'}</h1>
        <p className="mt-1 font-mono text-[15px] text-soft">{lesson.title}</p>
        <dl className="mt-6 flex divide-x-2 short:mt-3 divide-dashed divide-[#dccfa4]">
          {stats.map(({ label, look, value }) => <div key={label} className="flex grow flex-col-reverse pl-4 first:pl-0 max-[359px]:pl-3">
            <dt className="font-mono text-[15px] text-soft">{label}</dt>
            <dd className={`font-folk text-[38px] leading-[1.2] max-[359px]:text-[32px] ${look}`}>{value}</dd>
          </div>)}
        </dl>
        {dev && <p className="mt-4 font-bold">Developer mode: this lesson was not saved.</p>}
      </div>
      <div className="relative mt-auto flex items-end justify-center gap-1 overflow-hidden pt-8">
        <Peaks />
        <Hills />
        <Sun className="sun absolute right-6 top-2 h-18 w-18 short:hidden" />
        <Stork pose="cheer" className="relative -mb-1 h-60 max-[359px]:h-50 short:h-44" />
        <div className="relative h-44 w-27"><Flag pattern={lesson.title === 'Unit trophy' ? 'cup' : 'heart'} state="completed" turn /></div>
      </div>
      <Ground className="h-10" />
      <div className="relative z-20 px-6 pb-8 pt-5">
        <button autoFocus data-action className={bigKey}
          onClick={() => onFinish({ lessonId: lesson.id, correct, total, words })}>Continue</button>
      </div>
    </section>
  }

  return <section ref={player} aria-label={lesson.title} className="flex min-h-dvh flex-col overflow-x-clip wrap-anywhere">
    <div className="flex items-center gap-2 pl-3 pr-4 pt-5 short:pt-2">
      <button aria-label="Exit lesson" onClick={onExit} className="grid h-11 w-11 shrink-0 place-items-center text-soft"><CloseIcon className="h-7 w-7" /></button>
      <Band value={index} max={total} label="Lesson progress" />
    </div>
    <div className="flex h-7 items-center justify-between pl-15 pr-4 font-mono text-[14px] text-soft">
      <span>{index + 1} of {total}</span>
      {run > 1 && <span key={run} className="flex animate-pop items-center gap-1 text-ember-deep"><FlameIcon className="h-5 w-5" />{run} in a row</span>}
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
  </section>
}
