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
    : { verdict: 'wrong', answer: answers[0] }
}

export function checkAnswer(input: string, answers: string[]): Verdict {
  return grade(input, answers).verdict
}
