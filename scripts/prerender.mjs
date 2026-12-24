/**
 * Prerender every route to static HTML.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (renderer).
 * Writes dist/<route>/index.html, dist/404.html, sitemap.xml, robots.txt
 * and site.webmanifest.
 *
 * Indexing: pages are only indexable on the production deployment
 * (VERCEL_ENV=production) or when SITE_INDEXABLE=true is set explicitly.
 * Preview deployments and local builds get `noindex` and a blocking robots.txt.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { ogCards, ogAlt } from './og/cards.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const SITE_URL = 'https://www.nicholsonbookkeepingsolutions.co.uk'

const indexable =
  process.env.SITE_INDEXABLE === 'true' ||
  (process.env.SITE_INDEXABLE !== 'false' && process.env.VERCEL_ENV === 'production')

const { render, routes, notFoundRoute } = await import(pathToFileURL(ssrEntry).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'))

// --- Preload hints -----------------------------------------------------------
const assetsDir = path.join(dist, 'assets')
const assetFiles = fs.readdirSync(assetsDir)
const findAsset = (re) => assetFiles.find((f) => re.test(f))
const fontPreloads = [
  findAsset(/^dm-sans-[\w-]{8}\.woff2$/),
  findAsset(/^newsreader-display-[\w-]{8}\.woff2$/),
]
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)

function chunkPreloads(moduleKey) {
  const seen = new Set()
  const out = []
  const walk = (key) => {
    const entry = manifest[key]
    if (!entry || seen.has(key)) return
    seen.add(key)
    if (!entry.isEntry) out.push(`<link rel="modulepreload" href="/${entry.file}" />`)
    for (const imp of entry.imports ?? []) walk(imp)
  }
  walk(moduleKey)
  return out
}

const heroImagePreload = {
  '/': '<link rel="preload" as="image" type="image/avif" imagesrcset="/images/jackie-480.avif 480w, /images/jackie-720.avif 720w, /images/jackie-880.avif 880w" imagesizes="(min-width: 1440px) 720px, (min-width: 1024px) 50vw, 100vw" fetchpriority="high" />',
  '/about/': '<link rel="preload" as="image" type="image/avif" imagesrcset="/images/jackie-about-640.avif 640w, /images/jackie-about-880.avif 880w" imagesizes="(min-width: 1024px) 30rem, 90vw" fetchpriority="high" />',
}

// --- Social images -----------------------------------------------------------
// One card per page where scripts/og/cards.mjs defines it; the homepage card otherwise.
const defaultCard = ogCards.find((c) => c.key === 'default')
function ogImageFor(route) {
  const key = route.path === '/' ? 'default' : route.path.replace(/^\/|\/$/g, '').replace(/\//g, '-')
  const card = ogCards.find((c) => c.key === key)
  const file = `/images/og/${key}.jpg`
  if (card && fs.existsSync(path.join(dist, file))) return { ogImage: file, ogImageAlt: ogAlt(card) }
  return { ogImage: '/images/og/default.jpg', ogImageAlt: ogAlt(defaultCard) }
}

// --- Render ------------------------------------------------------------------
function writePage(route, outFile, { html, head }) {
  const extraHead = [
    ...fontPreloads,
    heroImagePreload[route.path] ?? '',
    ...chunkPreloads(route.module),
  ].filter(Boolean)

  const page = template
    .replace('<!--app-head-->', `${head}\n    ${extraHead.join('\n    ')}`)
    .replace('<!--app-html-->', html)

  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, page)
}

let count = 0
for (const route of routes) {
  const result = await render(route, { indexable, ...ogImageFor(route) })
  const outFile = path.join(dist, route.path, 'index.html')
  writePage(route, outFile, result)
  count++
}

// 404 page (served by Vercel for unknown paths)
{
  const result = await render(notFoundRoute, { indexable: false, ...ogImageFor({ path: '/' }) })
  writePage(notFoundRoute, path.join(dist, '404.html'), result)
}

// --- sitemap.xml -------------------------------------------------------------
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => !r.noindex)
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${(r.sitemapPriority ?? 0.5).toFixed(1)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

// --- robots.txt --------------------------------------------------------------
const robots = indexable
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  : `# Preview / non-production build: keep out of search indexes.\nUser-agent: *\nDisallow: /\n`
fs.writeFileSync(path.join(dist, 'robots.txt'), robots)

// --- Web app manifest --------------------------------------------------------
fs.writeFileSync(
  path.join(dist, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Nicholson Bookkeeping Solutions',
      short_name: 'Nicholson',
      start_url: '/',
      display: 'browser',
      background_color: '#FAF9F6',
      theme_color: '#10243D',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ),
)

console.log(
  `Prerendered ${count} pages + 404 (${indexable ? 'INDEXABLE production build' : 'noindex preview/local build'}).`,
)
