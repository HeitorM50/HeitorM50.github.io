import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, normalize } from 'node:path'

const root = join(process.cwd(), 'out')
const required = [
  'index.html', 'en/index.html', 'projetos/hindsight/index.html',
  'en/projects/hindsight/index.html', 'unb-prazos/index.html',
  'omarchy-gcal/index.html', 'cv.pdf', '404.html', 'robots.txt', 'sitemap.xml',
  'projetos/index.html', 'en/projects/index.html', 'unbaja/index.html', 'en/unbaja/index.html',
  'media/mao-robotica.webp', 'media/mao-robotica.avif', 'media/mao-robotica-polegar.webp', 'media/mao-robotica-polegar.avif',
  'vendor/scroll/scroll.js', 'vendor/scroll/fx.js', 'vendor/scroll/hand.js', 'media/robotic-hand.glb', 'media/contato-borboleta.webm', 'media/contato-borboleta.mp4', 'media/contato-borboleta.webp',
  'favicon.svg', 'assets/glyphs.svg', 'assets/icons/ic_python.svg',
  'fonts/tektur-latin.woff2', 'fonts/inter-latin.woff2', 'fonts/jetbrains-mono-latin.woff2',
  'media/pmi-workspace.webp', 'media/pmi-workspace.avif',
  'media/omapkdex.webp', 'media/omapkdex.avif',
  'projetos/pmi-sleep-5/index.html', 'en/projects/pmi-sleep-5/index.html',
  'media/pmi-ibm-podium.png', 'media/pmi-ibm-review.png', 'media/pmi-ibm-feedback.png',
  'media/pmi-ibm-podium.webp', 'media/pmi-ibm-review.webp', 'media/pmi-ibm-feedback.webp',
  'media/pmi-ibm-podium.avif', 'media/pmi-ibm-review.avif', 'media/pmi-ibm-feedback.avif',
  'media/hindsight-winner.webp', 'media/hindsight-winner.avif',
  'certificates/ibm-dev-day-bob-in-action.pdf', 'certificates/hackathon-pmi-df-2026.pdf',
  'certificates/ifood-camp.pdf', 'certificates/agent-stack-48-hackathon.pdf',
  'projetos/humanobill/index.html', 'en/projects/humanobill/index.html', 'media/humanobill-capa.webp', 'media/humanobill-capa.avif',
  'projetos/lina-responde/index.html', 'en/projects/lina-responde/index.html', 'media/lina-chat.webp', 'media/lina-chat.avif',
  'projetos/loja-dev/index.html', 'en/projects/loja-dev/index.html', 'media/lojadev-catalogo.webp', 'media/lojadev-catalogo.avif'
]
const forbidden = ['media/scroll-reveal.mp4', 'media/logo.webp', 'media/logo.avif', 'vendor/gsap.min.js', 'vendor/metallic-paint.js', 'vendor/profile-card.css', 'vendor/embedded', 'media/logo-metallic.png', '_next/static/chunks', 'index.txt']

const htmlFiles = []
function walk(directory) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (path.endsWith('.html')) htmlFiles.push(path)
  }
}

const failures = []
for (const path of required) if (!existsSync(join(root, path))) failures.push(`missing required output: ${path}`)
for (const path of forbidden) if (existsSync(join(root, path))) failures.push(`unexpected obsolete output: ${path}`)
walk(root)

for (const htmlPath of htmlFiles) {
  const html = readFileSync(htmlPath, 'utf8')
  if (/\{\{[^}]+\}\}/.test(html)) failures.push(`unresolved template in ${htmlPath}`)
  if (/cdn\.simpleicons\.org|unpkg\.com/.test(html)) failures.push(`unexpected runtime CDN in ${htmlPath}`)
  if (html.includes('/_next/static/chunks/')) failures.push(`unexpected Next.js runtime in ${htmlPath}`)
  if (html.includes('self.__next_f')) failures.push(`unexpected React flight payload in ${htmlPath}`)

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1]
    if (/^(?:https?:|mailto:|data:|#)/.test(value)) continue
    const clean = decodeURIComponent(value.split(/[?#]/)[0])
    if (!clean) continue
    let target = clean.startsWith('/') ? join(root, clean) : normalize(join(dirname(htmlPath), clean))
    if (clean.endsWith('/') || !extname(clean)) target = join(target, 'index.html')
    if (!existsSync(target)) failures.push(`broken local reference in ${htmlPath}: ${value}`)
  }
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log(`Validated ${htmlFiles.length} HTML files and ${required.length} required outputs.`)
