/**
 * Renders the social sharing cards in cards.mjs to public/images/og/<key>.jpg
 * (1200x630 JPEG). Needs Playwright with Chromium available
 * (`npx playwright install chromium` on a new machine) and sharp, both only
 * for this script: neither is a site dependency.
 *   node scripts/og/generate.mjs            all cards
 *   node scripts/og/generate.mjs payroll    cards whose key contains "payroll"
 */
import { chromium } from 'playwright'
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { ogCards } from './cards.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.resolve(here, '../../public/images/og')
const filter = process.argv[2]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
for (const card of ogCards.filter((c) => !filter || c.key.includes(filter))) {
  const url = pathToFileURL(path.join(here, 'template.html')).href + '#' + encodeURIComponent(JSON.stringify(card))
  await page.goto('about:blank')
  await page.goto(url)
  await page.waitForSelector('body[data-ready]')
  const png = await page.screenshot({ type: 'png' })
  const file = path.join(out, `${card.key}.jpg`)
  await sharp(png).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(file)
  const size = await page.evaluate(() => document.body.dataset.ready)
  console.log(`${card.key}.jpg  heading ${size}px`)
}
await browser.close()
