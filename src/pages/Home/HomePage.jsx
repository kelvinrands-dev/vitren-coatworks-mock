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
      'Vitren Coatworks is a flagship auto detailing, 9H ceramic coating, and paint correction website concept designed and engineered by Kelvin Ojeamiren (kelvinweb.dev).',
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
