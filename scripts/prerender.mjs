import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../.prerender/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)

const template = await readFile(file, 'utf8')
const html = render()

const required = [
  'id="top"',
  'id="about"',
  'id="skills"',
  'id="projects"',
  'id="experience"',
  'id="education"',
  'id="contact"',
  'KHARCHIQ'
]

for (const marker of required) {
  if (!html.includes(marker)) {
    throw new Error(`Missing content: ${marker}`)
  }
}

const root = '<div id="root"></div>'

if (!template.includes(root)) {
  throw new Error('HTML root not found')
}

const output = template.replace(
  root,
  () => `<div id="root">${html}</div>`
)

await writeFile(file, output, 'utf8')

console.log('===== PRERENDER SUCCESS =====')
console.log('All required sections verified')
console.log('HTML size:', Buffer.byteLength(output), 'bytes')
