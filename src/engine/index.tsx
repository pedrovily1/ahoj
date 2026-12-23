import { useEffect, useRef, useState } from 'react'
import type { Exercise, Lesson, LessonResult, Verdict } from '../types'
import { grade } from './check'
import { button, Choice, Listen, Match, Translate } from './exercises'

export { checkAnswer } from './check'
export { speak } from './exercises'
export { buildLesson, LESSON_SIZE } from './session'

const primary = button + ' w-full border-emerald-700 bg-emerald-500 text-emerald-950 disabled:opacity-40'
const feedback = {
  correct: 'border-emerald-500 bg-emerald-50 text-emerald-950',
  typo: 'border-amber-400 bg-amber-50 text-amber-950',
  wrong: 'border-rose-500 bg-rose-50 text-rose-950',
}

function Step({ exercise, lesson, keyboard, toggle, advance }: {
  exercise: Exercise; lesson: Lesson; keyboard: boolean; toggle(): void; advance(right: boolean): void
}) {
  const [selected, pick] = useState(-1)
  const [text, setText] = useState('')
  const [links, update] = useState(() => exercise.kind === 'match' ? exercise.pairs.map(() => -1) : [])
  const [result, setResult] = useState<{ verdict: Verdict; answer: string } | null>(null)
  const ready = exercise.kind === 'choice' ? selected >= 0
    : exercise.kind === 'match' ? !links.includes(-1) : !!text.trim()

  function submit() {
    if (result) return advance(result.verdict !== 'wrong')
    if (!ready) return
    switch (exercise.kind) {
      case 'choice':
        return setResult({
          verdict: selected === exercise.answer ? 'correct' : 'wrong',
          answer: exercise.choices[exercise.answer],
        })
      case 'match':
        return setResult({
          verdict: links.every((right, i) => exercise.pairs[right][1] === exercise.pairs[i][1]) ? 'correct' : 'wrong',
          answer: exercise.pairs.map(pair => pair.join(' — ')).join('\n'),
        })
      default:
        setResult(grade(text, exercise.answers, lesson.title === 'Unit trophy'))
    }
  }

  const action = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (result || (ready && (exercise.kind === 'choice' || exercise.kind === 'match'))) {
      action.current?.focus()
    }
  }, [result, ready, exercise.kind])

  return <>
    <fieldset disabled={!!result} className="grid min-w-0 gap-4">
      {exercise.kind === 'choice' && <Choice exercise={exercise} selected={selected} pick={pick} />}
      {exercise.kind === 'translate' && <Translate exercise={exercise} exercises={lesson.exercises}
        keyboard={keyboard} toggle={toggle} value={text} onChange={setText} />}
      {exercise.kind === 'listen' && <Listen sk={exercise.sk} value={text} onChange={setText} />}
      {exercise.kind === 'match' && <Match pairs={exercise.pairs} links={links} update={update} />}
    </fieldset>
    <div role="status">
      {result && <div className={'rounded-2xl border-l-4 p-4 ' + feedback[result.verdict]}>
        <strong>{result.verdict === 'correct' ? 'Correct!' :
          result.verdict === 'typo' ? 'Accepted! Check the spelling' : 'Incorrect. Correct answer'}</strong>
        {result.verdict !== 'correct' && <p className="whitespace-pre-line">{result.answer}</p>}
      </div>}
    </div>
    <button ref={action} data-action className={primary} disabled={!ready} onClick={submit}>
      {result ? 'Continue' : 'Check'}
    </button>
  </>
}

export function LessonPlayer(props: { lesson: Lesson; onFinish(r: LessonResult): void; onExit(): void }) {
  const { lesson, onFinish, onExit } = props
  const [keyboard, setKeyboard] = useState(false)
  const [started] = useState(() => performance.now())
  const [seconds, setSeconds] = useState(0)
  const [queue, setQueue] = useState(lesson.exercises)
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [mistakes, setMistakes] = useState<Exercise[]>([])
  const exercise = queue[index]
  const total = queue.length

  function advance(right: boolean) {
    if (right) setCorrect(correct + 1)
    else {
      if (!mistakes.includes(exercise)) setMistakes([...mistakes, exercise])
    }
    if (!right && index < lesson.exercises.length) setQueue([...queue, exercise])
    else if (index + 1 === total) setSeconds(Math.floor((performance.now() - started) / 1000))
    setIndex(index + 1)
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

  return <section ref={player} className="mx-auto grid w-full max-w-lg gap-5 p-4 wrap-anywhere">
    <div className="flex items-center gap-3">
      <button aria-label="Exit lesson" onClick={onExit} className={button + ' border-slate-200'}>✕</button>
      <div role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={queue.length}
        aria-valuenow={index} className="h-4 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-emerald-500 transition-[width] motion-reduce:transition-none"
          style={{ width: `${(index / (queue.length || 1)) * 100}%` }} />
      </div>
      <span>{index}/{queue.length}</span>
    </div>
    <h1 className="font-bold text-slate-600">{lesson.title}</h1>
    {exercise ? <Step key={index} exercise={exercise} lesson={lesson} keyboard={keyboard}
      toggle={() => setKeyboard(!keyboard)} advance={advance} /> : <>
      <h2 className="text-3xl font-bold">Lesson complete!</h2>
      <dl className="grid grid-cols-3 gap-2 rounded-2xl bg-emerald-50 py-4 text-center text-emerald-950">
        <div><dt>XP earned</dt><dd className="text-xl font-bold">{10 + correct + (total && correct === total ? 5 : 0)}</dd></div>
        <div><dt>Accuracy</dt><dd className="text-xl font-bold">{Math.round(100 * correct / (total || 1))}%</dd></div>
        <div><dt>Time</dt><dd className="text-xl font-bold">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</dd></div>
      </dl>
      <button autoFocus data-action className={primary}
        onClick={() => onFinish({ lessonId: lesson.id, correct, total, mistakes })}>Finish</button>
    </>}
  </section>
}
