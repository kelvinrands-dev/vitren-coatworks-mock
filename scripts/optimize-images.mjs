import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const RAW_DIR = path.join(ROOT, 'src', 'assets', 'raw')
const OUT_DIR = path.join(ROOT, 'public', 'images')
const VALID_EXTS = new Set(['.png', '.jpg', '.jpeg'])

async function optimizeImages() {
  await fs.mkdir(RAW_DIR, { recursive: true })
  await fs.mkdir(OUT_DIR, { recursive: true })

  const entries = await fs.readdir(RAW_DIR, { withFileTypes: true })
  const imageFiles = entries.filter(
    (entry) => entry.isFile() && VALID_EXTS.has(path.extname(entry.name).toLowerCase())
  )

  if (imageFiles.length === 0) {
    console.log('No raw PNG/JPG images found in src/assets/raw/. Nothing to optimize.')
    return
  }

  for (const file of imageFiles) {
    const inputPath = path.join(RAW_DIR, file.name)
    const baseName = path.basename(file.name, path.extname(file.name))
    const outputPath = path.join(OUT_DIR, `${baseName}.webp`)
    const isHero = baseName.toLowerCase().includes('hero')
    const isBuild = baseName.toLowerCase().startsWith('build-')
    const maxWidth = isHero ? 1600 : isBuild ? 900 : 1200
    const quality = isBuild ? 80 : 82

    const inputStats = await fs.stat(inputPath)
    const inputKb = inputStats.size / 1024

    await sharp(inputPath)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(outputPath)

    const outputStats = await fs.stat(outputPath)
    const outputKb = outputStats.size / 1024
    const savedPct = inputKb > 0 ? (((inputKb - outputKb) / inputKb) * 100).toFixed(1) : '0.0'

    console.log(
      `${file.name} -> public/images/${baseName}.webp (${inputKb.toFixed(1)}KB -> ${outputKb.toFixed(1)}KB, -${savedPct}%)`
    )
  }
}

optimizeImages().catch((err) => {
  console.error('Image optimization failed:', err)
  process.exit(1)
})
