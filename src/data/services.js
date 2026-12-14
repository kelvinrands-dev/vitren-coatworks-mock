/**
 * Single source of pricing and package truth for Vitren Coatworks.
 * Shared across `/` (ServicesOverview), `/services`, and `/quote`.
 */

export const VEHICLE_SIZES = [
  {
    id: 'sedan',
    label: 'Coupe / Sedan',
    shortLabel: 'Coupe / Sedan',
    multiplier: 1.0,
  },
  {
    id: 'mid-suv',
    label: 'Mid-Size SUV / Crossover',
    shortLabel: 'Mid-Size SUV',
    multiplier: 1.15,
  },
  {
    id: 'large-suv',
    label: 'Large SUV / Truck',
    shortLabel: 'Large SUV / Truck',
    multiplier: 1.3,
  },
]

export const CORE_SERVICES = [
  {
    id: 'ceramic-coating',
    bayCode: 'BAY 01',
    name: 'Ceramic Coating',
    shortName: 'Ceramic Coating',
    basePrice: 899,
    badge: 'Most Requested',
    summary:
      'Multi-year UV & chemical protection, extreme hydrophobicity, and deep mirror gloss built for Arizona sun.',
    specs: [
      { label: 'Hardness', value: '9H SiO2' },
      { label: 'Warranty', value: '2–7 Yr' },
      { label: 'Bay Time', value: '2–3 Days' },
    ],
    image: {
      src: '/images/service-ceramic-coating.webp',
      width: 1200,
      height: 800,
      alt: 'Carmine Red Metallic Mercedes-AMG GT Coupe in the Vitren Coatworks Scottsdale bay with liquid-glass 9H SiO2 mirror sheen and dense hydrophobic water droplets across the hood and fenders',
    },
    tiers: [
      {
        id: 'ceramic-2yr',
        name: '2-Year Entry Shield',
        basePrice: 899,
        warranty: '2 Years',
        bayTime: '1–2 Days',
        coatingSpec: '1 Layer 9H SiO2',
        bestFor: 'Daily drivers & leased vehicles seeking effortless washes.',
        coverage: ['Painted Surfaces', 'Single-Stage Prep Wash', 'Carfax Entry'],
      },
      {
        id: 'ceramic-5yr',
        name: '5-Year Flagship Armor',
        basePrice: 1399,
        warranty: '5 Years',
        bayTime: '2–3 Days',
        coatingSpec: '2 Layers 9H SiO2 + Top Coat',
        bestFor: 'Scottsdale daily exotics & SUVs parked under high-UV sun.',
        recommended: true,
        coverage: [
          'Paint + Trim',
          'Wheel Faces',
          'Windshield Glass',
          'Carfax-Reported Warranty',
        ],
      },
      {
        id: 'ceramic-7yr',
        name: '7-Year Concierge Package',
        basePrice: 1899,
        warranty: '7 Years',
        bayTime: '3–4 Days',
        coatingSpec: 'Multi-Layer 9H SiO2 + Wheels-Off',
        bestFor: 'Collector & flagship builds requiring full wheels-off protection.',
        coverage: [
          'Full Paint + Trim',
          'Wheels Off + Calipers',
          'All Exterior Glass',
          'Annual Top-Up Check',
          'Carfax-Reported Warranty',
        ],
      },
    ],
  },
  {
    id: 'paint-correction',
    bayCode: 'BAY 02',
    name: 'Paint Correction',
    shortName: 'Paint Correction',
    basePrice: 549,
    badge: null,
    summary:
      'Single and two-stage machine polishing to level swirls, oxidation, and wash haze—restoring true depth.',
    specs: [
      { label: 'Swirl Cut', value: 'Up to 95%' },
      { label: 'Process', value: '1–2 Stage' },
      { label: 'Bay Time', value: '1–2 Days' },
    ],
    image: {
      src: '/images/service-paint-correction.webp',
      width: 1200,
      height: 800,
      alt: 'Jet Black BMW M4 Competition undergoing 50/50 paint correction in the Scottsdale bay with precision masking tape, studio inspection tripod light, and cordless dual-action polisher on a rolling cart',
    },
    tiers: [
      {
        id: 'correction-1stage',
        name: '1-Stage Gloss Enhancement',
        basePrice: 549,
        defectRemoval: '60–75%',
        bayTime: '1 Day',
        bestFor: 'Newer clear coats with light wash marring or dealership swirls.',
        description:
          'Single-stage machine polish to clear light wash marring and restore showroom clarity.',
        included: [
          'Iron & clay bar decontamination',
          'Ultrasonic paint-depth gauge audit',
          'Single-stage DA machine polish',
          'IPA panel wipe & SiO2 sealant',
        ],
      },
      {
        id: 'correction-2stage',
        name: '2-Stage Full Correction',
        basePrice: 949,
        defectRemoval: '85–95%',
        bayTime: '2 Days',
        bestFor: 'Dark finishes, etched water spots, and deeper clear-coat haze.',
        recommended: true,
        description:
          'Heavy compound cut followed by jeweling polish for deep swirl, haze, and oxidation removal.',
        included: [
          'Full decontamination & panel-by-panel depth map',
          'Heavy microfiber/foam cutting pass',
          'Fine jeweling polish under high-CRI lights',
          'IPA panel wipe ready for ceramic bonding',
        ],
      },
    ],
  },
  {
    id: 'studio-detail',
    bayCode: 'BAY 03',
    name: 'Full Studio Detail',
    shortName: 'Full Studio Detail',
    basePrice: 279,
    badge: null,
    summary:
      'Deep steam and matte leather care, hand wash with iron decontamination, and engine bay & trim dressing.',
    specs: [
      { label: 'Wash Prep', value: 'pH-Neutral' },
      { label: 'Cabin', value: 'Dry Vapor' },
      { label: 'Bay Time', value: '6–8 Hrs' },
    ],
    image: {
      src: '/images/service-studio-detail.webp',
      width: 1200,
      height: 800,
      alt: 'Dark metallic Bentley Continental GTC Convertible in the Scottsdale studio bay with roof stowed revealing restored factory-matte Cognac quilted leather interior, dressed wheels, and detailing cart',
    },
    tiers: [
      {
        id: 'detail-studio',
        name: 'Full Studio Detail',
        basePrice: 279,
        bayTime: '6–8 Hrs',
        bestFor: 'Routine seasonal reset for daily drivers and luxury SUVs.',
        description:
          'pH-neutral hand wash, iron decontamination, dry-vapor cabin steam, matte leather conditioning, and engine bay dress.',
        included: [
          'pH-neutral foam bath & iron fallout removal',
          'Wheel barrels, calipers & tire satin dress',
          'Dry-vapor steam & factory-matte leather care',
          'Engine bay degrease & non-greasy trim dress',
        ],
      },
      {
        id: 'detail-concours',
        name: 'Concours Reset Detail',
        basePrice: 449,
        bayTime: '1–2 Days',
        bestFor: 'Pre-sale preparation, recent acquisitions, or neglected cabins.',
        description:
          'Extended multi-hour interior extraction, Alcantara restoration, tight-crevice decontamination, and SiO2 spray sealant.',
        included: [
          'Full Studio Detail exterior & clay bar prep',
          'Hot-water carpet & upholstery extraction',
          'Alcantara & perforated leather deep clean',
          '6-month SiO2 hydrophobic spray sealant',
        ],
      },
    ],
  },
]

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function getVehicleSize(sizeId = 'sedan') {
  return (
    VEHICLE_SIZES.find((size) => size.id === sizeId) ?? VEHICLE_SIZES[0]
  )
}

