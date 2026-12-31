import { expect, it } from 'vitest'
import type { UnitContent } from '../content/unitContent'
import { fill, GAP, gapOf } from './gap'

it('takes a fill-in question apart', () => {
  expect(gapOf('Fill in: "To je ___ dom." (a big house)')).toEqual({ task: 'Fill the gap', line: 'To je ___ dom.', hint: 'a big house' })
  expect(gapOf('Fill in: ___ je to? — Je to kniha.')).toEqual({ task: 'Fill the gap', line: '___ je to? — Je to kniha.' })
  expect(gapOf('Včera ___ učili. (we studied)')).toEqual({ task: 'Fill the gap', line: 'Včera ___ učili.', hint: 'we studied' })
  expect(gapOf('Complete the proverb: "Tichá voda ___ myje."')).toEqual({ task: 'Complete the proverb', line: 'Tichá voda ___ myje.' })
  expect(gapOf('Which preposition? "___ ulici" (in the street)')).toEqual({ task: 'Which preposition?', line: '___ ulici', hint: 'in the street' })
  expect(gapOf('"Aký je ten kufor?" "Je ___." (It is heavy.)')?.line).toBe('"Aký je ten kufor?" "Je ___."')
})

it('leaves other questions alone', () => {
  expect(gapOf('Which word means "brother"?')).toBeNull()
  expect(gapOf('What goes between the two parts in "Poznám muža ___ ktorý spieva"?')).toBeNull()
  expect(gapOf('"___ a ___"')).toBeNull()
})

it('loses nothing of any question in the course', async () => {
  const files = import.meta.glob<{ default: UnitContent }>('../content/units/*.ts')
  let gaps = 0
  const english: string[] = []
  for (const load of Object.values(files)) {
    for (const e of (await load()).default.levels.flat()) {
      const gap = e.kind === 'choice' && gapOf(e.prompt)
      if (!gap) continue
      gaps++
      const letters = (text: string) => text.replace(/^(Complete|Fill in):/, '').replace(/[\s"():]/g, '')
      const shown = (gap.task === 'Fill the gap' ? '' : gap.task) + gap.line + (gap.hint ?? '')
      expect(letters(shown)).toBe(letters(e.prompt))
      if (/\b(the|is|are|what|which|word)\b/i.test(gap.line)) english.push(gap.line)
      expect(fill(gap.line, e.choices[e.answer])).not.toContain(GAP)
    }
  }
  expect(english).toEqual(["Peter Horváth's sister is Jana ___."])
  expect(gaps).toBeGreaterThan(700)
})
