import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/** Writes dist/sw.js, which keeps every file of this build on the device (see pwa/sw.js). */
function offline(): Plugin {
  let out = 'dist'
  return {
    name: 'ahoj-offline',
    apply: 'build',
    configResolved(config) { out = resolve(config.root, config.build.outDir) },
    closeBundle() {
      const files = readdirSync(out, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => join(f.parentPath, f.name).slice(out.length + 1).replaceAll('\\', '/'))
        // Alphabets the app never shows; the page itself travels inside sw.js.
        .filter((f) => !/devanagari|vietnamese|cyrillic|^index\.html$|^sw\.js$/.test(f))
        .sort()
      const page = readFileSync(join(out, 'index.html'), 'utf8')
      const template = readFileSync(join(import.meta.dirname, 'pwa/sw.js'), 'utf8')
      const hash = createHash('sha256').update(template).update(page)
      for (const f of files) hash.update(f).update(readFileSync(join(out, f)))
      const values: Record<string, unknown> = { CACHE: `ahoj-${hash.digest('hex').slice(0, 12)}`, FILES: files, PAGE: page }
      writeFileSync(join(out, 'sw.js'), template.replace(/__(CACHE|FILES|PAGE)__/g, (_, key: string) => JSON.stringify(values[key])))
    },
  }
}

/** The browser loads nothing but Ahoj's own files, so foreign code can neither run nor send anything out. */
function contentPolicy(): Plugin {
  const content = "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'"
  return {
    name: 'ahoj-content-policy',
    apply: 'build', // the dev server needs inline scripts
    transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content }, injectTo: 'head-prepend' }],
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), contentPolicy(), offline()],
  // Browsers tie saved progress to the exact address, so it must never move to another port by itself.
  preview: { port: 2465, strictPort: true },
})