export function getAdjustedPrice(basePrice, sizeId = 'sedan') {
  const { multiplier } = getVehicleSize(sizeId)
  if (multiplier === 1) return basePrice
  return Math.round((basePrice * multiplier) / 5) * 5
}

export function formatCurrency(amount) {
  return currencyFormatter.format(amount)
}

export function calculateEstimateRange(serviceIds = [], sizeId = 'sedan') {
  if (!Array.isArray(serviceIds) || serviceIds.length === 0) {
    return { min: 0, max: 0 }
  }

  let min = 0
  let max = 0

  for (const serviceId of serviceIds) {
    const service = CORE_SERVICES.find((item) => item.id === serviceId)
    if (!service || !service.tiers?.length) continue

    const tierPrices = service.tiers.map((tier) =>
      getAdjustedPrice(tier.basePrice, sizeId)
    )
    min += Math.min(...tierPrices)
    max += Math.max(...tierPrices)
  }

  return { min, max }
}

export const CERAMIC_COMPARISON_ROWS = [
  {
    id: 'lifespan',
    metric: 'Lifespan',
    unprotected: 'None — degrades daily',
    wax: '4–8 weeks in AZ heat',
    ceramic: '2–7 years (warranted)',
  },
  {
    id: 'uv',
    metric: 'UV & Sun Protection',
    unprotected: 'Zero — clear coat oxidizes',
    wax: 'Minimal — melts above 140°F',
    ceramic: 'High-UV 9H SiO2 glass shield',
  },
  {
    id: 'hydrophobicity',
    metric: 'Water Beading / Hydrophobicity',
    unprotected: 'Flat sheeting & mineral spotting',
    wax: 'Short-lived surface beading',
    ceramic: 'Extreme 110°+ contact angle',
  },
  {
    id: 'wash-time',
    metric: 'Maintenance Wash Time',
    unprotected: '45–60 min — grime bonds',
    wax: '35–45 min — frequent re-wax',
    ceramic: '15–20 min — self-cleaning rinse',
  },
]

