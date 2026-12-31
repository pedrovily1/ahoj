import type { Verdict } from '../types'

export function normalize(text: string) {
  return text.normalize('NFC').toLowerCase().replace(/[.,!?¿¡"'‘’“”„]/g, '').trim().replace(/\s+/g, ' ')
}

export function stripMarks(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '')
}

export function oneEdit(a: string, b: string) {
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  // Skip the differing character on the longer side, or both for a substitution.
  return a.slice(i + Number(a.length >= b.length)) === b.slice(i + Number(b.length >= a.length))
}

export function grade(input: string, answers: string[], trophy = false): { verdict: Verdict; answer: string } {
  const value = normalize(input)
  const options = answers.map(normalize)
  const exact = options.indexOf(value)
  if (exact >= 0) return { verdict: 'correct', answer: answers[exact] }

  const plain = stripMarks(value)
  let near = options.findIndex(option => stripMarks(option) === plain)
  if (near < 0) near = options.findIndex(option => oneEdit(value, option))
  return near >= 0
    ? { verdict: trophy ? 'wrong' : 'typo', answer: answers[near] }
    : { verdict: 'wrong', answer: nearest(input, answers) }
}

/** ok: right. near: only marks or one letter differ. moved: right word, other place. off: not in the other text. */
export type Mark = 'ok' | 'near' | 'moved' | 'off'

/** Lays an answer beside the right one, word by word. The marks follow the words as split at spaces. */
export function compare(given: string, answer: string): { given: Mark[]; answer: Mark[]; note: string } {
  const split = (text: string) => text.split(/\s+/).filter(Boolean).map((word) => /[\p{L}\p{N}]/u.test(word) ? normalize(word) : '')
  const [a, b] = [split(given), split(answer)]
  const near = (x: string, y: string) => stripMarks(x) === stripMarks(y) || oneEdit(x, y)
  const worth = (x: string, y: string) => !x || !y ? 0 : x === y ? 3 : near(x, y) ? 2 : 0
  // best[i][j]: how well a from i and b from j can be lined up without changing the order.
  const best = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) {
    const both = worth(a[i], b[j])
    best[i][j] = Math.max(best[i + 1][j], best[i][j + 1], both && both + best[i + 1][j + 1])
  }
  // A dash or another sign that stands alone is never a mistake.
  const marks = { given: a.map((w): Mark => w ? 'off' : 'ok'), answer: b.map((w): Mark => w ? 'off' : 'ok') }
  let onlyMarks = true
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    const both = worth(a[i], b[j])
    if (both && best[i][j] === both + best[i + 1][j + 1]) {
      marks.given[i] = marks.answer[j] = both === 3 ? 'ok' : 'near'
      onlyMarks = onlyMarks && stripMarks(a[i]) === stripMarks(b[j])
      i++
      j++
    } else if (best[i][j] === best[i + 1][j]) i++
    else j++
  }
  a.forEach((word, i) => {
    const j = marks.given[i] === 'off' ? b.findIndex((other, at) => other === word && marks.answer[at] === 'off') : -1
    if (j >= 0) marks.given[i] = marks.answer[j] = 'moved'
  })

  const count = (list: Mark[], mark: Mark) => list.filter((m) => m === mark).length
  const [extra, missing] = [count(marks.given, 'off'), count(marks.answer, 'off')]
  const moved = count(marks.answer, 'moved')
  const total = b.filter(Boolean).length
  const right = total - missing
  const note = !right ? ''
    : !extra && !missing ? (moved ? 'The right words, in another order.'
      : !marks.answer.includes('near') ? '' : onlyMarks ? 'Only the accents are different.' : 'Only the spelling is different.')
    : !extra && !moved ? (missing === 1 ? 'One word is missing.' : `${missing} words are missing.`)
    : !missing && !moved ? (extra === 1 ? 'One word too many.' : `${extra} words too many.`)
    : extra === 1 && missing === 1 && !moved ? 'One word is different.'
    : right * 2 >= total ? `${right} of ${total} words are right.` : ''
  return { ...marks, note }
}

/** The accepted answer that shares the most with what the learner wrote, so the correction stays small. */
function nearest(input: string, answers: string[]) {
  const value = { ok: 3, near: 2, moved: 1, off: -1 }
  const score = (answer: string) => {
    const marks = compare(input, answer)
    return marks.answer.every((m) => m === 'off') ? -Infinity
      : [...marks.given, ...marks.answer].reduce((sum, m) => sum + value[m], 0) / (marks.given.length + marks.answer.length)
  }
  return answers.reduce((a, b) => (score(b) > score(a) ? b : a), answers[0])
}

export function checkAnswer(input: string, answers: string[]): Verdict {
  return grade(input, answers).verdict
}
