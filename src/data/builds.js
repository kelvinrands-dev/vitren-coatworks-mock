/**
 * Single source of truth for Vitren Coatworks studio vehicle builds.
 * Shared across `/` (SelectedWork) and `/work` (WorkPage).
 * Categories and vehicleSizeId values align with `src/data/services.js`.
 */

export const STUDIO_BUILDS = [
  {
    id: 'porsche-911-carrera-gts',
    code: 'BUILD 01',
    lane: 1,
    year: 2024,
    vehicle: 'Porsche 911 Carrera GTS',
    paint: 'Chalk',
    category: 'ceramic-coating',
    vehicleSizeId: 'sedan',
    packageLabel: '2-Stage Correction + 5-Yr Ceramic',
    specs: [
      { label: 'Gloss', value: '98 GU' },
      { label: 'Bay Time', value: '3 Days' },
      { label: 'Protection', value: '5-Yr Carfax' },
    ],
    summary:
      'Dealer-installed transport marring leveled via two-stage machine polishing before locking Chalk clear coat under 9H SiO2 armor and wheel-face coating.',
    image: {
      src: '/images/build-porsche-911-carrera.webp',
      width: 900,
      height: 506,
      alt: '2024 Porsche 911 Carrera GTS in Chalk grey inside the Vitren Coatworks Scottsdale curing bay with mirror-gloss 9H ceramic clear coat',
    },
  },
  {
    id: 'ferrari-296-gtb',
    code: 'BUILD 02',
    lane: 1,
    year: 2024,
    vehicle: 'Ferrari 296 GTB',
    paint: 'Rosso Corsa',
    category: 'ceramic-coating',
    vehicleSizeId: 'sedan',
    packageLabel: '7-Yr Concierge SiO2 + Wheels Off',
    specs: [
      { label: 'Gloss', value: '99 GU' },
      { label: 'Bay Time', value: '3 Days' },
      { label: 'Protection', value: '7-Yr Carfax' },
    ],
    summary:
      'Ultrasonic paint-depth mapping across sculpted carbon panels followed by jeweling polish and full wheels-off caliper and barrel ceramic protection.',
    image: {
      src: '/images/build-ferrari-296-gtb.webp',
      width: 900,
      height: 506,
      alt: '2024 Ferrari 296 GTB in Rosso Corsa red reflecting overhead studio softbox panels on liquid-glass ceramic clear coat',
    },
  },
  {
    id: 'mercedes-amg-g63',
    code: 'BUILD 03',
    lane: 1,
    year: 2024,
    vehicle: 'Mercedes-AMG G63',
    paint: 'Obsidian Black Metallic',
    category: 'paint-correction',
    vehicleSizeId: 'large-suv',
    packageLabel: '2-Stage Swirl Cut + 5-Yr Armor',
    specs: [
      { label: 'Gloss', value: '97 GU' },
      { label: 'Bay Time', value: '3 Days' },
      { label: 'Protection', value: '5-Yr Carfax' },
    ],
    summary:
      'Deep rotary and dual-action compound correction across flat Obsidian Black body panels to eliminate brush-wash cobwebbing prior to 5-year SiO2 cure.',
    image: {
      src: '/images/build-amg-g63.webp',
      width: 900,
      height: 506,
      alt: '2024 Mercedes-AMG G63 in Obsidian Black Metallic with swirl-free mirror reflections in the Scottsdale studio bay',
    },
  },
  {
    id: 'bmw-m3-competition',
    code: 'BUILD 04',
    lane: 1,
    year: 2024,
    vehicle: 'BMW M3 Competition',
    paint: 'Isle of Man Green',
    category: 'ceramic-coating',
    vehicleSizeId: 'sedan',
    packageLabel: '1-Stage Gloss + 5-Yr Ceramic',
    specs: [
      { label: 'Gloss', value: '97 GU' },
      { label: 'Bay Time', value: '2 Days' },
      { label: 'Protection', value: '5-Yr Carfax' },
    ],
    summary:
      'Chemical iron decontamination and single-stage refinement to sharpen metallic flake clarity before sealing paint, carbon trim, and windshield glass.',
    image: {
      src: '/images/build-bmw-m3-comp.webp',
      width: 900,
      height: 506,
      alt: '2024 BMW M3 Competition in Isle of Man Green Metallic finished with 9H ceramic coating under high-CRI studio lighting',
    },
  },
  {
    id: 'aston-martin-vantage',
    code: 'BUILD 05',
    lane: 1,
    year: 2024,
    vehicle: 'Aston Martin Vantage',
    paint: 'Buckinghamshire Green',
    category: 'paint-correction',
    vehicleSizeId: 'sedan',
    packageLabel: '2-Stage Correction + 7-Yr SiO2',
    specs: [
      { label: 'Gloss', value: '98 GU' },
      { label: 'Bay Time', value: '3 Days' },
      { label: 'Protection', value: '7-Yr Carfax' },
    ],
    summary:
      'Multi-stage leveling of factory orange-peel haze on long aluminum clamshell surfaces, finished with dual-layer 9H ceramic for Arizona UV resistance.',
    image: {
      src: '/images/build-aston-vantage.webp',
      width: 900,
      height: 506,
      alt: '2024 Aston Martin Vantage in Buckinghamshire Green Metallic showing deep hood reflections inside the Vitren bay',
    },
  },
  {
    id: 'ford-f150-raptor-r',
    code: 'BUILD 06',
    lane: 1,
    year: 2024,
    vehicle: 'Ford F-150 Raptor R',
    paint: 'Avalanche White',
    category: 'studio-detail',
    vehicleSizeId: 'large-suv',
    packageLabel: 'Full Studio Detail + Trim Armor',
    specs: [
      { label: 'Gloss', value: '95 GU' },
      { label: 'Bay Time', value: '1 Day' },
      { label: 'Protection', value: 'Concours Reset' },
    ],
    summary:
      'Desert-dust undercarriage flush, pH-neutral foam bath, dry-vapor cabin restoration, and hydrophobic SiO2 dressing across textured fender flares.',
    image: {
      src: '/images/build-ford-raptor-r.webp',
      width: 900,
      height: 506,
      alt: '2024 Ford F-150 Raptor R in Avalanche White freshly detailed with matte-dressed trim in the Scottsdale bay',
    },
  },
  {
    id: 'lamborghini-huracan-tecnica',
    code: 'BUILD 07',
    lane: 2,
    year: 2024,
    vehicle: 'Lamborghini Huracán Tecnica',
    paint: 'Bianco Icarus Pearl',
    category: 'ceramic-coating',
    vehicleSizeId: 'sedan',
    packageLabel: '7-Yr Concierge SiO2 + Carbon Seal',
    specs: [
      { label: 'Gloss', value: '99 GU' },
      { label: 'Bay Time', value: '3 Days' },
      { label: 'Protection', value: '7-Yr Carfax' },
    ],
    summary:
      'Precision masked correction around exposed carbon intake ducts followed by IR-cured 9H ceramic across pearl paint, forged wheels, and engine-bay louvers.',
    image: {
      src: '/images/build-lambo-huracan.webp',
      width: 900,
      height: 506,
      alt: '2024 Lamborghini Huracan Tecnica in Bianco Icarus pearl white with mirror-gloss 9H ceramic finish in the curing bay',
    },
  },
  {
    id: 'audi-rs6-avant',
    code: 'BUILD 08',
    lane: 2,
    year: 2024,
    vehicle: 'Audi RS6 Avant',
    paint: 'Nardo Grey',
    category: 'paint-correction',
    vehicleSizeId: 'mid-suv',
    packageLabel: '2-Stage Correction + 5-Yr Ceramic',
    specs: [
      { label: 'Gloss', value: '97 GU' },
      { label: 'Bay Time', value: '2 Days' },
      { label: 'Protection', value: '5-Yr Carfax' },
    ],
    summary:
      'Targeted micro-marring removal on high-wear Piano Black pillars and Nardo Grey quarter panels, sealed for effortless pH-neutral maintenance washes.',
    image: {
      src: '/images/build-audi-rs6-avant.webp',
      width: 900,
      height: 506,
      alt: '2024 Audi RS6 Avant in Nardo Grey with carbon optic trim under linear overhead inspection lights',
    },
  },
  {
    id: 'tesla-model-y-performance',
    code: 'BUILD 09',
    lane: 2,
    year: 2024,
    vehicle: 'Tesla Model Y Performance',
    paint: 'Ultra Red',
    category: 'ceramic-coating',
    vehicleSizeId: 'mid-suv',
    packageLabel: '1-Stage Polish + 5-Yr Flagship Armor',
    specs: [
      { label: 'Gloss', value: '96 GU' },
      { label: 'Bay Time', value: '2 Days' },
      { label: 'Protection', value: '5-Yr Carfax' },
    ],
    summary:
      'New-delivery clay decontamination and gloss enhancement to deepen Ultra Red clear coat, paired with full glass and Uberturbine wheel-face ceramic.',
    image: {
      src: '/images/build-tesla-model-y.webp',
      width: 900,
      height: 506,
      alt: '2024 Tesla Model Y Performance in Ultra Red metallic coated in 5-year ceramic armor inside the Vitren bay',
    },
  },
  {
    id: 'range-rover-autobiography',
    code: 'BUILD 10',
    lane: 2,
    year: 2024,
    vehicle: 'Range Rover Autobiography',
    paint: 'Carpathian Grey',
    category: 'studio-detail',
    vehicleSizeId: 'large-suv',
    packageLabel: 'Concours Reset + Matte Leather Care',
    specs: [
      { label: 'Gloss', value: '96 GU' },
      { label: 'Bay Time', value: '1 Day' },
      { label: 'Protection', value: 'Concours Reset' },
    ],
    summary:
      'Full cabin dry-vapor steam, factory-matte semi-aniline leather conditioning, gloss-black roof refinement, and hydrophobic SiO2 exterior lock.',
    image: {
      src: '/images/build-range-rover-auto.webp',
      width: 900,
      height: 506,
      alt: '2024 Range Rover Autobiography in Carpathian Grey with gloss-black floating roof in the Scottsdale studio bay',
    },
  },
  {
    id: 'mclaren-750s-coupe',
    code: 'BUILD 11',
    lane: 2,
    year: 2024,
    vehicle: 'McLaren 750S Coupe',
    paint: 'Papaya Spark',
    category: 'ceramic-coating',
    vehicleSizeId: 'sedan',
    packageLabel: '2-Stage Correction + 7-Yr SiO2',
    specs: [
      { label: 'Gloss', value: '99 GU' },
      { label: 'Bay Time', value: '3 Days' },
      { label: 'Protection', value: '7-Yr Carfax' },
    ],
    summary:
      'Precision dual-stage jeweling on dihedral doors and carbon splitter followed by climate-controlled 48-hour 9H SiO2 glass curing.',
    image: {
      src: '/images/build-mclaren-750s.webp',
      width: 900,
      height: 506,
      alt: '2024 McLaren 750S Coupe in Papaya Spark metallic orange with mirror-gloss clear coat in the curing bay',
    },
  },
  {
    id: 'rivian-r1s-quad',
    code: 'BUILD 12',
    lane: 2,
    year: 2024,
    vehicle: 'Rivian R1S Quad-Motor',
    paint: 'Forest Green',
    category: 'paint-correction',
    vehicleSizeId: 'large-suv',
    packageLabel: '1-Stage Correction + 5-Yr Ceramic',
    specs: [
      { label: 'Gloss', value: '96 GU' },
      { label: 'Bay Time', value: '2 Days' },
      { label: 'Protection', value: '5-Yr Carfax' },
    ],
    summary:
      'Trail-swirl leveling across Forest Green body panels and UV-blocking ceramic protection across perimeter matte cladding and panoramic roof glass.',
    image: {
      src: '/images/build-rivian-r1s.webp',
      width: 900,
      height: 506,
      alt: '2024 Rivian R1S Quad-Motor in Forest Green metallic after paint correction and ceramic coating in Scottsdale',
    },
  },
]

