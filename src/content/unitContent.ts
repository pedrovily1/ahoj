// What a content writer provides for one unit. Owned by the lead.
import type { Exercise, GuideSection, GuideTip } from '../types'

export interface UnitContent {
  /** What the learner can do after this unit, plain English, one sentence. */
  description: string
  /** 5–10 key Slovak phrases from the unit with English, shown in the unit guidebook. */
  guidebook: GuideTip[]
  /** 1–3 grammar tips for the guidebook (optional while content is being written). */
  tips?: GuideSection[]
  /** One exercise pool per 'level' node of the unit, in path order (see docs/course/syllabus.md). */
  levels: Exercise[][]
}
