// Grava o HTML da página dentro de dist/index.html: o conteúdo aparece mesmo sem JavaScript.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const { render } = await import(new URL('dist-ssr/entry-server.js', root).href)
const file = new URL('dist/index.html', root)
const html = readFileSync(file, 'utf8')
const font = readdirSync(new URL('dist/assets/', root)).find(f => /^inter-latin-wght-normal.*\.woff2$/.test(f))

if (!html.includes('<!--app-->') || !font) throw new Error('prerender: marcador <!--app--> ou fonte Inter não encontrados')

writeFileSync(
  file,
  html
    .replace('<!--app-->', () => render())
    .replace('</title>', () => `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>`),
)
rmSync(new URL('dist-ssr/', root), { recursive: true, force: true })
console.log('prerender: dist/index.html ok')
