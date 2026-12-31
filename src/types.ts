// Shared contract. Owned by Claude (lead). Other agents: do not edit; request changes in docs/requests/.
// Course shape: Section (a region of Slovakia) > Unit > PathNode > lesson slots. The outline is src/content/syllabus.ts.

export type Exercise =
  /** Pick the right option. `answer` is the index into `choices`. */
  | { kind: 'choice'; prompt: string; choices: string[]; answer: number }
  /** Type (or build from word tiles) a translation. `answers` lists every accepted answer; the first is canonical. */
  | { kind: 'translate'; prompt: string; from: 'sk' | 'en'; answers: string[] }
  /** Match Slovak words to English. */
  | { kind: 'match'; pairs: [sk: string, en: string][] }
  /** Hear Slovak (browser TTS, sk-SK) and type what you heard. */
  | { kind: 'listen'; sk: string; answers: string[] }
  /** Say a Slovak sentence aloud. The engine makes these from other exercises; never write them in unit files. */
  | { kind: 'speak'; sk: string; en: string }

/** A playable session: what LessonPlayer runs. Built from a node by the engine's buildLesson. */
export interface Lesson {
  id: string // the lesson slot id, e.g. "s1u1-a-2"
  title: string
  exercises: Exercise[]
  spare: Exercise[] // silent exercises that stand in when the learner can't listen or speak right now
  vocab: Vocab
}

/** Words known up to this lesson, for hints, word tiles and telling Slovak from English. Keys are normalized. */
export interface Vocab {
  meanings: Map<string, string> // Slovak word or phrase -> English
  sk: Set<string>
  en: Set<string>
}

/** A stop on the path. level and review hold `lessons` slots played one after another. */
export type PathNode =
  /** Teaches new material: its lessons share out the exercises in `pool`. */
  | { kind: 'level'; id: string; title: string; lessons: number; pool: Exercise[] }
  /** Words that are due, then this unit's words, least known first. */
  | { kind: 'review'; id: string; lessons: number }
  /** Chest: no exercises; opening it awards gems. One slot. */
  | { kind: 'chest'; id: string }
  /** Unit trophy: one harder lesson over the whole unit. One slot. */
  | { kind: 'trophy'; id: string }

export interface GuideTip {
  sk: string
  en: string
}

/** A grammar tip in the guidebook: a short explanation, an optional table, optional examples. */
export interface GuideSection {
  title: string // e.g. "Verbs: byť (to be)"
  text: string // 1–3 short sentences, plain English
  table?: { head: string[]; rows: string[][] } // e.g. head ['person', 'byť'], rows [['ja', 'som'], …]
  examples?: GuideTip[]
}

export interface Unit {
  id: string // "s1u1"
  title: string // the skill, e.g. "Use basic sentences"
  description: string // what the learner can do afterwards, plain English
  guidebook: GuideTip[] // key phrases with translations, shown from the unit banner
  tips: GuideSection[] // grammar tips, shown in the guidebook under the key phrases
  story: GuideTip[] // told on the unit's postcard, line by line; empty = none yet
  nodes: PathNode[]
  ready: boolean // false = content not written yet: shown on the path, locked
}

/** The landscape under a section's units. */
export type Land = 'vineyards' | 'peaks' | 'hills'

/** One region of the journey through Slovakia. */
export interface Section {
  id: string // "r1"
  title: string
  description: string
  land: Land
  art: string // the unit whose landmark stands for the region
  units: Unit[]
}

/** A word the course teaches. `key` is its normalized Slovak and names it in the learner's progress. */
export interface Word {
  key: string
  sk: string
  en: string
}

/** When a word comes back: `step` counts how often in a row it was remembered in time (0 to 5). */
export interface WordPlan {
  step: number
  due: string // YYYY-MM-DD local
}

export interface LessonResult {
  lessonId: string // slot id
  correct: number
  total: number
  words: Record<string, boolean> // key of each word practised -> right on the first try
}

export type Verdict = 'correct' | 'typo' | 'wrong'

// Mechanics below follow docs/course/app-mechanics.md.

export type StreakStatus = 'none' | 'extended' | 'at-risk' | 'repairable'

export interface CalendarDay {
  day: string // YYYY-MM-DD local
  status: 'done' | 'frozen' | 'none'
}

export interface Quest {
  id: string
  label: string // e.g. "Earn 20 XP"
  progress: number
  goal: number
  reward: number // gems
  claimed: boolean
}

export interface TimedChest {
  kind: 'early-bird' | 'night-owl'
  until: string // local ISO datetime when it expires
}

export interface Achievement {
  id: string
  title: string
  description: string // what the next level asks for, e.g. "Reach a 7 day streak"
  level: number // levels reached so far (0 = none)
  progress: number // towards the next level
  goal: number // needed for the next level
}

export type ShopItem = 'freeze' | 'boost'

export interface BackupSummary {
  xp: number
  lessonsDone: number
  streak: number
}

type ProgressAction = 'record' | 'addWords' | 'postpone' | 'openChest' | 'setDailyGoal' | 'setStreakGoal' | 'claimQuest' | 'claimTimedChest'
  | 'buy' | 'backup' | 'checkBackup' | 'restore' | 'outlook' | 'original' | 'deleteOriginal'

export interface Progress {
  xp: number
  streak: number // length shown to the learner (0 when lost)
  streakStatus: StreakStatus
  calendar: CalendarDay[] // last 35 days, oldest first
  perfect: boolean // perfect streak: current run >= 7 days with no freeze used
  earnBack: { lessonsLeft: number; until: string } | null // while a lost streak can still be earned back
  streakGoal: number | null // 7 | 14 | 30; null until onboarding is done
  freezes: number // held, max 2
  gems: number
  dailyGoal: number // 10 | 20 | 30 | 50
  todayXp: number
  quests: Quest[] // today's 3 quests
  timedChest: TimedChest | null // claimable now
  boostUntil: string | null // local ISO datetime while double XP is active
  completed: string[] // slot ids
  words: Record<string, WordPlan> // every word learned, by key
  due: string[] // keys of the words to review today, longest overdue first
  wordsAdded: boolean // false while the words of lessons finished before 0.6.0 are missing
  history: { day: string; xp: number }[] // last 35 days, oldest first, for the weekly chart
  lessonsDone: number
  perfectLessons: number
  achievements: Achievement[]

  record(result: LessonResult): void
  addWords(keys: string[]): void // words of lessons finished before 0.6.0, due over the next two weeks
  postpone(keys: string[]): void // words the course no longer has
  openChest(slotId: string): void // path chest: completes the slot, awards gems
  setDailyGoal(xp: number): void
  setStreakGoal(days: number): void // also marks onboarding done
  claimQuest(id: string): void
  claimTimedChest(): void
  buy(item: ShopItem): boolean // false when not enough gems or not allowed
  backup(): string // everything saved, as the text of a backup file
  checkBackup(text: string): BackupSummary | null // what a backup file holds; null when it is not one
  restore(text: string): void // replaces all progress with the backup; does nothing when it is not one
  outlook(at: Date): Omit<Progress, ProgressAction> // how things stand at a later time if no more lessons are done
  original: string | null // the text of a damaged save, set aside until the learner deletes it
  deleteOriginal(): void
}
