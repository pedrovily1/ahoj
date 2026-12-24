// What a content writer provides for one unit. Owned by the lead.
import type { Exercise, GuideSection, GuideTip } from '../types'

export interface UnitContent {
  /** What the learner can do after this unit, plain English, one sentence. */
  description: string
  /** 5–10 key Slovak phrases from the unit with English, shown in the unit guidebook. */
  guidebook: GuideTip[]
  /** 1–3 grammar tips for the guidebook (optional while content is being written). */
  tips?: GuideSection[]
  /** The stork's story on the unit's postcard: 5–7 short lines. */
  story?: GuideTip[]
  /** The exercises of the unit's two levels, in path order. ./syllabus.ts names them and sets how many lessons share them out. */
  levels: Exercise[][]
}
