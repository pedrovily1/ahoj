// Writes the stork's moods and the widget's landmarks (src/reminders/moods.ts, scenes.ts) as Android drawings: npm run art
import { writeFileSync } from 'node:fs'
import { backdrop, drawMood, moods } from '../src/reminders/moods.ts'
import { sceneMoods, sceneOf } from '../src/reminders/scenes.ts'

const out = new URL('../android/src/main/res/drawable/', import.meta.url)
const note = '<!-- Made by art/moods.mjs from src/reminders/moods.ts. -->'

const path = ({ d, fill, stroke, width, alpha }) => `<path android:pathData="${d.replace(/\d+\.\d{3,}/g, (v) => +(+v).toFixed(2))}"`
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

for (const mood of sceneMoods) {
  writeFileSync(new URL(`scene_${mood}.xml`, out), `<?xml version="1.0" encoding="utf-8"?>
<!-- ${sceneOf(mood).name}. Made by art/moods.mjs from src/reminders/scenes.ts. -->
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="300dp" android:height="200dp" android:viewportWidth="300" android:viewportHeight="200">
${[{ d: 'M0 0h300v200H0Z', fill: backdrop[mood] }, ...sceneOf(mood).paths].map(path).join('\n')}
</vector>
`)
}

// App icons show the head. Phones cut a circle or square out of the middle two thirds.
for (const [icon, mood] of Object.entries({ happy: 'welcome', worried: 'nervous', frozen: 'frozen', sad: 'sad', asleep: 'silent' })) {
  vector(`icon_${icon}_stork`, mood, 125, 62, 262, 108)
  writeFileSync(new URL(`icon_${icon}.xml`, out), `<?xml version="1.0" encoding="utf-8"?>
${note}
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@color/mood_${mood.replace('-', '_')}" />
  <foreground android:drawable="@drawable/icon_${icon}_stork" />
</adaptive-icon>
`)
}

writeFileSync(new URL('../values/moods.xml', out), `<?xml version="1.0" encoding="utf-8"?>
${note}
<resources>
${moods.map((m) => `  <color name="mood_${m.replace('-', '_')}">${backdrop[m]}</color>`).join('\n')}
</resources>
`)
