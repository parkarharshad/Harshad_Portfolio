import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const OUT = path.resolve('public')
await mkdir(OUT, { recursive: true })

const shots = [
  { url: 'http://localhost:3010/',                      file: 'rane-home.png',    setup: null },
  { url: 'http://localhost:3010/compatibility-checker', file: 'rane-checker.png', setup: null },
  { url: 'http://localhost:3010/products/1',            file: 'rane-pdp.png',     setup: null },
  { url: 'http://localhost:3010/cart',                  file: 'rane-cart.png',    setup: null },
]

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1400, height: 1050 },
  deviceScaleFactor: 2,
})

for (const s of shots) {
  const page = await ctx.newPage()
  console.log('→', s.url)
  await page.goto(s.url, { waitUntil: 'networkidle', timeout: 45000 })
  await page.waitForTimeout(1200)
  if (s.setup) await s.setup(page)
  const out = path.join(OUT, s.file)
  await page.screenshot({ path: out, fullPage: false })
  console.log('  saved', out)
  await page.close()
}

await browser.close()
console.log('done')
