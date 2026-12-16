import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import QuoteDemoModal from '../../components/ui/QuoteDemoModal'
import { usePageMeta } from '../../hooks/usePageMeta'
import {
  CORE_SERVICES,
  QUOTE_TIMEFRAMES,
  VEHICLE_SIZES,
  calculateQuoteEstimate,
  findTierById,
  formatCurrency,
  getVehicleSize,
} from '../../data/services'
import QuoteEstimatePanel, {
  DesktopFloatingEstimateBar,
  MobileEstimateStrip,
} from './QuoteEstimatePanel'
import QuoteEstimatorForm from './QuoteEstimatorForm'
import QuoteHero from './QuoteHero'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function parseInitialParams(searchParams) {
  const sizeParam = searchParams.get('size')
  const serviceParam = searchParams.get('service')
  const tierParam = searchParams.get('tier')

  const validSize = VEHICLE_SIZES.some((item) => item.id === sizeParam)
    ? sizeParam
    : 'sedan'

  const matchedTier = tierParam ? findTierById(tierParam) : null
  const validService = CORE_SERVICES.find((item) => item.id === serviceParam)

  let initialServices = []
  let initialTiers = {}
  const summaryParts = []

  if (matchedTier) {
    initialServices = [matchedTier.service.id]
    initialTiers = { [matchedTier.service.id]: matchedTier.tier.id }
    summaryParts.push(matchedTier.tier.name)
  } else if (validService) {
    initialServices = [validService.id]
    summaryParts.push(validService.name)
  }

  if (sizeParam && VEHICLE_SIZES.some((item) => item.id === sizeParam)) {
    summaryParts.push(getVehicleSize(validSize).shortLabel)
  }

  return {
    sizeId: validSize,
    services: initialServices,
    tiers: initialTiers,
    handoffSummary: summaryParts.length > 0 ? summaryParts.join(' · ') : null,
  }
}

