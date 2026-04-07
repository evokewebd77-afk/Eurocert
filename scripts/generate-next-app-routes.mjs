/**
 * Generates Next.js app route page.jsx files from src/App.jsx.
 * Run: node scripts/generate-next-app-routes.mjs
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const appJsx = fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf8')

const importMap = {}
for (const m of appJsx.matchAll(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"]/g)) {
  let spec = m[2]
  if (spec.startsWith('./')) spec = '@/' + spec.slice(2)
  else if (spec.startsWith('./certification-pages/')) spec = '@/pages/' + spec.slice('./certification-pages/'.length)
  importMap[m[1]] = spec
}
importMap.HomePage = '@/components/HomePage'

function pathToDir(routePath) {
  if (routePath === '/') return path.join(root, 'src/app')
  let p = routePath.replace(/^\//, '')
  if (p.includes(':')) {
    p = p.replace(/:slug/g, '[slug]')
  }
  return path.join(root, 'src/app', p)
}

function writePage(dir, componentName, metaPath, isProtected) {
  const spec = importMap[componentName]
  if (!spec) {
    console.warn('Missing import for', componentName)
    return
  }
  fs.mkdirSync(dir, { recursive: true })

  const importLine = `import ${componentName} from '${spec}'`
  const metaImport = `import { buildPageMetadata } from '@/app/seo/buildMetadata'`

  let inner = ''
  if (isProtected) {
    inner = `import ProtectedRoute from '@/admin/ProtectedRoute'

${metaImport}
export const metadata = buildPageMetadata('${metaPath}')

export default function Page() {
  return (
    <ProtectedRoute>
      <${componentName} />
    </ProtectedRoute>
  )
}
`
  } else {
    inner = `${metaImport}
export const metadata = buildPageMetadata('${metaPath}')

export default function Page() {
  return <${componentName} />
}
`
  }

  fs.writeFileSync(path.join(dir, 'page.jsx'), `${importLine}\n${inner}`, 'utf8')
  console.log('Wrote', path.relative(root, path.join(dir, 'page.jsx')))
}

const routes = []
const reSimple = /<Route\s+path="([^"]+)"\s+element=\{<(\w+)\s*\/>\}/g
let m
while ((m = reSimple.exec(appJsx))) {
  routes.push({ path: m[1], component: m[2], protected: false })
}

const reProt =
  /<Route\s+path="([^"]+)"\s+element=\{\s*<ProtectedRoute><(\w+)\s*\/>\s*<\/ProtectedRoute>\s*\}/g
while ((m = reProt.exec(appJsx))) {
  routes.push({ path: m[1], component: m[2], protected: true })
}

for (const r of routes) {
  const dir = pathToDir(r.path)
  let metaPath = r.path
  if (r.path.includes(':')) {
    metaPath = '/post'
  }
  writePage(dir, r.component, metaPath, r.protected)
}

console.log('Done. routes:', routes.length)
