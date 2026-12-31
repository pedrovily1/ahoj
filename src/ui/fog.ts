import { unitDone } from '../course'
import type { Section } from '../types'

export type Cloud = readonly [x: number, y: number, radius: number]

/** The clouds over Slovakia, on the map of slovakia.ts: one for every unit of every region. The cloud nearest to a region's sign lifts first. */
export const CLOUDS: readonly (readonly Cloud[])[] = [
  [[21, 157, 11], [29, 144, 10], [15, 136, 12], [39, 161, 11], [10, 121, 11], [50, 174, 11], [63, 186, 9]],
  [[81, 104, 14], [61, 105, 14], [66, 84, 14], [82, 126, 14], [97, 91, 14], [103, 117, 15], [83, 72, 15], [40, 86, 13], [101, 144, 15]],
  [[147, 89, 11], [130, 76, 12], [147, 69, 12], [132, 97, 11], [162, 82, 11], [114, 83, 12], [118, 104, 11]],
  [[127, 38, 12], [125, 57, 13], [143, 47, 13], [107, 37, 13], [122, 21, 12], [143, 25, 13], [105, 63, 13], [92, 50, 13]],
  [[177, 47, 12], [170, 67, 12], [159, 52, 12], [191, 56, 12], [164, 32, 12], [185, 75, 12], [189, 31, 13], [172, 15, 13]],
  [[218, 54, 9], [232, 54, 9], [222, 39, 9], [236, 41, 8], [219, 68, 8], [231, 68, 8], [205, 46, 9], [206, 64, 9], [237, 29, 9]],
  [[151, 116, 17], [172, 99, 15], [177, 121, 15], [127, 125, 16], [165, 146, 16], [143, 148, 16], [187, 140, 13], [121, 151, 15], [122, 176, 15]],
  [[299, 75, 19], [331, 71, 19], [317, 100, 18], [288, 103, 18], [351, 93, 18], [336, 120, 19], [363, 66, 18]],
  [[317, 30, 15], [319, 49, 13], [296, 50, 14], [290, 30, 15], [344, 45, 15]],
  [[252, 56, 14], [248, 76, 13], [276, 61, 13], [270, 43, 12], [270, 78, 13], [254, 34, 13], [266, 96, 13]],
  [[227, 89, 18], [206, 113, 18], [199, 88, 17], [242, 110, 19], [215, 137, 19]],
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