export default function QuotePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramKey = searchParams.toString()

  const initialFromUrl = useMemo(
    () => parseInitialParams(new URLSearchParams(paramKey)),
    [paramKey],
  )

  const [prevParamKey, setPrevParamKey] = useState(paramKey)
  const [selectedSize, setSelectedSize] = useState(initialFromUrl.sizeId)
  const [selectedServices, setSelectedServices] = useState(
    initialFromUrl.services,
  )
  const [selectedTiers, setSelectedTiers] = useState(initialFromUrl.tiers)
  const [recommendMode, setRecommendMode] = useState(false)
  const [handoffSummary, setHandoffSummary] = useState(
    initialFromUrl.handoffSummary,
  )

  if (prevParamKey !== paramKey) {
    setPrevParamKey(paramKey)
    setSelectedSize(initialFromUrl.sizeId)
    setSelectedServices(initialFromUrl.services)
    setSelectedTiers(initialFromUrl.tiers)
    setRecommendMode(false)
    setHandoffSummary(initialFromUrl.handoffSummary)
  }

  const [vehicleModel, setVehicleModel] = useState('')
  const [timeframe, setTimeframe] = useState('next-2-weeks')
  const [notes, setNotes] = useState('')
  const [contact, setContact] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [errors, setErrors] = useState({})
  const [submission, setSubmission] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [showDesktopBar, setShowDesktopBar] = useState(false)
  const estimatePanelRef = useRef(null)

  usePageMeta({
    title: 'Get a Free Quote | Vitren Coatworks — Scottsdale, AZ',
    description:
      'Build a 30-second ballpark estimate for ceramic coating, paint correction, or full studio detailing scaled to your exact vehicle size in Scottsdale.',
    path: '/quote',
  })

  useEffect(() => {
    const target = estimatePanelRef.current
    if (!target) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowDesktopBar(
          !entry.isIntersecting && entry.boundingClientRect.bottom <= 65,
        )
      },
      {
        threshold: 0,
        rootMargin: '-65px 0px 0px 0px',
      },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])


  const estimate = useMemo(
    () =>
      calculateQuoteEstimate({
        selectedServices,
        selectedTiers,
        sizeId: selectedSize,
        recommendMode,
      }),
    [selectedServices, selectedTiers, selectedSize, recommendMode],
  )

  const handleResetHandoff = () => {
    setSelectedSize('sedan')
    setSelectedServices([])
    setSelectedTiers({})
    setRecommendMode(false)
    setHandoffSummary(null)
    if (paramKey) {
      setSearchParams({}, { replace: true })
    }
  }

  const handleToggleService = (serviceId) => {
    setRecommendMode(false)
    setErrors((prev) => ({ ...prev, services: undefined }))
    setSelectedServices((prev) => {
      if (prev.includes(serviceId)) {
        return prev.filter((id) => id !== serviceId)
      }
      return [...prev, serviceId]
    })
  }

  const handleSelectTier = (serviceId, tierId) => {
    setRecommendMode(false)
    setSelectedTiers((prev) => {
      const next = { ...prev }
      if (!tierId) {
        delete next[serviceId]
      } else {
        next[serviceId] = tierId
      }
      return next
    })
  }

  const handleToggleRecommendMode = () => {
    setErrors((prev) => ({ ...prev, services: undefined }))
    setRecommendMode((prev) => {
      const next = !prev
      if (next) {
        setSelectedServices([])
      }
      return next
    })
  }

  const handleContactChange = (field, value) => {
    setContact((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const quickActionState = useMemo(() => {
    const hasVehicle = vehicleModel.trim().length > 0
    const hasServices = recommendMode || selectedServices.length > 0
    const hasName = contact.name.trim().length > 0
    const hasEmail = EMAIL_PATTERN.test(contact.email.trim())
    const hasPhone = contact.phone.replace(/\D/g, '').length >= 7

    const isReady = hasVehicle && hasServices && hasName && hasEmail && hasPhone
    const nextTargetId = !hasVehicle
      ? 'quote-vehicle-model'
      : !hasServices
        ? 'quote-services-group'
        : !hasName
          ? 'quote-name'
          : !hasEmail
            ? 'quote-email'
            : 'quote-phone'

    if (isReady) {
      return {
        isReady: true,
        nextTargetId: null,
        desktopLabel: 'Submit Quote',
        mobileLabel: 'Submit',
      }
    }

    if (hasVehicle && hasServices) {
      return {
        isReady: false,
        nextTargetId,
        desktopLabel: 'Continue to Contact',
        mobileLabel: 'Contact',
      }
    }

    return {
      isReady: false,
      nextTargetId,
      desktopLabel: 'Continue Quote',
      mobileLabel: 'Continue',
    }
  }, [vehicleModel, recommendMode, selectedServices.length, contact])

  const submitValidatedQuote = () => {
    const activeSize = getVehicleSize(selectedSize)
    const activeTimeframe =
      QUOTE_TIMEFRAMES.find((item) => item.id === timeframe) ??
      QUOTE_TIMEFRAMES[0]

    const estimateDisplay =
      estimate.mode === 'recommend'
        ? 'Custom Inspection Quote'
        : estimate.isExact
          ? formatCurrency(estimate.min)
          : `${formatCurrency(estimate.min)} – ${formatCurrency(estimate.max)}`

    const scopeSummary =
      estimate.mode === 'recommend'
        ? 'Studio Recommendation Requested (High-CRI Bay Audit)'
        : estimate.lineItems.map((item) => item.label).join(' + ')

    setSubmission({
      vehicleModel: vehicleModel.trim(),
      sizeLabel: activeSize.label,
      scopeSummary,
      estimateDisplay,
      timeframeLabel: activeTimeframe.label,
      notes: notes.trim(),
      name: contact.name.trim(),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
    })
    setModalOpen(true)
  }

  const handleQuickAction = () => {
    if (quickActionState.isReady) {
      submitValidatedQuote()
      return
    }

    const element = document.getElementById(quickActionState.nextTargetId)
    if (!element) return
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    element.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
    if (
      typeof element.focus === 'function' &&
      quickActionState.nextTargetId !== 'quote-services-group'
    ) {
      element.focus({ preventScroll: true })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!vehicleModel.trim()) {
      nextErrors.vehicleModel = 'Enter your vehicle year, make, and model.'
    }
    if (!recommendMode && selectedServices.length === 0) {
      nextErrors.services =
        'Select at least one service or choose “Not Sure — Recommend for Me”.'
    }
    if (!contact.name.trim()) {
      nextErrors.name = 'Enter your name.'
    }
    if (!EMAIL_PATTERN.test(contact.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    const digitCount = contact.phone.replace(/\D/g, '').length
    if (digitCount < 7) {
      nextErrors.phone = 'Enter a valid phone number.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstErrorTarget = nextErrors.vehicleModel
        ? 'quote-vehicle-model'
        : nextErrors.services
          ? 'quote-services-group'
          : nextErrors.name
            ? 'quote-name'
            : nextErrors.email
              ? 'quote-email'
              : 'quote-phone'
      const element = document.getElementById(firstErrorTarget)
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      if (element && typeof element.focus === 'function' && firstErrorTarget !== 'quote-services-group') {
        element.focus({ preventScroll: true })
      }
      return
    }

    submitValidatedQuote()
  }

  return (
    <main id="main-content" className="bg-studio text-ink-dark">
      <QuoteHero
        handoffSummary={handoffSummary}
        onResetHandoff={handleResetHandoff}
      />

      <MobileEstimateStrip
        estimate={estimate}
        sizeId={selectedSize}
        quickAction={quickActionState}
        onQuickAction={handleQuickAction}
      />

      <DesktopFloatingEstimateBar
        visible={showDesktopBar}
        estimate={estimate}
        sizeId={selectedSize}
        vehicleModel={vehicleModel}
        quickAction={quickActionState}
        onQuickAction={handleQuickAction}
      />

      <section
        aria-label="Quote estimator form and live summary"
        className="border-t border-studio-border bg-studio text-ink-dark"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 xl:col-span-8">
              <QuoteEstimatorForm
                selectedSize={selectedSize}
                onSizeChange={setSelectedSize}
                vehicleModel={vehicleModel}
                onVehicleModelChange={(value) => {
                  setVehicleModel(value)
                  setErrors((prev) => ({ ...prev, vehicleModel: undefined }))
                }}
                selectedServices={selectedServices}
                selectedTiers={selectedTiers}
                onToggleService={handleToggleService}
                onSelectTier={handleSelectTier}
                recommendMode={recommendMode}
                onToggleRecommendMode={handleToggleRecommendMode}
                timeframe={timeframe}
                onTimeframeChange={setTimeframe}
                notes={notes}
                onNotesChange={setNotes}
                contact={contact}
                onContactChange={handleContactChange}
                errors={errors}
                onSubmit={handleSubmit}
              />
            </div>

            <div className="lg:col-span-5 xl:col-span-4">
              <QuoteEstimatePanel
                panelRef={estimatePanelRef}
                estimate={estimate}
                sizeId={selectedSize}
                vehicleModel={vehicleModel}
                timeframe={timeframe}
                quickAction={quickActionState}
                onQuickAction={handleQuickAction}
              />
            </div>
          </div>
        </div>
      </section>

      <QuoteDemoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        submission={submission}
      />
    </main>
  )
}
