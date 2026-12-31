// Drawing kit for the landmark illustrations. Everything is a plain SVG string on a 240×200 canvas.
// House style: flat shapes, light from the left (right side one step darker), no outlines, ground at y≈184.

export const C = {
  white: '#ffffff', whiteD: '#d5e2ec', cream: '#fff1d6', creamD: '#ecd3a2', sand: '#e9cf9f', sandD: '#cfae74',
  stone: '#c3ccd3', stoneD: '#9aa8b4', rock: '#a9b4bd', rockD: '#83919d', rockL: '#c9d2d9',
  tile: '#ec5f45', tileD: '#c23f2a', slate: '#54697d', slateD: '#374b5e', shingle: '#8b6b52', shingleD: '#69503c',
  copper: '#62c3a4', copperD: '#3c9c80', blue: '#54aef4', blueD: '#1c8ee8', navy: '#1f4e8c', navyD: '#163a6b',
  wood: '#b26c3e', woodD: '#8a4b26', woodL: '#d39158', dark: '#23364a', glass: '#bfe4ff',
  gold: '#ffbe0b', goldD: '#d99100', goldL: '#ffdc6b', berry: '#e23d6d', berryD: '#ad2049', plum: '#7c4fe0', ember: '#f2701d',
  grass: '#6cc96f', grassD: '#45ab5a', grassL: '#93dc85', fir: '#2a8a5f', firD: '#1a6547', leaf: '#4fb45f', leafD: '#37934c',
  water: '#5cbcf3', waterD: '#2b95e2', waterL: '#a5dcfb', snow: '#ffffff', skin: '#f6c49c', skinD: '#dd9f74', bronze: '#a8804a', bronzeD: '#7e5c31',
}

