import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const navEntry = window.performance?.getEntriesByType?.('navigation')?.[0]
    const isReload = navEntry?.type === 'reload'

    if (isReload && pathname === '/' && hash === '#before-after') {
      window.history.replaceState(null, '', pathname)
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return undefined
    }

    if (hash) {
      const targetId = hash.slice(1)
      let frameId = null
      let attempts = 0
      const maxAttempts = 20

      const scrollToTarget = () => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          })
          return
        }

        if (attempts < maxAttempts) {
          attempts += 1
          frameId = requestAnimationFrame(scrollToTarget)
        }
      }

      scrollToTarget()
      return () => {
        if (frameId !== null) cancelAnimationFrame(frameId)
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return null
}
