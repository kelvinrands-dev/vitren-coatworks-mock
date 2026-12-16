import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { VEHICLE_SIZES } from '../../data/services'
import { usePageMeta } from '../../hooks/usePageMeta'
import ServicesHero from './ServicesHero'
import CeramicTiersSection from './CeramicTiersSection'
import CeramicComparisonMatrix from './CeramicComparisonMatrix'
import PaintCorrectionSection from './PaintCorrectionSection'
import StudioDetailSection from './StudioDetailSection'
import ServicesCtaBanner from './ServicesCtaBanner'

const VALID_SIZE_IDS = new Set(VEHICLE_SIZES.map((size) => size.id))

export default function ServicesPage() {
  const [searchParams] = useSearchParams()
  const initialSizeParam = searchParams.get('size')
  const [selectedSize, setSelectedSize] = useState(() =>
    VALID_SIZE_IDS.has(initialSizeParam) ? initialSizeParam : 'sedan',
  )

  usePageMeta({
    title: 'Services & Pricing | Vitren Coatworks — Scottsdale, AZ',
    description:
      'Compare 2-, 5-, and 7-year 9H ceramic coating tiers, single- and two-stage paint correction, and studio detailing prices by vehicle size in Scottsdale.',
    path: '/services',
  })

  return (
    <main id="main-content">
      <ServicesHero
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
      />
      <CeramicTiersSection selectedSize={selectedSize} />
      <CeramicComparisonMatrix />
      <PaintCorrectionSection selectedSize={selectedSize} />
      <StudioDetailSection selectedSize={selectedSize} />
      <ServicesCtaBanner selectedSize={selectedSize} />
    </main>
  )
}
