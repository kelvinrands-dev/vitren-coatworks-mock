import HeroSection from './HeroSection'
import BeforeAfterProof from './BeforeAfterProof'
import ServicesOverview from './ServicesOverview'
import StudioProcess from './StudioProcess'
import SelectedWork from './SelectedWork'
import ReviewsAndFaq from './ReviewsAndFaq'
import FinalCtaBanner from './FinalCtaBanner'

export default function HomePage() {
  return (
    <main id="main-content">
      <div className="curtain-stack relative">
        <HeroSection />
        <BeforeAfterProof />
      </div>
      <div className="curtain-stack relative">
        <ServicesOverview />
        <StudioProcess />
      </div>
      <SelectedWork />
      <ReviewsAndFaq />
      <FinalCtaBanner />
    </main>
  )
}
