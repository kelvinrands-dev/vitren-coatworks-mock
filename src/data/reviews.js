/**
 * Single source of truth for Vitren Coatworks client reviews.
 * Used by `/` (ReviewsAndFaq).
 */

export const REVIEW_SUMMARY = {
  rating: '4.9',
  reviewCount: '240+',
  source: 'Google Reviews',
  location: 'Scottsdale, AZ',
}

export const CLIENT_REVIEWS = [
  {
    id: 'marcus-h-911-targa',
    author: 'Marcus H.',
    vehicle: '2024 Porsche 911 Targa 4S',
    paint: 'Gentian Blue',
    packageLabel: '2-Stage Correction + 5-Yr Ceramic',
    rating: '5.0',
    quote:
      'Dealer wash swirls under the Arizona sun made my Gentian Blue look hazy. After two-stage correction and 5-year ceramic, the metallic depth looks wetter than delivery day and weekly washes take fifteen minutes.',
  },
  {
    id: 'elena-r-m4-comp',
    author: 'Elena R.',
    vehicle: '2023 BMW M4 Competition',
    paint: 'Black Sapphire',
    packageLabel: '2-Stage Swirl Cut + 5-Yr Armor',
    rating: '5.0',
    quote:
      'Black Sapphire shows every mark. Vitren measured clear-coat thickness before touching a pad, leveled 95% of the cobwebbing, and registered the Carfax warranty the afternoon I picked it up.',
  },
  {
    id: 'david-k-rivian-r1s',
    author: 'David K.',
    vehicle: '2024 Rivian R1S Quad',
    paint: 'Forest Green',
    packageLabel: '1-Stage Gloss + 7-Yr Concierge',
    rating: '5.0',
    quote:
      'Two days in their climate-controlled bay transformed the factory haze into liquid glass. Monsoon dust rinses straight off the paint and wheel faces without scrubbing.',
  },
]
