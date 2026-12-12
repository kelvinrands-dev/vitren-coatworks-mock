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
        coverage: ['Painted Surfaces', 'Single-Stage Prep Wash', 'Carfax Entry'],
      },
      {
        id: 'ceramic-5yr',
        name: '5-Year Flagship Armor',
        basePrice: 1399,
        warranty: '5 Years',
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
        description:
          'Single-stage machine polish to clear light wash marring and restore showroom clarity.',
      },
      {
        id: 'correction-2stage',
        name: '2-Stage Full Correction',
        basePrice: 949,
        defectRemoval: '85–95%',
        recommended: true,
        description:
          'Heavy compound cut followed by jeweling polish for deep swirl, haze, and oxidation removal.',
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
        description:
          'pH-neutral hand wash, iron decontamination, dry-vapor cabin steam, matte leather conditioning, and engine bay dress.',
      },
      {
        id: 'detail-concours',
        name: 'Concours Reset Detail',
        basePrice: 449,
        description:
          'Extended multi-hour interior extraction, Alcantara restoration, tight-crevice decontamination, and SiO2 spray sealant.',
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
