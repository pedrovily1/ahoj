// Owned by Codex. Stub: replace with the real lesson engine.
import type { Lesson, LessonResult, Verdict } from '../types'

export function checkAnswer(input: string, answers: string[]): Verdict {
  return answers.some((a) => a.trim().toLowerCase() === input.trim().toLowerCase()) ? 'correct' : 'wrong'
}

export function speak(sk: string): void {
  const u = new SpeechSynthesisUtterance(sk)
  u.lang = 'sk-SK'
  speechSynthesis.speak(u)
}

export function LessonPlayer(props: { lesson: Lesson; onFinish(r: LessonResult): void; onExit(): void }) {
  const { lesson, onFinish, onExit } = props
  return (
    <div>
      <p>{lesson.title} (engine stub)</p>
      <button onClick={() => onFinish({ lessonId: lesson.id, correct: lesson.exercises.length, total: lesson.exercises.length })}>Finish</button>
      <button onClick={onExit}>Exit</button>
    </div>
  )
}
