import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { WORK_CATEGORIES } from '../../data/builds'
import WorkHero from './WorkHero'
import TransformationsSection from './TransformationsSection'
import BuildsGallerySection from './BuildsGallerySection'
import WorkCtaBanner from './WorkCtaBanner'

const VALID_CATEGORY_IDS = new Set(WORK_CATEGORIES.map((cat) => cat.id))

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategory = searchParams.get('category')
  const activeCategory = VALID_CATEGORY_IDS.has(rawCategory) ? rawCategory : 'all'

  const handleSelectCategory = useCallback(
    (categoryId) => {
      if (!VALID_CATEGORY_IDS.has(categoryId) || categoryId === 'all') {
        const next = new URLSearchParams(searchParams)
        next.delete('category')
        setSearchParams(next, { replace: true })
        return
      }
      const next = new URLSearchParams(searchParams)
      next.set('category', categoryId)
      setSearchParams(next, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Studio Work & Gallery | Vitren Coatworks — Scottsdale, AZ'
    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main id="main-content">
      <WorkHero />
      <TransformationsSection />
      <BuildsGallerySection
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />
      <WorkCtaBanner />
    </main>
  )
}
