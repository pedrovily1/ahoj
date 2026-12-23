import { describe, expect, it } from 'vitest'
import { units } from './index'

const lessons = units.flatMap((u) => u.lessons)
const exercises = lessons.flatMap((l) => l.exercises.map((e) => ({ id: l.id, e })))

describe('curriculum', () => {
  it('numbers units u<N>, ascending (gaps allowed while agents work on separate branches)', () => {
    const nums = units.map((u) => Number(u.id.match(/^u(\d+)$/)?.[1]))
    nums.forEach((n, i) => expect(Number.isInteger(n) && (i === 0 || n > nums[i - 1]), units[i].id).toBe(true))
  })

  it('has unique unit and lesson ids in u<unit>-l<n> form', () => {
    const ids = [...units.map((u) => u.id), ...lessons.map((l) => l.id)]
    expect(new Set(ids).size).toBe(ids.length)
    units.forEach((u) => u.lessons.forEach((l, i) => expect(l.id).toBe(`${u.id}-l${i + 1}`)))
  })

  it('has 8–10 exercises per lesson, mixing all four kinds', () => {
    for (const l of lessons) {
      expect(l.exercises.length, l.id).toBeGreaterThanOrEqual(8)
      expect(l.exercises.length, l.id).toBeLessThanOrEqual(10)
      expect(new Set(l.exercises.map((e) => e.kind)).size, l.id).toBe(4)
    }
  })

  it('has valid exercises', () => {
    for (const { id, e } of exercises) {
      if (e.kind === 'choice') {
        expect(Number.isInteger(e.answer) && e.answer >= 0 && e.answer < e.choices.length, id).toBe(true)
      } else if (e.kind === 'match') {
        expect(e.pairs.length, id).toBeGreaterThanOrEqual(3)
      } else {
        expect(e.answers.length, id).toBeGreaterThan(0)
        expect(e.answers.every((a) => a.trim() !== ''), id).toBe(true)
      }
    }
  })
})