export const LANE_ONE_BUILDS = STUDIO_BUILDS.filter((build) => build.lane === 1)
export const LANE_TWO_BUILDS = STUDIO_BUILDS.filter((build) => build.lane === 2)

export const WORK_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ceramic-coating', label: 'Ceramic Coating' },
  { id: 'paint-correction', label: 'Paint Correction' },
  { id: 'studio-detail', label: 'Interior Restoration' },
]

export const BEFORE_AFTER_CASES = [
  {
    id: 'obsidian-swirl-correction',
    code: 'LAB 01',
    title: '2-Stage Swirl & Haze Correction',
    vehicle: 'Obsidian Black Metallic Clear Coat',
    category: 'paint-correction',
    vehicleSizeId: 'sedan',
    beforeLabel: 'Before · Swirls',
    afterLabel: 'After · 9H SiO2',
    beforeSrc: '/images/work-paint-before.webp',
    afterSrc: '/images/work-paint-after.webp',
    width: 1200,
    height: 675,
    beforeAlt:
      'Close-up of Obsidian Black Metallic hood clear coat covered in circular brush-wash swirl marks and hazy micro-marring under high-CRI inspection lighting',
    afterAlt:
      'Same Obsidian Black Metallic hood after two-stage machine polishing and 9H SiO2 ceramic coating showing sharp mirror reflection with zero swirl scatter',
    metrics: [
      { label: 'Defect Cut', value: '95% Swirls' },
      { label: 'Final Gloss', value: '98 GU' },
      { label: 'Bay Time', value: '2 Days' },
    ],
    summary:
      'Rotary and dual-action leveling removed years of automated car-wash cobwebbing before locking deep jet-black clarity under 9H SiO2 ceramic.',
  },
  {
    id: 'cabin-leather-restoration',
    code: 'LAB 02',
    title: 'Dry-Vapor Cabin & Leather Reset',
    vehicle: 'Semi-Aniline Leather & Carpet',
    category: 'studio-detail',
    vehicleSizeId: 'mid-suv',
    beforeLabel: 'Before · Oil & Dust',
    afterLabel: 'After · OEM Matte',
    beforeSrc: '/images/work-interior-before.webp',
    afterSrc: '/images/work-interior-after.webp',
    width: 1200,
    height: 675,
    beforeAlt:
      'Luxury GT SUV driver cockpit with shiny body-oil glaze on Cognac leather bolsters, desert dust in console seams, and soiled black floor carpet',
    afterAlt:
      'Same driver cockpit after dry-vapor steam extraction and leather conditioning showing rich factory-matte Cognac leather grain and spotless carpet',
    metrics: [
      { label: 'Finish', value: 'OEM Matte' },
      { label: 'Sanitation', value: 'Dry Vapor' },
      { label: 'Bay Time', value: '1 Day' },
    ],
    summary:
      'Low-moisture vapor extraction and pH-balanced leather conditioning stripped shiny body oils and desert grit to restore supple OEM matte texture.',
  },
]
