// Embroidery colours for drawings made in natural ones. Used by the app and by art/, so nothing is imported here.

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

/** From dark to light. */
export const DAY = ['#1a0b0a', '#5e0000', '#c4161c', '#cd8417', '#f0cf8a', '#fbf2d3', '#fffdf2']
export const NIGHT = ['#1a0b0a', '#33101f', '#64264a', '#94506d', '#d79a72', '#ffd45e', '#fff3c9']

/** The colour of the same brightness in `scale`. */
export function recolor(hex: string, scale = DAY): string {
  const [r, g, b] = rgb(hex.length === 4 ? hex.replace(/[0-9a-f]/gi, '$&$&') : hex)
  const at = Math.min(0.999, (0.3 * r + 0.59 * g + 0.11 * b) / 255) * (scale.length - 1)
  const i = Math.floor(at)
  const [from, to] = [rgb(scale[i]), rgb(scale[i + 1])]
  return `#${from.map((v, k) => Math.round(v + (to[k] - v) * (at - i)).toString(16).padStart(2, '0')).join('')}`
}
