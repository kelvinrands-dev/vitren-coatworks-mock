import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { PRERENDER_ROUTES, ROUTE_META, SITE_URL } from '../src/data/seo.js'

const ROOT = process.cwd()
const DIST_DIR = path.join(ROOT, 'dist')
const SSR_DIR = path.join(ROOT, 'dist-ssr')

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function replaceMetaTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Prerender template missing expected tag for: ${regex}`)
  }
  return html.replace(regex, replacement)
}

function applyRouteMeta(template, meta) {
  const canonicalUrl = `${SITE_URL}${meta.path}`
  const safeTitle = escapeHtml(meta.title)
  const safeDescription = escapeHtml(meta.description)

  let html = template
  html = replaceMetaTag(html, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
  html = replaceMetaTag(
    html,
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  )
  html = replaceMetaTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDescription}" />`,
  )
  html = replaceMetaTag(
    html,
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`,
  )
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`,
  )
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDescription}" />`,
  )
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
  )
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDescription}" />`,
  )

  return html
}

async function prerender() {
  const templatePath = path.join(DIST_DIR, 'index.html')
  const template = await fs.readFile(templatePath, 'utf-8')

  const serverEntryPath = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href
  const { render } = await import(serverEntryPath)

  for (const route of PRERENDER_ROUTES) {
    const meta = ROUTE_META[route]
    const rawHtml = render(route)
    const appHtml = rawHtml.replace(/^(?:<link rel="preload"[^>]*\/>)+/, '')
    const withMeta = applyRouteMeta(template, meta)
    const finalHtml = withMeta.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    )

    if (finalHtml === withMeta) {
      throw new Error('Could not find <div id="root"></div> mount point in dist/index.html')
    }

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.slice(1), 'index.html')

    await fs.mkdir(path.dirname(outPath), { recursive: true })
    await fs.writeFile(outPath, finalHtml, 'utf-8')

    console.log(`Prerendered ${route} -> ${path.relative(ROOT, outPath)}`)
  }

  await fs.rm(SSR_DIR, { recursive: true, force: true })
}

prerender().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
