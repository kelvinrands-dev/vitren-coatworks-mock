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
      const scrollToTarget = () => {
        const el = document.getElementById(targetId)
        if (!el) return false
        el.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        })
        return true
      }

      if (!scrollToTarget()) {
        const frame = requestAnimationFrame(scrollToTarget)
        return () => cancelAnimationFrame(frame)
      }
      return undefined
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return null
}
