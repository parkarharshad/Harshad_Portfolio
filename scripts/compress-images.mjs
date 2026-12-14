import sharp from 'sharp'
import { readdirSync, statSync } from 'fs'
import { join, extname, basename } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PUBLIC = join(__dirname, '..', 'public')

const files = readdirSync(PUBLIC).filter(f => /\.(png|jpg|jpeg)$/i.test(f))

for (const file of files) {
  const src = join(PUBLIC, file)
  const sizeMB = (statSync(src).size / 1024 / 1024).toFixed(1)
  const out = join(PUBLIC, basename(file, extname(file)) + '.webp')

  await sharp(src)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82, effort: 4 })
    .toFile(out)

  const outMB = (statSync(out).size / 1024 / 1024).toFixed(2)
  console.log(`${file}  ${sizeMB}MB → ${basename(out)}  ${outMB}MB`)
}

console.log('\nDone. Update src references from .png/.jpg → .webp')
