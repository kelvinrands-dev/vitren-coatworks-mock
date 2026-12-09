import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const INPUT_PATH = path.join(ROOT, 'src', 'assets', 'raw', 'chroma', 'hero-gt3rs-chroma.jpg')
const OUT_CAR = path.join(ROOT, 'public', 'images', 'hero-gt3rs.png')
const OUT_WHEEL_REAR = path.join(ROOT, 'public', 'images', 'hero-wheel-rear.png')
const OUT_WHEEL_FRONT = path.join(ROOT, 'public', 'images', 'hero-wheel-front.png')
const DEBUG_PATH = process.argv[2] || ''

function isChromaGreenStrong(r, g, b) {
  const maxRB = Math.max(r, b)
  return g > 110 && g - maxRB > 55
}

function isChromaGreenSoft(r, g, b) {
  const maxRB = Math.max(r, b)
  return g > 75 && g - maxRB > 26
}

async function main() {
  await fs.mkdir(path.dirname(OUT_CAR), { recursive: true })

  const { data, info } = await sharp(INPUT_PATH)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height } = info
  const pixels = new Uint8Array(data)
  const total = width * height
  const bgMask = new Uint8Array(total) // 1 = transparent background

  // 1. Border-connected BFS flood fill for outer chroma-green background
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

  // 2. Also remove enclosed bright chroma-green pockets (e.g., wing strut gap, wheel spokes)
  // Keep stricter threshold so tinted cabin glass is preserved and only pure green pockets open
  for (let idx = 0; idx < total; idx++) {
    if (bgMask[idx]) continue
    const p = idx * 4
    if (isChromaGreenStrong(pixels[p], pixels[p + 1], pixels[p + 2])) {
      bgMask[idx] = 1
    }
  }

  // 3. Apply alpha matte + boundary feather + green despill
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
      // Soft edge alpha reduction where background neighbors touch
      const edgeFactor = Math.max(0, 1 - bgNeighbors / 18)
      const greenPenalty = greenExcess > 8 ? Math.min(1, greenExcess / 65) : 0
      const alpha = Math.round(255 * Math.max(0, edgeFactor * (1 - greenPenalty * 0.85)))
      pixels[p + 3] = alpha
    }

    // Neutralize green spill across Ice Grey bodywork, glass, and tires
    if (greenExcess > 0) {
      pixels[p + 1] = maxRB
    }
  }

  // 4. Find tight opaque bounding box (alpha > 20)
  let minX = width
  let maxX = 0
  let minY = height
  let maxY = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] > 20) {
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
  const cropBottom = maxY // exact pixel-flush on tire bottoms
  const cropW = cropRight - cropLeft + 1
  const cropH = cropBottom - cropTop + 1

  const targetW = Math.min(1360, cropW)
  const scale = targetW / cropW
  const targetH = Math.round(cropH * scale)

  const trimmedBuf = await sharp(Buffer.from(pixels), {
    raw: { width, height, channels: 4 },
  })
    .extract({ left: cropLeft, top: cropTop, width: cropW, height: cropH })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .png({ compressionLevel: 9, effort: 10 })
    .toBuffer()

  await fs.writeFile(OUT_CAR, trimmedBuf)

  // 5. Measure exact wheel geometry on the resized transparent PNG
  const carMeta = await sharp(trimmedBuf)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const cw = carMeta.info.width
  const ch = carMeta.info.height
  const cpix = carMeta.data

  // Find tire contact clusters in bottom 3px rows (pure tire tread only)
  const findTireCenter = (xStart, xEnd) => {
    let sumX = 0
    let count = 0
    for (let y = ch - 3; y < ch; y++) {
      for (let x = xStart; x < xEnd; x++) {
        if (cpix[(y * cw + x) * 4 + 3] > 160) {
          sumX += x
          count++
        }
      }
    }
    const cx = Math.round(sumX / Math.max(1, count))

    // Find bottom-most opaque pixel at cx
    let bottomY = ch - 1
    while (bottomY > ch - 12 && cpix[(bottomY * cw + cx) * 4 + 3] < 160) {
      bottomY--
    }

    // Scan straight UP along cx (and cx +- 4) from inside the tire to find the bright Ice Grey fender arch
    const lumAt = (x, y) => {
      const p = (y * cw + x) * 4
      if (cpix[p + 3] < 160) return 255
      return 0.299 * cpix[p] + 0.587 * cpix[p + 1] + 0.114 * cpix[p + 2]
    }

    let archY = Math.round(ch * 0.45)
    for (let y = bottomY - Math.round(ch * 0.28); y > Math.round(ch * 0.35); y--) {
      const avgLum = (lumAt(cx - 4, y) + lumAt(cx, y) + lumAt(cx + 4, y)) / 3
      if (avgLum > 120) {
        archY = y
        break
      }
    }

    // Tire outer top sits ~4% below the painted fender arch lip
    const wheelSpan = bottomY - archY
    const outerRadius = Math.round(wheelSpan * 0.485)
    // 77% of outer radius covers the forged alloy rim + spokes + center-lock cap cleanly inside the tire/arch
    const spinRadius = Math.round(outerRadius * 0.77)
    const cy = bottomY - outerRadius

    return { cx, cy, outerRadius, spinRadius }
  }

  const rear = findTireCenter(Math.round(cw * 0.14), Math.round(cw * 0.33))
  const front = findTireCenter(Math.round(cw * 0.70), Math.round(cw * 0.89))

  // Extract circular wheel PNGs
  const extractWheel = async (wheel, outPath) => {
    const size = wheel.spinRadius * 2
    const left = Math.max(0, wheel.cx - wheel.spinRadius)
    const top = Math.max(0, wheel.cy - wheel.spinRadius)
    const cropBuf = await sharp(trimmedBuf)
      .extract({ left, top, width: size, height: size })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })

    const wpix = new Uint8Array(cropBuf.data)
    const r = wheel.spinRadius
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x + 0.5 - r
        const dy = y + 0.5 - r
        const dist = Math.hypot(dx, dy)
        const p = (y * size + x) * 4
        if (dist > r) {
          wpix[p + 3] = 0
        } else if (dist > r - 2) {
          const fade = Math.max(0, Math.min(1, (r - dist) / 2))
          wpix[p + 3] = Math.round(wpix[p + 3] * fade)
        }
      }
    }

    await sharp(Buffer.from(wpix), {
      raw: { width: size, height: size, channels: 4 },
    })
      .png({ compressionLevel: 9, effort: 10 })
      .toFile(outPath)
  }

  await extractWheel(rear, OUT_WHEEL_REAR)
  await extractWheel(front, OUT_WHEEL_FRONT)

  // Estimate front headlight & rear taillight positions from side profile silhouette
  // Front headlight on 992 GT3 RS sits around right-edge - 7.5% width, ~52% height
  // Rear taillight strip sits around left-edge + 4.5% width, ~48% height
  const headlight = { x: Math.round(cw * 0.903), y: Math.round(ch * 0.445) }
  const taillight = { x: Math.round(cw * 0.084), y: Math.round(ch * 0.424) }

  // Write debug overlay if path passed
  if (DEBUG_PATH) {
    await fs.mkdir(path.dirname(DEBUG_PATH), { recursive: true })
    const svg = `<svg width="${cw}" height="${ch}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#0B0C0F" />
    </svg>`
    const overlaySvg = `<svg width="${cw}" height="${ch}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${rear.cx}" cy="${rear.cy}" r="${rear.outerRadius}" fill="none" stroke="#22D3EE" stroke-width="2" />
      <circle cx="${rear.cx}" cy="${rear.cy}" r="${rear.spinRadius}" fill="none" stroke="#DC3B2A" stroke-width="2.5" />
      <circle cx="${rear.cx}" cy="${rear.cy}" r="4" fill="#DC3B2A" />
      <circle cx="${front.cx}" cy="${front.cy}" r="${front.outerRadius}" fill="none" stroke="#22D3EE" stroke-width="2" />
      <circle cx="${front.cx}" cy="${front.cy}" r="${front.spinRadius}" fill="none" stroke="#DC3B2A" stroke-width="2.5" />
      <circle cx="${front.cx}" cy="${front.cy}" r="4" fill="#DC3B2A" />
      <circle cx="${headlight.x}" cy="${headlight.y}" r="10" fill="none" stroke="#FACC15" stroke-width="3" />
      <circle cx="${taillight.x}" cy="${taillight.y}" r="10" fill="none" stroke="#F43F5E" stroke-width="3" />
    </svg>`

    await sharp(Buffer.from(svg))
      .composite([
        { input: trimmedBuf, top: 0, left: 0 },
        { input: Buffer.from(overlaySvg), top: 0, left: 0 },
      ])
      .png()
      .toFile(DEBUG_PATH)
  }

  const carStats = await fs.stat(OUT_CAR)
  const pct = (val, max) => `${((val / max) * 100).toFixed(2)}%`

  console.log(
    JSON.stringify(
      {
        car: { width: cw, height: ch, sizeKB: +(carStats.size / 1024).toFixed(1) },
        rearWheel: {
          left: pct(rear.cx - rear.spinRadius, cw),
          top: pct(rear.cy - rear.spinRadius, ch),
          width: pct(rear.spinRadius * 2, cw),
          outerDiameterRatioToCarWidth: +((rear.outerRadius * 2) / cw).toFixed(4),
        },
        frontWheel: {
          left: pct(front.cx - front.spinRadius, cw),
          top: pct(front.cy - front.spinRadius, ch),
          width: pct(front.spinRadius * 2, cw),
          outerDiameterRatioToCarWidth: +((front.outerRadius * 2) / cw).toFixed(4),
        },
        headlight: { left: pct(headlight.x, cw), top: pct(headlight.y, ch) },
        taillight: { left: pct(taillight.x, cw), top: pct(taillight.y, ch) },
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
