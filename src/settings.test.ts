import { expect, it } from 'vitest'
import { parseSettings } from './settings'

it('starts with developer mode off and sounds on', () => {
  expect(parseSettings(null)).toEqual({ dev: false, sounds: true, micNote: false, voiceNote: false })
})

it('keeps saved switches and ignores anything damaged', () => {
  expect(parseSettings('{"dev":true,"sounds":"no","other":1}')).toEqual({ dev: true, sounds: true, micNote: false, voiceNote: false })
  for (const raw of ['oops', 'null', '[]', '3']) expect(parseSettings(raw).dev).toBe(false)
})
