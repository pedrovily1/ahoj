import { expect, it } from 'vitest'
import { sections } from '../content'
import { slotIds } from '../course'
import { CLOUDS, fog } from './fog'

it('has one cloud for every unit of every region', () => {
  expect(CLOUDS.map((c) => c.length)).toEqual(sections.map((s) => s.units.length))
})

it('lifts one cloud with every finished unit, and shows only the new ones lifting', () => {
  const lessons = (n: number) => sections[0].units.slice(0, n).flatMap((u) => u.nodes.flatMap(slotIds))
  expect(fog(sections, [], Infinity).lying).toHaveLength(88)
  const two = lessons(2)
  expect(fog(sections, two, lessons(1).length)).toEqual({ lying: CLOUDS.flatMap((c, i) => c.slice(i ? 0 : 2)), lifting: [CLOUDS[0][1]] })
  expect(fog(sections, two, Infinity).lifting).toEqual([])
  expect(fog(sections, two.slice(0, -1), 0).lying).toHaveLength(87)
  expect(fog(sections, sections.flatMap((s) => s.units.flatMap((u) => u.nodes.flatMap(slotIds))), Infinity).lying).toEqual([])
})
