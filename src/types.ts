// Shared contract. Owned by Claude (lead). Other agents: do not edit; request changes in docs/requests/.

export type Exercise =
  /** Pick the right option. `answer` is the index into `choices`. */
  | { kind: 'choice'; prompt: string; choices: string[]; answer: number }
  /** Type a translation. `answers` lists every accepted answer; the first is canonical. */
  | { kind: 'translate'; prompt: string; from: 'sk' | 'en'; answers: string[] }
  /** Match Slovak words to English. */
  | { kind: 'match'; pairs: [sk: string, en: string][] }
  /** Hear Slovak (browser TTS, sk-SK) and type what you heard. */
  | { kind: 'listen'; sk: string; answers: string[] }

export interface Lesson {
  id: string // globally unique, e.g. "u1-l2"
  title: string
  exercises: Exercise[]
}

export interface Unit {
  id: string // e.g. "u1"
  title: string
  description: string
  lessons: Lesson[]
}

export interface LessonResult {
  lessonId: string
  correct: number
  total: number
}

export type Verdict = 'correct' | 'typo' | 'wrong'

export interface Progress {
  xp: number
  streak: number
  completed: string[] // lesson ids
  record(result: LessonResult): void
}
