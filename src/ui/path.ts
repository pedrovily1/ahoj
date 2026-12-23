import type { Lesson, Unit } from '../types'

export type LessonState = 'completed' | 'current' | 'locked'

export type WindingOffset = 'center' | 'right' | 'left'

export interface PathNode {
  lesson: Lesson
  globalNumber: number
  state: LessonState
  offset: WindingOffset
}

export interface UnitPath {
  unit: Unit
  nodes: PathNode[]
}

const WINDING_PATTERN: readonly WindingOffset[] = ['center', 'right', 'center', 'left']

export function getWindingOffset(index: number): WindingOffset {
  return WINDING_PATTERN[index % WINDING_PATTERN.length]
}

export function computeUnitPath(units: Unit[], completed: readonly string[]): UnitPath[] {
  const completedSet = new Set(completed)
  let globalIndex = 0
  let previousCompleted = true

  return units.map((unit) => {
    const nodes: PathNode[] = unit.lessons.map((lesson, lessonIndex) => {
      const isCompleted = completedSet.has(lesson.id)
      const isUnlocked = globalIndex === 0 || previousCompleted
      const state: LessonState = isCompleted ? 'completed' : isUnlocked ? 'current' : 'locked'

      const node: PathNode = {
        lesson,
        globalNumber: globalIndex + 1,
        state,
        offset: getWindingOffset(lessonIndex),
      }

      previousCompleted = isCompleted
      globalIndex += 1
      return node
    })

    return { unit, nodes }
  })
}

export function formatLessonAriaLabel(
  globalNumber: number,
  title: string,
  state: LessonState,
): string {
  return `Lesson ${globalNumber}: ${title}, ${state}`
}
