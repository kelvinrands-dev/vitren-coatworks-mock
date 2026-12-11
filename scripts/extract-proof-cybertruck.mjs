import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const AFTER_IN = path.join(ROOT, 'src', 'assets', 'raw', 'chroma', 'proof-cybertruck-after-chroma.jpg')
const BEFORE_IN = path.join(ROOT, 'src', 'assets', 'raw', 'chroma', 'proof-cybertruck-before-chroma.jpg')
const AFTER_OUT = path.join(ROOT, 'public', 'images', 'proof-cybertruck-after.webp')
const BEFORE_OUT = path.join(ROOT, 'public', 'images', 'proof-cybertruck-before.webp')
const DEBUG_PATH = process.argv[2] || ''

function isChromaGreenStrong(r, g, b) {
  const maxRB = Math.max(r, b)
  return g > 110 && g - maxRB > 55
}

function isChromaGreenSoft(r, g, b) {
  const maxRB = Math.max(r, b)
  return g > 75 && g - maxRB > 26
}

function buildBorderBgMask(pixels, width, height) {
  const total = width * height
  const bgMask = new Uint8Array(total)
  const queue = new Int32Array(total)
  let head = 0
  let tail = 0

  const trySeed = (idx) => {
    if (bgMask[idx]) return
    const p = idx * 4
    if (isChromaGreenSoft(pixels[p], pixels[p + 1], pixels[p + 2])) {
      bgMask[idx] = 1
      queue[tail++] = idx
    }
  }

  for (let x = 0; x < width; x++) {
    trySeed(x)
    trySeed((height - 1) * width + x)
  }
  for (let y = 0; y < height; y++) {
    trySeed(y * width)
    trySeed(y * width + (width - 1))
  }

  while (head < tail) {
    const idx = queue[head++]
    const x = idx % width
    const y = (idx - x) / width

    if (x > 0) trySeed(idx - 1)
    if (x < width - 1) trySeed(idx + 1)
    if (y > 0) trySeed(idx - width)
    if (y < height - 1) trySeed(idx + width)
  }

  for (let idx = 0; idx < total; idx++) {
    if (bgMask[idx]) continue
    const p = idx * 4
    if (isChromaGreenStrong(pixels[p], pixels[p + 1], pixels[p + 2])) {
      bgMask[idx] = 1
    }
  }

  return bgMask
}

function applyMatteAndDespill(pixels, bgMask, width, height) {
  const total = width * height
  for (let idx = 0; idx < total; idx++) {
    const p = idx * 4
    if (bgMask[idx]) {
      pixels[p] = 0
      pixels[p + 1] = 0
      pixels[p + 2] = 0
      pixels[p + 3] = 0
      continue
    }

    const x = idx % width
    const y = (idx - x) / width
    let bgNeighbors = 0
    for (let dy = -2; dy <= 2; dy++) {
      const ny = y + dy
      if (ny < 0 || ny >= height) continue
      for (let dx = -2; dx <= 2; dx++) {
        const nx = x + dx
        if (nx < 0 || nx >= width) continue
        if (bgMask[ny * width + nx]) bgNeighbors++
      }
    }

    const r = pixels[p]
    const g = pixels[p + 1]
    const b = pixels[p + 2]
    const maxRB = Math.max(r, b)
    const greenExcess = g - maxRB

    if (bgNeighbors > 0) {
      const edgeFactor = Math.max(0, 1 - bgNeighbors / 18)
      const greenPenalty = greenExcess > 8 ? Math.min(1, greenExcess / 65) : 0
      pixels[p + 3] = Math.round(255 * Math.max(0, edgeFactor * (1 - greenPenalty * 0.85)))
    }

    if (greenExcess > 0) {
      pixels[p + 1] = maxRB
    }
  }
}

