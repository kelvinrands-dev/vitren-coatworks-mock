import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { VEHICLE_SIZES } from '../../data/services'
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

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Services & Pricing | Vitren Coatworks — Scottsdale, AZ'
    return () => {
      document.title = previousTitle
    }
  }, [])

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
