import { ROUTE_META } from '../../data/seo'
import { usePageMeta } from '../../hooks/usePageMeta'
import HeroSection from './HeroSection'
import BeforeAfterProof from './BeforeAfterProof'
import ServicesOverview from './ServicesOverview'
import StudioProcess from './StudioProcess'
import SelectedWork from './SelectedWork'
import ReviewsAndFaq from './ReviewsAndFaq'
import FinalCtaBanner from './FinalCtaBanner'

export default function HomePage() {
  usePageMeta(ROUTE_META['/'])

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
