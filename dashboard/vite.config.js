import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const here = fileURLToPath(new URL('.', import.meta.url))

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  )
}

/** Writes dist/sw.js with the list of files this build produced, so the worker can save them for offline use. */
function serviceWorker() {
  return {
    name: 'service-worker',
    apply: 'build',
    closeBundle() {
      const dist = join(here, 'dist')
      const files = walk(dist).filter((f) => !f.endsWith('sw.js'))
      const hash = createHash('sha256')
      const shell = []
      const content = []
      for (const f of files.sort()) {
        const url = '/' + relative(dist, f).replaceAll('\\', '/')
        hash.update(url).update(readFileSync(f))
        // Dossiers are saved one by one as they are opened.
        if (url.startsWith('/data/dossiers/')) continue
        if (url.startsWith('/data/') || url.startsWith('/decks/')) content.push(url)
        else shell.push(url)
      }
      const source = readFileSync(join(here, 'scripts/sw.template.js'), 'utf8')
        .replace('__VERSION__', JSON.stringify(hash.digest('hex').slice(0, 12)))
        .replace('__SHELL__', JSON.stringify(shell))
        .replace('__CONTENT__', JSON.stringify(content))
      writeFileSync(join(dist, 'sw.js'), source)
      console.log(`service worker: ${shell.length} shell files, ${content.length} data/deck files precached`)
    },
  }
}

export default defineConfig({
  root: here,
  plugins: [react(), tailwindcss(), serviceWorker()],
  // One bundle on purpose: the whole app must work offline after the first load.
  build: { chunkSizeWarningLimit: 1200 },
})
