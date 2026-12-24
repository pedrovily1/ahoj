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
import { Bar } from '../ui/Bar'
import { bigKey, face, paint } from '../ui/colors'
import { CheckIcon, ClockIcon, CloseIcon, FlameIcon, LightningIcon, TargetIcon } from '../ui/Icons'
import { Confetti, Tatras } from '../ui/Scenery'
import { Stork } from '../ui/Stork'
import { Tappable } from '../ui/Tappable'

export { checkAnswer } from './check'
export { canRecognise, lacksSlovakVoice, speak, unlockSpeech } from './speech'
export { buildLesson, buildReview, LESSON_SIZE } from './session'

const PRAISE = ['Výborne!', 'Super!', 'Skvelé!', 'Presne tak!', 'Paráda!'] // each word is in content/words.ts

const feedback = {
  correct: { sheet: 'bg-[#d3f3e2] text-leaf-deep', key: 'leaf', Icon: CheckIcon },
  typo: { sheet: 'bg-[#fff0c2] text-[#6e4a00]', key: 'gold', Icon: CheckIcon },
  wrong: { sheet: 'bg-[#ffdce6] text-berry-deep', key: 'berry', Icon: CloseIcon },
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
    <div className="flex min-w-0 flex-1 animate-slide flex-col gap-5 px-4 pb-8 pt-5">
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
    <div className={'sticky bottom-0 z-10 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 ' + (look ? look.sheet : selfChecking && !dev ? 'hidden' : 'border-t-2 border-line bg-white')}>
      {dev && !result && <div className="mb-3 flex items-center justify-between gap-3 text-[15px] font-semibold leading-snug">
        <p className="max-h-24 overflow-y-auto">{solutions(exercise)}</p>
        <button type="button" onClick={() => advance(true)}
          className="shrink-0 rounded-xl border-2 border-line px-3 py-1.5 font-display font-bold text-sky-deep">Skip</button>
      </div>}
      <div role="status">
        {result && look && <div className="mb-4 flex animate-pop items-center gap-3">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white">
            <look.Icon className="h-8 w-8" />
          </span>
          <div className="min-w-0">
            {result.verdict === 'correct' ? <>
              <strong className="block font-display text-2xl font-extrabold leading-tight"><Tappable parts={hints(praise)} /></strong>
              <span className="font-bold">Correct</span>
              {inSlovak && <p className="text-lg font-bold leading-snug"><Tappable parts={hints(result.answer, lesson.vocab)} /></p>}
            </> : <>
              <strong className="block font-display text-2xl font-extrabold leading-tight">
                {result.verdict === 'typo' ? 'Almost! Check the spelling' : 'Correct answer:'}</strong>
              <p className="whitespace-pre-line text-lg font-bold leading-snug">
                {inSlovak || exercise.kind === 'speak' ? <Tappable parts={hints(result.answer, lesson.vocab)} /> : result.answer}</p>
            </>}
          </div>
        </div>}
      </div>
      {(result || !selfChecking) && <button ref={action} data-action className={bigKey} disabled={!ready} onClick={submit}
        style={{ ...paint(look ? look.key : 'leaf'), ...(look?.key === 'gold' && { color: '#5a3b00' }) }}>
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
      { label: 'Total XP', color: 'gold', Icon: LightningIcon, value: 10 + correct + (total && correct === total ? 5 : 0) },
      { label: accuracy === 100 ? 'Perfect' : 'Accuracy', color: 'leaf', Icon: TargetIcon, value: accuracy + '%' },
      { label: 'Time', color: 'sky', Icon: ClockIcon, value: Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') },
    ] as const
    return <section ref={player} style={paint('leaf')}
      className="relative flex min-h-dvh flex-col overflow-hidden bg-[linear-gradient(#8fd0ff,#eaf7ff_60%)]">
      <Confetti />
      <div className="my-auto px-4 pt-10 text-center">
        <h1 className="animate-pop text-5xl font-extrabold leading-none text-[#0b3f6d]">Lesson complete!</h1>
        <dl className="mt-7 grid grid-cols-3 gap-3">
          {stats.map(({ label, color, Icon, value }) => <div key={label} style={paint(color)}
            className="overflow-hidden rounded-2xl border-3 border-(--c) bg-(--c)">
            <dt className={'py-1 font-display text-lg font-bold leading-6 ' + (color === 'gold' ? 'text-[#5a3b00]' : 'text-white')}>{label}</dt>
            <dd className="flex items-center justify-center gap-1 rounded-xl bg-white py-3.5 font-display text-2xl font-extrabold leading-none">
              <Icon className="h-7 w-7" />{value}</dd>
          </div>)}
        </dl>
        {dev && <p className="mt-4 font-bold">Developer mode: this lesson was not saved.</p>}
      </div>
      <div className="relative mt-6">
        <Tatras className="h-72" />
        <Stork pose="cheer" className="absolute bottom-1 left-1/2 h-68 -translate-x-1/2" />
      </div>
      <div className="relative z-20 bg-[color-mix(in_srgb,var(--c)_82%,white)] px-4 pb-8 pt-2">
        <button autoFocus data-action className={bigKey}
          style={{ ...face('#fff', 'var(--color-leaf-deep)'), color: 'var(--color-leaf-deep)' }}
          onClick={() => onFinish({ lessonId: lesson.id, correct, total, words })}>Continue</button>
      </div>
    </section>
  }

  return <section ref={player} aria-label={lesson.title} className="flex min-h-dvh flex-col overflow-x-clip wrap-anywhere">
    <div className="flex items-center gap-3 px-4 pt-6">
      <button aria-label="Exit lesson" onClick={onExit} className="p-1 text-[#8fa3b3]"><CloseIcon className="h-7 w-7" /></button>
      <div className="relative flex flex-1">
        <Bar value={index} max={total} label="Lesson progress" className="h-5" />
        {run > 1 && <span key={run} className="absolute -top-4 left-2 animate-pop font-display text-[15px] font-extrabold leading-none text-ember-deep">
          {run} in a row</span>}
      </div>
      {run > 1 && <FlameIcon key={run} className="h-8 w-8 animate-pop" />}
    </div>
    {voiceMissing && <div className="mx-4 mt-4 flex items-start gap-3 rounded-2xl bg-[#fff0c2] p-4 text-[15px] font-semibold leading-snug">
      <p>This device has no Slovak voice, so listening exercises are left out. You can add one in the device's text-to-speech settings.</p>
      <button type="button" className="shrink-0 font-display font-bold text-sky-deep" onClick={() => {
        setSetting('voiceNote', true)
        setVoiceMissing(false)
      }}>Got it</button>
    </div>}
    <Step key={`${index}-${swaps}`} exercise={exercise} lesson={lesson} dev={dev} keyboard={keyboard}
      toggle={() => setKeyboard(!keyboard)} cannot={() => skipKind(exercise.kind === 'speak' ? 'speak' : 'listen')} advance={advance} />
  </section>
}