export const DETAIL_CHECKLISTS = {
  exterior: [
    'pH-neutral snow foam pre-soak & two-bucket hand wash',
    'Chemical iron fallout & tar decontamination',
    'Wheel barrels, brake calipers & lug recesses deep-cleaned',
    'Door jambs, fuel door & trunk seals hand-wiped',
    'Engine bay low-pressure rinse & satin OEM dressing',
    'Satin non-sling tire & exterior trim UV conditioning',
  ],
  interior: [
    '212°F dry-vapor steam sanitization of vents & console',
    'pH-balanced matte leather cleanse & natural conditioner',
    'Alcantara & suede brushed with dedicated soft media',
    'Precision crevice blow-out & streak-free glass polish',
    'Carpet & floor mat agitation with targeted stain lift',
    'Zero silicone, zero greasy dashboard shine',
  ],
}

export function buildQuoteUrl({ service, tier, size } = {}) {
  const params = new URLSearchParams()
  if (service) params.set('service', service)
  if (tier) params.set('tier', tier)
  if (size) params.set('size', size)
  const query = params.toString()
  return query ? `/quote?${query}` : '/quote'
}

export const QUOTE_TIMEFRAMES = [
  { id: 'this-week', label: 'This Week', note: 'Next open bay' },
  { id: 'next-2-weeks', label: 'Next 2 Weeks', note: 'Flexible drop-off' },
  { id: 'this-month', label: 'This Month', note: 'Planning ahead' },
  { id: 'flexible', label: 'Flexible / Researching', note: 'No rush' },
]

export function findTierById(tierId) {
  if (!tierId) return null
  for (const service of CORE_SERVICES) {
    const tier = service.tiers?.find((item) => item.id === tierId)
    if (tier) return { service, tier }
  }
  return null
}

export function calculateQuoteEstimate({
  selectedServices = [],
  selectedTiers = {},
  sizeId = 'sedan',
  recommendMode = false,
} = {}) {
  if (recommendMode) {
    return {
      mode: 'recommend',
      min: 0,
      max: 0,
      isExact: false,
      lineItems: [],
      estimatedBayTime: 'Confirmed on inspection',
    }
  }

  const selectedSet = new Set(selectedServices)
  const lineItems = []
  let min = 0
  let max = 0

  for (const service of CORE_SERVICES) {
    if (!selectedSet.has(service.id) || !service.tiers?.length) continue

    const chosenTierId = selectedTiers[service.id]
    const chosenTier = chosenTierId
      ? service.tiers.find((item) => item.id === chosenTierId)
      : null

    if (chosenTier) {
      const price = getAdjustedPrice(chosenTier.basePrice, sizeId)
      min += price
      max += price
      lineItems.push({
        serviceId: service.id,
        serviceName: service.name,
        tierId: chosenTier.id,
        tierName: chosenTier.name,
        label: `${service.name} · ${chosenTier.name}`,
        min: price,
        max: price,
        isExact: true,
        bayTime: chosenTier.bayTime,
      })
    } else {
      const tierPrices = service.tiers.map((tier) =>
        getAdjustedPrice(tier.basePrice, sizeId),
      )
      const serviceMin = Math.min(...tierPrices)
      const serviceMax = Math.max(...tierPrices)
      const serviceBaySpec = service.specs?.find((s) => s.label === 'Bay Time')
      min += serviceMin
      max += serviceMax
      lineItems.push({
        serviceId: service.id,
        serviceName: service.name,
        tierId: null,
        tierName: null,
        label: service.name,
        min: serviceMin,
        max: serviceMax,
        isExact: serviceMin === serviceMax,
        bayTime: serviceBaySpec?.value ?? '1–2 Days',
      })
    }
  }

  let estimatedBayTime = '—'
  if (lineItems.length === 1) {
    estimatedBayTime = lineItems[0].bayTime
  } else if (lineItems.length > 1) {
    const includesCeramic = selectedSet.has('ceramic-coating')
    estimatedBayTime = includesCeramic ? '2–4 Days' : '1–3 Days'
  }

  return {
    mode: lineItems.length > 0 ? 'estimate' : 'empty',
    min,
    max,
    isExact: lineItems.length > 0 && min === max,
    lineItems,
    estimatedBayTime,
  }
}
