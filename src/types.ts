// Shared contract. Owned by Claude (lead). Other agents: do not edit; request changes in docs/requests/.
// Course shape follows docs/course/syllabus.md: Section > Unit > PathNode > lesson slots.

export type Exercise =
  /** Pick the right option. `answer` is the index into `choices`. */
  | { kind: 'choice'; prompt: string; choices: string[]; answer: number }
  /** Type (or build from word tiles) a translation. `answers` lists every accepted answer; the first is canonical. */
  | { kind: 'translate'; prompt: string; from: 'sk' | 'en'; answers: string[] }
  /** Match Slovak words to English. */
  | { kind: 'match'; pairs: [sk: string, en: string][] }
  /** Hear Slovak (browser TTS, sk-SK) and type what you heard. */
  | { kind: 'listen'; sk: string; answers: string[] }

/** A playable session: what LessonPlayer runs. Built from a node by the engine's buildLesson. */
export interface Lesson {
  id: string // the lesson slot id, e.g. "s1u1-n1-2"
  title: string
  exercises: Exercise[]
}

/** A stop on the path. level/practice/review hold `lessons` slots played one after another. */
export type PathNode =
  /** Teaches new material: each lesson samples ~12 exercises from `pool`. */
  | { kind: 'level'; id: string; title: string; lessons: number; pool: Exercise[] }
  /** Personalized practice: the learner's recent mistakes, topped up from levels already done. */
  | { kind: 'practice'; id: string; lessons: number }
  /** Unit practice: a mix of every level in this unit. */
  | { kind: 'review'; id: string; lessons: number }
  /** Chest: no exercises; opening it awards bonus XP. One slot. */
  | { kind: 'chest'; id: string }
  /** Unit trophy: one harder lesson over the whole unit. One slot. */
  | { kind: 'trophy'; id: string }

export interface GuideTip {
  sk: string
  en: string
}

export interface Unit {
  id: string // "s1u1"
  title: string // the skill, e.g. "Use basic sentences"
  description: string // what the learner can do afterwards, plain English
  guidebook: GuideTip[] // key phrases with translations, shown from the unit banner
  nodes: PathNode[]
  ready: boolean // false = content not written yet: shown on the path, locked
}

export interface Section {
  id: string // "s1"
  title: string
  description: string
  units: Unit[]
}

export interface LessonResult {
  lessonId: string // slot id
  correct: number
  total: number
  mistakes: Exercise[] // exercises answered wrong at least once
}

export type Verdict = 'correct' | 'typo' | 'wrong'

export interface Progress {
  xp: number
  streak: number
  completed: string[] // slot ids
  mistakes: Exercise[] // most recent first, capped
  record(result: LessonResult): void
  openChest(slotId: string): void // marks the chest slot completed and awards bonus XP
}
