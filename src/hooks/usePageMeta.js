import { useEffect } from 'react'

// TODO(deploy): replace https://vitrencoatworks.example with your live domain
export const SITE_URL = 'https://vitrencoatworks.example'

function setMetaContent(selector, content) {
  if (!content) return
  const element = document.querySelector(selector)
  if (element) {
    element.setAttribute('content', content)
  }
}

export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    const canonicalUrl = `${SITE_URL}${normalizedPath}`

    if (title) {
      document.title = title
      setMetaContent('meta[property="og:title"]', title)
      setMetaContent('meta[name="twitter:title"]', title)
    }

    if (description) {
      setMetaContent('meta[name="description"]', description)
      setMetaContent('meta[property="og:description"]', description)
      setMetaContent('meta[name="twitter:description"]', description)
    }

    setMetaContent('meta[property="og:url"]', canonicalUrl)

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl)
    }
  }, [title, description, path])
}
