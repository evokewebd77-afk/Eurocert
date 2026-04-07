/**
 * Prepends 'use client' to client components under src/ (not App Router entry files).
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.join(__dirname, '..')
const srcRoot = path.join(projectRoot, 'src')
const pagesRoot = path.join(projectRoot, 'pages')

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name)
    const st = fs.statSync(p)
    if (st.isDirectory()) walk(p, acc)
    else if (name.endsWith('.jsx')) acc.push(p)
  }
  return acc
}

const fromSrc = walk(srcRoot).filter((p) => {
  const rel = path.relative(srcRoot, p).replace(/\\/g, '/')
  if (rel.startsWith('app/')) {
    if (rel.endsWith('page.jsx') || rel.endsWith('layout.jsx')) return false
  }
  return true
})

const fromPages = walk(pagesRoot)

const files = [...fromSrc, ...fromPages]

for (const file of files) {
  let s = fs.readFileSync(file, 'utf8')
  if (s.startsWith("'use client'") || s.startsWith('"use client"')) continue
  fs.writeFileSync(file, `'use client'\n\n${s}`, 'utf8')
  console.log('use client:', path.relative(projectRoot, file))
}
