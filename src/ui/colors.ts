import type { CSSProperties } from 'react'

export type Color = 'wine' | 'leaf' | 'sky' | 'berry' | 'plum' | 'ember' | 'gold'

/** A full (--c) and a dark (--d) colour, read by `key`, `stitched` and the scenery. */
export const face = (c: string, d: string) => ({ '--c': c, '--d': d }) as CSSProperties

export const paint = (name: Color) => face(`var(--color-${name})`, `var(--color-${name}-deep)`)

/** A light button on a coloured ground. */
export const pale = (name: Color) => {
  const dark = `var(--color-${name}-deep)`
  return { ...face('var(--color-white)', dark), '--stitch': dark, color: dark } as CSSProperties
}

/** Dark thread and lettering on gold. */
export const onGold = { '--stitch': 'var(--color-wine)', color: 'var(--color-ink)' } as CSSProperties

/** The sand hills of the journey, for the scenery on other screens. */
export const hills = face('#dfa443', '#cd8417')

const UNIT_COLORS: Color[] = ['wine', 'sky', 'leaf', 'ember', 'plum']

export const unitPaint = (index: number, ready: boolean) =>
  ready ? paint(UNIT_COLORS[index % UNIT_COLORS.length]) : face('#7d7048', 'var(--color-soft)')

export const bigKey = 'stitched'
