import { useEffect, useState } from 'react'

export function useActiveSection(
  sectionIds,
  { enabled = true, rootMargin = '-20% 0px -55% 0px' } = {},
) {
  const [activeId, setActiveId] = useState(null)
  const idsKey = sectionIds.join(',')

  useEffect(() => {
    if (!enabled || !idsKey) return undefined

    const ids = idsKey.split(',').filter(Boolean)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return undefined

    const intersectingIds = new Set()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingIds.add(entry.target.id)
          } else {
            intersectingIds.delete(entry.target.id)
          }
        }

        const firstVisible = ids.find((id) => intersectingIds.has(id)) ?? null
        setActiveId(firstVisible)
      },
      { rootMargin, threshold: 0 },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [enabled, idsKey, rootMargin])

  return enabled ? activeId : null
}
