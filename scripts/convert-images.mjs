// Build-időben WebP-t készít a public/work és public/terep JPG-kből.
// A kódban minden hivatkozás .webp-re mutat; a JPG az eredeti forrás,
// a .webp generált fájl (gitignore-olva), ezért nem kell binárist commitolni.
import { createRequire } from 'node:module'
import { readdirSync, existsSync } from 'node:fs'
import path from 'node:path'

const require = createRequire(import.meta.url)

function loadSharp() {
  try {
    return require('sharp')
  } catch {
    const nextPkg = require.resolve('next/package.json')
    const sharpPath = require.resolve('sharp', { paths: [path.dirname(nextPkg)] })
    return require(sharpPath)
  }
}

const sharp = loadSharp()
const dirs = ['public/work', 'public/terep']
let converted = 0

for (const dir of dirs) {
  if (!existsSync(dir)) continue
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.jpg'))) {
    const src = path.join(dir, file)
    const dst = src.replace(/\.jpg$/, '.webp')
    const meta = await sharp(src).metadata()
    let img = sharp(src)
    if (meta.width && meta.width > 1920) img = img.resize({ width: 1920 })
    await img.webp({ quality: 80 }).toFile(dst)
    converted += 1
  }
}

console.log(`convert-images: ${converted} WebP fájl elkészült`)
