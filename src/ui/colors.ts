import type { CSSProperties } from 'react'

export type Color = 'leaf' | 'sky' | 'berry' | 'plum' | 'ember' | 'gold'

/** Face (--c) and lip (--d) colours, read by the `key` utility and the scenery. */
export const face = (c: string, d: string) => ({ '--c': c, '--d': d }) as CSSProperties

export const paint = (name: Color) => face(`var(--color-${name})`, `var(--color-${name}-deep)`)

const UNIT_COLORS: Color[] = ['leaf', 'berry', 'sky', 'ember', 'plum']

export const unitPaint = (index: number, ready: boolean) =>
  ready ? paint(UNIT_COLORS[index % UNIT_COLORS.length]) : face('#7d90a1', '#5c6e7e')

export const bigKey = 'key w-full rounded-2xl px-5 py-3.5 font-display text-[19px] font-bold leading-6 text-white'
