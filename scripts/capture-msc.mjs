import { chromium, devices } from 'playwright'
import { mkdir, rename, readdir } from 'node:fs/promises'
import path from 'node:path'

const OUT_DIR = path.resolve('scripts/.msc-capture')
await mkdir(OUT_DIR, { recursive: true })

const FLOW = [
  { url: 'http://localhost:3010/welcome',       hold: 2200 },
  { url: 'http://localhost:3010/onboarding',    hold: 2200 },
  { url: 'http://localhost:3010/dashboard',     hold: 3000 },
  { url: 'http://localhost:3010/bookings',      hold: 2200 },
  { url: 'http://localhost:3010/workshops',     hold: 2200 },
  { url: 'http://localhost:3010/chat',          hold: 2200 },
  { url: 'http://localhost:3010/profile',       hold: 1800 },
]

const browser = await chromium.launch()
const context = await browser.newContext({
  ...devices['iPhone 14 Pro'],
  recordVideo: { dir: OUT_DIR, size: { width: 390, height: 844 } },
})

const page = await context.newPage()

for (const step of FLOW) {
  console.log('→', step.url)
  await page.goto(step.url, { waitUntil: 'networkidle', timeout: 30000 }).catch(e => console.log('  warn:', e.message))
  await page.waitForTimeout(step.hold)
}

await page.close()
await context.close()
await browser.close()

// Rename captured webm → msc-raw.webm
const files = await readdir(OUT_DIR)
const webm = files.find(f => f.endsWith('.webm'))
if (!webm) throw new Error('No video captured')
const finalPath = path.join(OUT_DIR, 'msc-raw.webm')
await rename(path.join(OUT_DIR, webm), finalPath)
console.log('saved', finalPath)