async function main() {
  await fs.mkdir(path.dirname(AFTER_OUT), { recursive: true })

  const afterRaw = await sharp(AFTER_IN)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height } = afterRaw.info
  const afterPixels = new Uint8Array(afterRaw.data)

  const beforeMeta = await sharp(BEFORE_IN).metadata()
  let beforeRaw
  if (beforeMeta.width !== width || beforeMeta.height !== height) {
    beforeRaw = await sharp(BEFORE_IN)
      .resize(width, height, { kernel: 'lanczos3' })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })
  } else {
    beforeRaw = await sharp(BEFORE_IN)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })
  }
  const beforePixels = new Uint8Array(beforeRaw.data)

  // Build shared silhouette mask from both chroma backgrounds so edges never drift across the 50/50 seam
  const afterMask = buildBorderBgMask(afterPixels, width, height)
  const beforeMask = buildBorderBgMask(beforePixels, width, height)
  const sharedMask = new Uint8Array(width * height)
  for (let i = 0; i < sharedMask.length; i++) {
    sharedMask[i] = afterMask[i] || beforeMask[i] ? 1 : 0
  }

  applyMatteAndDespill(afterPixels, sharedMask, width, height)
  applyMatteAndDespill(beforePixels, sharedMask, width, height)

  // Find shared tight opaque bounding box (alpha > 20)
  let minX = width
  let maxX = 0
  let minY = height
  let maxY = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (afterPixels[(y * width + x) * 4 + 3] > 20) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }

  const padX = 6
  const padTop = 6
  const cropLeft = Math.max(0, minX - padX)
  const cropTop = Math.max(0, minY - padTop)
  const cropRight = Math.min(width - 1, maxX + padX)
  const cropBottom = maxY
  const cropW = cropRight - cropLeft + 1
  const cropH = cropBottom - cropTop + 1

  const targetW = Math.min(1200, cropW)
  const targetH = Math.round(cropH * (targetW / cropW))

  const afterWebp = await sharp(Buffer.from(afterPixels), {
    raw: { width, height, channels: 4 },
  })
    .extract({ left: cropLeft, top: cropTop, width: cropW, height: cropH })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .webp({ quality: 82, alphaQuality: 92, effort: 6 })
    .toBuffer()

  const beforeWebp = await sharp(Buffer.from(beforePixels), {
    raw: { width, height, channels: 4 },
  })
    .extract({ left: cropLeft, top: cropTop, width: cropW, height: cropH })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .webp({ quality: 82, alphaQuality: 92, effort: 6 })
    .toBuffer()

  await fs.writeFile(AFTER_OUT, afterWebp)
  await fs.writeFile(BEFORE_OUT, beforeWebp)

  if (DEBUG_PATH) {
    await fs.mkdir(path.dirname(DEBUG_PATH), { recursive: true })
    const halfW = Math.floor(targetW / 2)
    const leftBefore = await sharp(beforeWebp)
      .extract({ left: 0, top: 0, width: halfW, height: targetH })
      .toBuffer()
    const rightAfter = await sharp(afterWebp)
      .extract({ left: halfW, top: 0, width: targetW - halfW, height: targetH })
      .toBuffer()

    const canvasW = targetW + 80
    const canvasH = targetH + 80
    const splitLine = `<svg width="${canvasW}" height="${canvasH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#F3F4F6" />
      <line x1="${40 + halfW}" y1="20" x2="${40 + halfW}" y2="${canvasH - 20}" stroke="#E61115" stroke-width="2" />
    </svg>`

    await sharp(Buffer.from(splitLine))
      .composite([
        { input: leftBefore, top: 40, left: 40 },
        { input: rightAfter, top: 40, left: 40 + halfW },
      ])
      .png()
      .toFile(DEBUG_PATH)
  }

  const afterStat = await fs.stat(AFTER_OUT)
  const beforeStat = await fs.stat(BEFORE_OUT)

  console.log(
    JSON.stringify(
      {
        width: targetW,
        height: targetH,
        afterSizeKB: +(afterStat.size / 1024).toFixed(1),
        beforeSizeKB: +(beforeStat.size / 1024).toFixed(1),
      },
      null,
      2
    )
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
