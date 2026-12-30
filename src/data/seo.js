export const SITE_URL = 'https://vitren.kelvinweb.dev'
export const OG_IMAGE_URL = `${SITE_URL}/images/og-cover.jpg`

export const ROUTE_META = {
  '/': {
    title: 'Vitren Coatworks | Ceramic Coating & Paint Correction in Scottsdale',
    description:
      'Vitren Coatworks is a flagship auto detailing, 9H ceramic coating, and paint correction website concept designed and engineered by Kelvin Ojeamiren (kelvinweb.dev).',
    path: '/',
  },
  '/services': {
    title: 'Services & Pricing | Vitren Coatworks — Scottsdale, AZ',
    description:
      'Compare 2-, 5-, and 7-year 9H ceramic coating tiers, single- and two-stage paint correction, and studio detailing prices by vehicle size in Scottsdale.',
    path: '/services',
  },
  '/work': {
    title: 'Studio Work & Gallery | Vitren Coatworks — Scottsdale, AZ',
    description:
      'Inspect 50/50 paint correction and interior restoration sliders plus completed Scottsdale Porsche, BMW, Ferrari, and luxury SUV studio builds.',
    path: '/work',
  },
  '/quote': {
    title: 'Get a Free Quote | Vitren Coatworks — Scottsdale, AZ',
    description:
      'Build a 30-second ballpark estimate for ceramic coating, paint correction, or full studio detailing scaled to your exact vehicle size in Scottsdale.',
    path: '/quote',
  },
}

export const PRERENDER_ROUTES = Object.keys(ROUTE_META)
