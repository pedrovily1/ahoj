import { expect, it } from 'vitest'
import { sections } from './content'
import { slotIds, unitDone, unitFinishedBy } from './course'

const unit = sections[0].units[0]
const slots = unit.nodes.flatMap(slotIds)

it('gives the postcard for the last missing lesson of a unit, once', () => {
  const last = slots[slots.length - 1]
  expect(unitFinishedBy(sections, slots.slice(0, -1), last)).toBe(unit)
  expect(unitFinishedBy(sections, slots.slice(0, -2), last)).toBeUndefined()
  expect(unitFinishedBy(sections, slots, last)).toBeUndefined()
  expect(unitDone(unit, slots)).toBe(true)
})

it('ends every unit with a lesson, so the postcard always follows one', () => {
  for (const u of sections.flatMap((s) => s.units)) expect(u.nodes.at(-1)?.kind, u.id).toBe('trophy')
})
