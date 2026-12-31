// Who lives along the way: what each unit has to meet, where it stands, and what a tap on it says.
import { landmarks } from '../content/landmarks'
import type { Land } from '../types'
import { DEPTH } from './horizon'
import type { Stretch } from './journey'

export type Beast = 'chamois' | 'bear' | 'fox' | 'sheep'

export interface Being {
  key: string
  kind: 'villager' | 'fish' | 'marmot' | 'landmark' | Beast
  sk: string
  en: string
  /** The middle and the size of the place to tap, which stands on the ground. */
  x: number
  width: number
  height: number
  /** Where its word appears, if not right above that place. */
  says?: { x: number; y: number }
  /** In the background with the houses, which pass by more slowly than the path. */
  behind?: boolean
}

const BEASTS: Record<Beast, [sk: string, en: string]> = {
  chamois: ['kamzík', 'chamois'],
  bear: ['medveď', 'bear'],
  fox: ['líška', 'fox'],
  sheep: ['ovca', 'sheep'],
}
/** By land, so that the chamois stays in the mountains. */
const HERE: Record<Land, Beast[]> = {
  peaks: ['chamois', 'bear', 'chamois', 'fox'],
  hills: ['sheep', 'fox', 'bear'],
  vineyards: ['fox', 'sheep'],
}
const GREETINGS = [['Ahoj!', 'Hi!'], ['Dobrý deň!', 'Hello! (Good day!)'], ['Čau!', 'Hi! (to a friend)']]
export const TRAIN = { key: 'train', sk: 'vlak', en: 'train', height: 70 }

/** From left to right: a villager by the first houses, a shy one at the river or mountain, and an animal beside the landmark. */
export function beings({ unit, index, stops, crossing }: Stretch, land: Land): Being[] {
  const last = stops[stops.length - 1].x
  const [hello, hi] = GREETINGS[index % GREETINGS.length]
  const beast = HERE[land][index % HERE[land].length]
  const [sk, en] = BEASTS[beast]
  const { sk: name, en: meaning } = landmarks[unit.id]
  const all: Being[] = [
    // In front of the houses and between two flags, wherever the view stops.
    { key: `${unit.id}-villager`, kind: 'villager', sk: hello, en: hi, x: (stops[0].x + 20) * DEPTH.town + 76, width: 52, height: 78, behind: true },
    { key: `${unit.id}-landmark`, kind: 'landmark', sk: name, en: meaning, x: (last - 110) * DEPTH.town + 132, width: 220, height: 190, behind: true },
    { key: `${unit.id}-beast`, kind: beast, sk, en, x: last + 172, width: 92, height: 68 },
  ]
  if (crossing?.kind === 'river') all.push({ key: `${unit.id}-shy`, kind: 'fish', sk: 'ryba', en: 'fish', x: (crossing.x + crossing.end) / 2, width: crossing.end - crossing.x, height: 60, says: { x: (crossing.x + crossing.end) / 2, y: 116 } })
  if (crossing?.kind === 'mountain') all.push({ key: `${unit.id}-shy`, kind: 'marmot', sk: 'svišť', en: 'marmot', x: (crossing.x + crossing.end) / 2, width: crossing.end - crossing.x, height: 170, says: { x: crossing.x + 36, y: 98 } })
  return all
}