/* ---- primitives ---- */
export const p = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`
export const line = (d, stroke, w = 2, more = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`
export const r = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${rx ? ` rx="${rx}"` : ''}/>`
export const c = (x, y, rad, fill) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}"/>`
export const e = (x, y, rx, ry, fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`
export const g = (transform, ...kids) => `<g transform="${transform}">${kids.flat().join('')}</g>`
export const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
/** Lettering. An SVG in <img> cannot use the page's web fonts, so this names fonts phones and desktops already have. */
export const label = (x, y, size, fill, text) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="ui-rounded,'Arial Rounded MT Bold',Roboto,Arial,sans-serif" font-weight="800" font-size="${size}" fill="${fill}">${text}</text>`

/* ---- building blocks ---- */
/** Wall lit from the left. */
export const wall = (x, y, w, h, a = C.cream, b = C.creamD, part = 0.34) =>
  r(x, y, w, h, a) + r(x + w * (1 - part), y, w * part, h, b)
/** Two-tone pointed roof; cx = middle, y = eaves. */
export const cone = (cx, y, w, h, a = C.tile, b = C.tileD) =>
  p(`M${cx} ${y - h}L${cx - w / 2} ${y}H${cx}Z`, a) + p(`M${cx} ${y - h}L${cx + w / 2} ${y}H${cx}Z`, b)
/** Hipped or saddle roof seen from the long side; inset = how far the ridge ends come in. */
export const roof = (x, y, w, h, a = C.tile, b = C.tileD, inset = 10) =>
  p(`M${x} ${y}L${x + inset} ${y - h}H${x + w - inset}L${x + w} ${y}Z`, a) + r(x, y - 3, w, 3, b)
/** Baroque onion with lantern and finial. */
export const onion = (cx, y, w, a = C.copper, b = C.copperD) => {
  const h = w / 2
  return p(`M${cx - h} ${y}C${cx - h * 1.3} ${y - h * 0.9} ${cx - h * 0.5} ${y - h} ${cx - h * 0.3} ${y - h * 1.5}H${cx + h * 0.3}C${cx + h * 0.5} ${y - h} ${cx + h * 1.3} ${y - h * 0.9} ${cx + h} ${y}Z`, a) +
    p(`M${cx} ${y - h * 1.5}h${h * 0.3}C${cx + h * 0.5} ${y - h} ${cx + h * 1.3} ${y - h * 0.9} ${cx + h} ${y}H${cx}Z`, b) +
    r(cx - h * 0.24, y - h * 2, h * 0.48, h * 0.55, C.cream) + cone(cx, y - h * 1.95, h * 0.8, h * 1.1, a, b)
}
export const tower = (cx, top, w, bottom, rh = w, o = {}) =>
  wall(cx - w / 2, top, w, bottom - top, o.a, o.b) + cone(cx, top + 1, w + (o.over ?? 5), rh, o.ra, o.rb)
export const cross = (cx, y, s = 5, fill = C.gold) => r(cx - 0.9, y - s * 2, 1.8, s * 2, fill) + r(cx - s * 0.6, y - s * 1.5, s * 1.2, 1.8, fill)
export const win = (x, y, w = 5, h = 8, fill = C.dark) => p(`M${x} ${y + h}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z`, fill)
export const sq = (x, y, w = 5, h = 7, fill = C.dark) => r(x, y, w, h, fill, 0.8)
export const row = (n, x, y, step, f = win, ...a) => many(n, (i) => f(x + i * step, y, ...a))
export const merlons = (x, y, w, n, fill, h = 4) => many(n, (i) => r(x + (i * w) / (n - 0.5), y - h, w / (n - 0.5) / 2, h + 0.5, fill))
export const flag = (x, y, fill = C.berry) => r(x - 0.7, y - 14, 1.4, 14, C.slateD) + p(`M${x + 0.7} ${y - 14}l10 3-10 4Z`, fill)

/* ---- nature ---- */
export const shadow = (rx = 104) => `<ellipse cx="120" cy="187" rx="${rx}" ry="8" fill="#23364a" opacity=".13"/>`
export const ground = (a = C.grass, b = C.grassD) =>
  shadow(112) + p('M8 184C30 168 70 164 120 164s90 4 112 20c-26 7-198 7-224 0Z', a) + p('M8 184c50-6 174-6 224 0-26 7-198 7-224 0Z', b)
export const paving = () => ground('#efe0c4', '#d8c39c')
export const hill = (top, a = C.grass, b = C.grassD) =>
  shadow(112) + p(`M6 186C30 180 50 ${top + 6} 92 ${top}H150C190 ${top + 6} 212 180 234 186c-30 6-198 6-228 0Z`, a) +
  p(`M150 ${top}C190 ${top + 6} 212 180 234 186c-24 5-70 6-114 6C150 170 160 ${top + 40} 150 ${top}Z`, b)
export const fir = (x, y, s = 1) =>
  g(`translate(${x} ${y}) scale(${s})`, r(-1.5, -5, 3, 5, C.woodD), p('M0-34-8-20h4l-7 11h22L4-20h4Z', C.fir), p('M0-34 8-20H4l7 11H0Z', C.firD))
export const tree = (x, y, s = 1, a = C.leaf, b = C.leafD) =>
  g(`translate(${x} ${y}) scale(${s})`, r(-1.5, -10, 3, 10, C.woodD), c(0, -18, 11, a), p('M0-29a11 11 0 0 1 0 22c6-6 6-16 0-22Z', b))
export const water = (y, more = '') => p(`M8 ${y}q14-5 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0V182c-26 9-198 9-224 0Z`, C.water) + line(`M30 ${y + 12}h22M96 ${y + 16}h30M170 ${y + 11}h26`, C.waterL, 2.5) + more
/** Mountain facet: lit left face, shaded right face. pts: left foot, peak, right foot. */
export const peak = (x1, xp, yp, x2, base = 184, a = C.rockL, b = C.rockD) =>
  p(`M${x1} ${base}L${xp} ${yp}L${xp + (x2 - xp) * 0.15} ${base}Z`, a) + p(`M${xp} ${yp}L${x2} ${base}H${xp + (x2 - xp) * 0.15}L${xp - 4} ${(base + yp) / 2}Z`, b)
export const sheep = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, line('M-6-4V4M6-4V4', C.dark, 3), e(0, -10, 14, 10, C.white), e(0, -5, 12, 5, C.whiteD), e(-14, -13, 5, 6, C.dark), c(-15, -14, 1.2, C.white))
/** Small standing person. */
export const person = (x, y, s, o = {}) => g(`translate(${x} ${y}) scale(${s})`,
  r(-5, -14, 4, 14, o.legs ?? C.white), r(1, -14, 4, 14, o.legs ?? C.white), p('M-7-34h14l2 21H-9Z', o.top ?? C.berry), c(0, -41, 6, C.skin),
  p('M-7-43a7 7 0 0 1 14 0Z', o.hat ?? C.dark), o.extra ?? '')

export const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200">${[body].flat(9).join('')}</svg>\n`
  .replace(/(\d+\.\d{2})\d+/g, '$1')

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const FOLK = ['#1a0b0a', '#5e0000', '#c4161c', '#cd8417', '#f0cf8a', '#fbf2d3', '#fffdf2'].map(rgb)
/** A drawing in the colours of the Journey screen: each colour becomes the folk colour of the same brightness. Without its shadow, because there it stands on the ribbon. */
export const folk = (drawing) => drawing
  .replace(/<ellipse[^>]*fill="#23364a" opacity="\.13"\/>/, '')
  .replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi, (hex) => {
    const [r, g, b] = rgb(hex.length === 4 ? hex.replace(/[0-9a-f]/gi, '$&$&') : hex)
    const at = Math.min(0.999, (0.3 * r + 0.59 * g + 0.11 * b) / 255) * (FOLK.length - 1)
    const i = Math.floor(at)
    return `#${FOLK[i].map((v, k) => Math.round(v + (FOLK[i + 1][k] - v) * (at - i)).toString(16).padStart(2, '0')).join('')}`
  })
