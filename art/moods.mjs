// Writes the stork's moods and the widget's landmarks (src/reminders/moods.ts, scenes.ts) as Android drawings: npm run art
import { writeFileSync } from 'node:fs'
import { backdrop, drawMood, moods, sun, suns, WINE } from '../src/reminders/moods.ts'
import { ribbon, sceneMoods, sceneOf } from '../src/reminders/scenes.ts'

const out = new URL('../android/src/main/res/drawable/', import.meta.url)
const note = '<!-- Made by art/moods.mjs from src/reminders/moods.ts. -->'

const tooLong = (d) => { throw new Error(`Android can't read a path this long: ${d.slice(0, 40)}…`) }
const path = ({ d, fill, stroke, width, alpha }) => d.length > 32000 ? tooLong(d) : `<path android:pathData="${d.replace(/\d+\.\d{3,}/g, (v) => +(+v).toFixed(2))}"`
  + (fill ? ` android:fillColor="${fill}"` : '') + (alpha ? ` android:fillAlpha="${alpha}"` : '')
  + (stroke ? ` android:strokeColor="${stroke}" android:strokeWidth="${width}" android:strokeLineCap="round" android:strokeLineJoin="round"` : '') + ' />'
const shape = (s) => (s.children
  ? `<group android:translateX="${s.x}" android:translateY="${s.y}" android:rotation="${s.turn}"${s.flip ? ' android:scaleX="-1"' : ''}>\n${s.children.map((c) => `  ${path(c)}`).join('\n')}\n</group>`
  : path(s))

/** The square part of the drawing around (x, y), `size` across. */
function vector(name, mood, x, y, size, dp) {
  writeFileSync(new URL(`${name}.xml`, out), `<?xml version="1.0" encoding="utf-8"?>
${note}
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="${dp}dp" android:height="${dp}dp" android:viewportWidth="${size}" android:viewportHeight="${size}">
<group android:translateX="${size / 2 - x}" android:translateY="${size / 2 - y}">
${drawMood(mood).map(shape).join('\n')}
</group>
</vector>
`)
}

for (const mood of moods) vector(`mood_${mood.replace('-', '_')}`, mood, 104, 107, 252, 160)

/** Plain paths, `w` × `h`. */
const picture = (name, about, w, h, paths) => writeFileSync(new URL(`${name}.xml`, out), `<?xml version="1.0" encoding="utf-8"?>
<!-- ${about}. Made by art/moods.mjs from src/reminders/. -->
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="${w}dp" android:height="${h}dp" android:viewportWidth="${w}" android:viewportHeight="${h}">
${paths.map(path).join('\n')}
</vector>
`)
const sky = (w, h, fill) => ({ d: `M0 0h${w}v${h}H0Z`, fill })

for (const mood of sceneMoods) picture(`scene_${mood}`, sceneOf(mood).name, 300, 200, [sky(300, 200, backdrop[mood]), ...sceneOf(mood).paths])
picture('widget_ribbon', 'The ribbon the stork stands on', 600, 16, ribbon)

// App icons show the head in front of a sun. Phones cut a circle or square out of the middle two thirds.
picture('icon_back', 'Behind the stork on the app icon', 108, 108, [sky(108, 108, WINE), ...sun(suns.normal, 108)])
for (const [icon, mood] of Object.entries({ happy: 'welcome', worried: 'nervous', frozen: 'frozen', sad: 'sad', asleep: 'silent' })) {
  vector(`icon_${icon}_stork`, mood, 125, 62, 262, 108)
  picture(`icon_${icon}_back`, 'Behind the stork on the app icon', 108, 108, [sky(108, 108, backdrop[mood]), ...sun(suns[mood], 108)])
  writeFileSync(new URL(`icon_${icon}.xml`, out), `<?xml version="1.0" encoding="utf-8"?>
${note}
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@drawable/icon_${icon}_back" />
  <foreground android:drawable="@drawable/icon_${icon}_stork" />
</adaptive-icon>
`)
}

// The website's icon: the middle two thirds of the same picture.
const head = '<path d="M20 90V30h22v60Z" fill="#fff"/><circle cx="31" cy="27" r="16" fill="#fff"/><path d="M45 20c8 1 14 4 18 9-7 3-14 3-19 1-1-3-1-7 1-10Z" fill="#ef4b3c"/><circle cx="35" cy="25" r="4.5" fill="#23364a"/><rect x="16" y="45" width="30" height="10" rx="5" fill="#08945b"/>'
writeFileSync(new URL('../public/icon.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72"><clipPath id="a"><rect x="18" y="18" width="72" height="72" rx="17"/></clipPath><g clip-path="url(#a)"><path d="M0 0h108v108H0Z" fill="${WINE}"/>${sun(suns.normal, 108).map((s) => `<path d="${s.d}" fill="${s.fill}"/>`).join('')}<g transform="translate(13 19) scale(1.05)">${head}</g></g></svg>\n`)

writeFileSync(new URL('../values/moods.xml', out), `<?xml version="1.0" encoding="utf-8"?>
${note}
<resources>
${moods.map((m) => `  <color name="mood_${m.replace('-', '_')}">${backdrop[m]}</color>`).join('\n')}
</resources>
`)
