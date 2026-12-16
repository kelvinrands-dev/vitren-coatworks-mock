import { usePageMeta } from '../../hooks/usePageMeta'
import HeroSection from './HeroSection'
import BeforeAfterProof from './BeforeAfterProof'
import ServicesOverview from './ServicesOverview'
import StudioProcess from './StudioProcess'
import SelectedWork from './SelectedWork'
import ReviewsAndFaq from './ReviewsAndFaq'
import FinalCtaBanner from './FinalCtaBanner'

export default function HomePage() {
  usePageMeta({
    title: 'Vitren Coatworks | Ceramic Coating & Paint Correction in Scottsdale',
    description:
      'Boutique 9H SiO2 ceramic coating, multi-stage paint correction, and studio detailing in Scottsdale, AZ. Carfax-reported warranty and 30-second online quotes.',
    path: '/',
  })

  return (
    <main id="main-content">
      <div className="curtain-stack relative">
        <HeroSection />
        <BeforeAfterProof />
      </div>
      <ServicesOverview />
      <StudioProcess />
      <SelectedWork />
      <ReviewsAndFaq />
      <FinalCtaBanner />
    </main>
  )
}
