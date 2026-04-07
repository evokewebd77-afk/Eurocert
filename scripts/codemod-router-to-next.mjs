/**
 * Replaces react-router-dom with next/link and next/navigation in src/ and pages/.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const name of fs.readdirSync(dir)) {
    if (name === 'app' && dir.endsWith('src')) continue
    const p = path.join(dir, name)
    const st = fs.statSync(p)
    if (st.isDirectory()) walk(p, acc)
    else if (/\.(jsx|js)$/.test(name) && !name.includes('.test.')) acc.push(p)
  }
  return acc
}

const dirs = [path.join(root, 'src'), path.join(root, 'pages')]
const files = dirs.flatMap((d) => walk(d))

for (const file of files) {
  const base = path.basename(file)
  if (base === 'App.jsx' || base === 'main.jsx') continue
  let s = fs.readFileSync(file, 'utf8')
  if (!s.includes('react-router-dom')) continue

  const orig = s

  s = s.replace(
    /import\s*\{\s*useNavigate\s*,\s*Link\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g,
    "import Link from 'next/link'\nimport { useRouter } from 'next/navigation'"
  )
  s = s.replace(
    /import\s*\{\s*Link\s*,\s*useNavigate\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g,
    "import Link from 'next/link'\nimport { useRouter } from 'next/navigation'"
  )
  s = s.replace(
    /import\s*\{\s*Link\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g,
    "import Link from 'next/link'"
  )
  s = s.replace(
    /import\s*\{\s*useNavigate\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g,
    "import { useRouter } from 'next/navigation'"
  )
  s = s.replace(
    /import\s*\{\s*useParams\s*,\s*Link\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g,
    "import Link from 'next/link'\nimport { useParams } from 'next/navigation'"
  )
  s = s.replace(
    /import\s*\{\s*useLocation\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g,
    "import { usePathname } from 'next/navigation'"
  )
  s = s.replace(
    /import\s*\{\s*useSearchParams\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g,
    "import { useSearchParams } from 'next/navigation'"
  )
  s = s.replace(/import\s*\{\s*Navigate\s*\}\s*from\s*['"]react-router-dom['"]\s*;?/g, '')

  s = s.replace(/const\s+navigate\s*=\s*useNavigate\(\)/g, 'const router = useRouter()')
  s = s.replace(/navigate\(/g, 'router.push(')
  s = s.replace(
    /const\s*\{\s*pathname\s*\}\s*=\s*useLocation\(\)/g,
    'const pathname = usePathname()'
  )

  s = s.replace(/\bto=\{/g, 'href={')
  s = s.replace(/\bto="/g, 'href="')

  if (s !== orig) {
    fs.writeFileSync(file, s, 'utf8')
    console.log('Updated', path.relative(root, file))
  }
}
