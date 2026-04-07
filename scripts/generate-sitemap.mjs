/**
 * Builds public/sitemap.xml from Next.js app routes (all page.jsx under src/app).
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const base = (process.env.NEXT_PUBLIC_SITE_URL || process.env.VITE_SITE_URL || 'https://www.eurocert.asia').replace(
  /\/$/,
  ''
)

const EXCLUDE_PREFIXES = ['/admin']
const EXCLUDE_EXACT = new Set([
  '/ctpat-login',
  '/ctpat-register',
  '/ctpat-forgot-password',
])

const appDir = path.join(__dirname, '../src/app')

function collectPageDirs(dir, rel = '') {
  const out = []
  if (!fs.existsSync(dir)) return out
  const entries = fs.readdirSync(dir)
  if (entries.includes('page.jsx')) {
    out.push(rel)
  }
  for (const name of entries) {
    if (name === 'page.jsx') continue
    const p = path.join(dir, name)
    const st = fs.statSync(p)
    if (!st.isDirectory()) continue
    if (name.startsWith('[')) continue
    const sub = rel ? `${rel}/${name}` : name
    out.push(...collectPageDirs(p, sub))
  }
  return out
}

const dirs = collectPageDirs(appDir)
const paths = new Set()
for (const d of dirs) {
  const urlPath = d === '' ? '/' : `/${d.replace(/\\/g, '/')}`
  if (urlPath.includes('[')) continue
  if (EXCLUDE_PREFIXES.some((pre) => urlPath === pre || urlPath.startsWith(`${pre}/`))) continue
  if (EXCLUDE_EXACT.has(urlPath)) continue
  paths.add(urlPath)
}

const sorted = [...paths].sort((a, b) => {
  if (a === '/') return -1
  if (b === '/') return 1
  return a.localeCompare(b)
})

const body = sorted
  .map((p) => {
    const loc = p === '/' ? `${base}/` : `${base}${p}`
    const priority = p === '/' ? '1.0' : '0.75'
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`

const outPath = path.join(__dirname, '../public/sitemap.xml')
fs.writeFileSync(outPath, xml, 'utf8')
console.log(`[generate-sitemap] Wrote ${sorted.length} URLs to public/sitemap.xml (base: ${base})`)

function escapeXml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
