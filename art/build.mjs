// Writes public/landmarks/<unitId>.svg, and folk/<unitId>.svg for the Journey screen, from the drawings in this folder. Run: npm run art
import { mkdirSync, writeFileSync } from 'node:fs'
import { folk, svg } from './kit.mjs'

mkdirSync('public/landmarks/folk', { recursive: true })
let n = 0
for (const s of [1, 2, 3]) {
  const { default: art } = await import(`./section${s}.mjs`).catch((err) => {
    if (err.code === 'ERR_MODULE_NOT_FOUND') return { default: {} }
    throw err
  })
  for (const [id, body] of Object.entries(art)) {
    const out = svg(body)
    if (/undefined|NaN/.test(out)) throw new Error(`${id}: undefined or NaN in the drawing`)
    writeFileSync(`public/landmarks/${id}.svg`, out)
    writeFileSync(`public/landmarks/folk/${id}.svg`, folk(out))
    n++
  }
}
console.log(`${n} landmarks written`)
