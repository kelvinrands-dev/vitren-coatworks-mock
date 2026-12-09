import HeroSection from './HeroSection'
import BeforeAfterProof from './BeforeAfterProof'
import ServicesOverview from './ServicesOverview'
import StudioProcess from './StudioProcess'
import SelectedWork from './SelectedWork'
import ReviewsAndFaq from './ReviewsAndFaq'
import FinalCtaBanner from './FinalCtaBanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BeforeAfterProof />
      <ServicesOverview />
      <StudioProcess />
      <SelectedWork />
      <ReviewsAndFaq />
      <FinalCtaBanner />
    </>
  )
}
