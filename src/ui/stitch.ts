// Cross-stitch patterns: letters stand for stitches, drawn as one path each.

/** `.` is bare cloth. Mirrored patterns give the left half and the middle column. */
const mirrored = (rows: string[]) => rows.map((r) => r + [...r.slice(0, -1)].reverse().join(''))
const round = (inside: (x: number, y: number) => boolean) => {
  const steps = Array.from({ length: 13 }, (_, i) => Math.abs(i - 6))
  return steps.map((y) => steps.map((x) => (inside(x, y) ? '#' : '.')).join(''))
}

const patterns = {
  heart: mirrored(['..##..', '.####.', '######', '######', '######', '.#####', '..####', '...###', '....##', '.....#']),
  tulip: mirrored(['.#...#', '.##.##', '.#####', '.#####', '.#####', '..####', '...###', '.#...#', '.##..#', '..##.#', '...###', '.....#']),
  fir: mirrored(['.....#', '....##', '...###', '....##', '...###', '..####', '...###', '..####', '.#####', '.....#', '.....#']),
  cup: mirrored(['.######', '#.#####', '#.#####', '#.#####', '.######', '...####', '....###', '.....##', '......#', '......#', '....###', '...####']),
  star: round((x, y) => {
    const [long, short] = [Math.max(x, y), Math.min(x, y)]
    return long === 0 || (short > 0 && short < long && short <= 7 - long) || (short === long && long === 5)
  }),
  diamond: round((x, y) => x + y === 6 || x + y === 4 || x + y <= 1),
  bird: ['...##.......', '..####......', '.####....##', '#.####...###', '...########.', '...#######..', '....#####...', '.....#.#....', '....##.##...'],
}
export type Pattern = keyof typeof patterns

const drawn = new Map<string, string>()
/** A pattern as a path around 0,0; each stitch fills a square of `size`. Stroke it with `size` × 0.36. */
export function stitches(name: Pattern, size: number, x = 0, y = 0): string {
  const key = `${name} ${size} ${x} ${y}`
  let path = drawn.get(key)
  if (!path) {
    const rows = patterns[name]
    const n = (v: number) => String(Math.round(v * 100) / 100)
    const arm = 0.68 * size
    path = rows.flatMap((row, j) => [...row].flatMap((cell, i) => (cell === '.' ? [] : [
      `M${n(x + (i - row.length / 2) * size + 0.16 * size)} ${n(y + (j - rows.length / 2) * size + 0.16 * size)}l${n(arm)} ${n(arm)}m0 ${n(-arm)}l${n(-arm)} ${n(arm)}`,
    ]))).join('')
    drawn.set(key, path)
  }
  return path
}

/** A stitched zigzag from x0 to about x1. */
export const zigzag = (x0: number, x1: number, y: number, step: number) =>
  `M${x0} ${y}${Array.from({ length: Math.round((x1 - x0) / step) }, (_, i) => `l${step} ${i % 2 ? step : -step}`).join('')}`
