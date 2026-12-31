import { unitDone } from '../course'
import type { Section } from '../types'

export type Cloud = readonly [x: number, y: number, radius: number]

/** The clouds over Slovakia, on the map of slovakia.ts: one for every unit of every region. The cloud nearest to a region's sign lifts first. */
export const CLOUDS: readonly (readonly Cloud[])[] = [
  [[21, 157, 11], [29, 144, 10], [15, 136, 12], [39, 161, 11], [10, 121, 11], [50, 174, 11], [63, 186, 9]],
  [[81, 104, 14], [61, 105, 14], [66, 84, 14], [82, 126, 14], [97, 91, 14], [103, 117, 15], [83, 72, 15], [40, 86, 13], [101, 144, 15]],
  [[146, 89, 11], [147, 69, 12], [129, 76, 12], [132, 96, 12], [161, 83, 11], [113, 83, 12], [118, 105, 11]],
  [[127, 38, 12], [123, 57, 13], [142, 49, 13], [107, 36, 13], [123, 20, 13], [145, 26, 13], [105, 63, 13], [92, 50, 13]],
  [[175, 47, 11], [189, 56, 12], [171, 69, 12], [159, 54, 12], [164, 32, 12], [187, 32, 13], [186, 79, 12], [172, 15, 13]],
  [[221, 53, 11], [205, 60, 11], [218, 74, 11], [233, 68, 11], [204, 42, 10], [227, 36, 11], [239, 49, 11], [202, 78, 10], [244, 30, 11]],
  [[154, 107, 15], [158, 127, 15], [179, 102, 17], [129, 123, 17], [184, 132, 16], [167, 149, 15], [143, 149, 15], [121, 148, 15], [122, 175, 16]],
  [[328, 92, 16], [346, 115, 15], [357, 90, 15], [327, 121, 14], [343, 72, 14], [308, 106, 14], [365, 62, 17]],
  [[300, 58, 18], [303, 83, 18], [334, 53, 18], [292, 33, 17], [321, 34, 17]],
  [[273, 58, 14], [278, 80, 14], [251, 78, 14], [253, 58, 13], [264, 95, 13], [263, 37, 14], [282, 106, 14]],
  [[227, 93, 16], [227, 124, 17], [248, 105, 15], [204, 104, 18], [206, 138, 17]],
  [[39, 121, 18], [61, 132, 15], [54, 152, 16], [23, 99, 18], [82, 154, 16], [75, 177, 16], [99, 177, 16]],
]

/** The lumps of a cloud, as points for a thick round line: one in the middle and six around it, no two clouds alike. */
export function lumps([x, y, radius]: Cloud): string {
  const turn = x * 7 + y * 13
  return Array.from({ length: 7 }, (_, i) => {
    const far = i && radius * (0.52 + 0.09 * ((turn + i * 5) % 3))
    const angle = turn + (i * Math.PI) / 3
    return `M${(x + far * Math.cos(angle) * 1.12).toFixed(1)} ${(y + far * Math.sin(angle) * 0.85).toFixed(1)}h0`
  }).join('')
}

const SEEN = 'ahoj.map.v1'

/** How many lessons were done when the map was last open. Only for the show: on the first look, every cloud of a finished unit lifts. */
export function lessonsSeen(): number {
  try {
    return Number(globalThis.localStorage?.getItem(SEEN) ?? 0)
  } catch {
    return Infinity
  }
}

export function rememberLessonsSeen(count: number) {
  try {
    globalThis.localStorage?.setItem(SEEN, String(count))
  } catch { /* The clouds are gone either way. */ }
}

/** Every finished unit lifts one cloud of its region: those that still lie there, and those that lift now, since `seen` lessons. */
export function fog(sections: Section[], completed: string[], seen: number): { lying: Cloud[]; lifting: Cloud[] } {
  const before = completed.slice(0, seen)
  const count = (s: Section, done: string[]) => s.units.filter((u) => unitDone(u, done)).length
  return {
    lying: sections.flatMap((s, i) => CLOUDS[i].slice(count(s, completed))),
    lifting: sections.flatMap((s, i) => CLOUDS[i].slice(count(s, before), count(s, completed))),
  }
}
