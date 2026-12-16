import { Fragment } from 'react'

function RatingMedallionSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hb-rim-star" x1="12%" y1="6%" x2="88%" y2="94%">
          <stop offset="0%" stopColor="#f3f5f9" />
          <stop offset="28%" stopColor="#b2bbc9" />
          <stop offset="56%" stopColor="#4f5563" />
          <stop offset="82%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#dce2ec" />
        </linearGradient>
        <radialGradient id="hb-enamel-red" cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#f52227" />
          <stop offset="48%" stopColor="#c90e14" />
          <stop offset="100%" stopColor="#690609" />
        </radialGradient>
        <linearGradient id="hb-silver-face" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#dce1ea" />
          <stop offset="100%" stopColor="#a7b0bf" />
        </linearGradient>
        <linearGradient id="hb-glass-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <clipPath id="hb-star-core-clip">
          <polygon points="32,9.2 40.6,22.1 55.6,26.3 46,38.5 46.6,54.1 32,48.7 17.4,54.1 18,38.5 8.4,26.3 23.4,22.1" />
        </clipPath>
      </defs>

      {/* Machined outer titanium bevel star */}
      <polygon
        points="32,3.5 42.6,19.4 61,24.6 49.1,39.6 49.9,58.7 32,52 14.1,58.7 14.9,39.6 3,24.6 21.4,19.4"
        fill="url(#hb-rim-star)"
      />
      {/* Recessed dark undercut */}
      <polygon
        points="32,7.8 41.1,21.5 56.9,25.9 46.7,38.8 47.4,55.2 32,49.5 16.6,55.2 17.3,38.8 7.1,25.9 22.9,21.5"
        fill="#14151a"
      />
      {/* Racing-Red enamel face */}
      <polygon
        points="32,9.2 40.6,22.1 55.6,26.3 46,38.5 46.6,54.1 32,48.7 17.4,54.1 18,38.5 8.4,26.3 23.4,22.1"
        fill="url(#hb-enamel-red)"
      />
      {/* Subtle inner glass highlight */}
      <rect
        x="6"
        y="8"
        width="52"
        height="26"
        fill="url(#hb-glass-sheen)"
        clipPath="url(#hb-star-core-clip)"
      />
      <polygon
        points="32,10.4 40.2,22.7 54.4,26.7 45.3,38.3 45.9,53.1 32,48 18.1,53.1 18.7,38.3 9.6,26.7 23.8,22.7"
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="0.85"
      />

      {/* Embossed 4.9 numeral */}
      <text
        x="32"
        y="40.7"
        textAnchor="middle"
        fontFamily="Archivo, ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="15.5"
        letterSpacing="-0.5"
        fill="rgba(24,4,6,0.68)"
      >
        4.9
      </text>
      <text
        x="32"
        y="39.5"
        textAnchor="middle"
        fontFamily="Archivo, ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="15.5"
        letterSpacing="-0.5"
        fill="url(#hb-silver-face)"
      >
        4.9
      </text>
    </svg>
  )
}

function CeramicHexSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hb-rim-hex" x1="10%" y1="5%" x2="90%" y2="95%">
          <stop offset="0%" stopColor="#f2f4f8" />
          <stop offset="30%" stopColor="#aab3c2" />
          <stop offset="58%" stopColor="#4c5260" />
          <stop offset="85%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#d9dfe9" />
        </linearGradient>
        <linearGradient id="hb-core-hex" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#3e434f" />
          <stop offset="48%" stopColor="#23262f" />
          <stop offset="100%" stopColor="#14161b" />
        </linearGradient>
        <linearGradient id="hb-silver-hex" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8f9fc" />
          <stop offset="55%" stopColor="#cfd6e2" />
          <stop offset="100%" stopColor="#8992a3" />
        </linearGradient>
      </defs>

      {/* Beveled outer titanium hexagon */}
      <polygon
        points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
        fill="url(#hb-rim-hex)"
      />
      {/* Recessed dark gunmetal bevel channel */}
      <polygon
        points="32,6.5 54,19.2 54,44.8 32,57.5 10,44.8 10,19.2"
        fill="#13151a"
      />
      {/* Anodized gunmetal core */}
      <polygon
        points="32,8 52.6,19.9 52.6,44.1 32,56 11.4,44.1 11.4,19.9"
        fill="url(#hb-core-hex)"
      />
      {/* Inner machined chamfer line */}
      <polygon
        points="32,11.5 49.6,21.7 49.6,42.3 32,52.5 14.4,42.3 14.4,21.7"
        fill="none"
        stroke="rgba(226,232,242,0.24)"
        strokeWidth="1"
      />

      {/* Embossed 9H mark */}
      <text
        x="32"
        y="39.8"
        textAnchor="middle"
        fontFamily="Archivo, ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="18.5"
        letterSpacing="-0.4"
        fill="rgba(8,9,12,0.85)"
      >
        9H
      </text>
      <text
        x="32"
        y="38.5"
        textAnchor="middle"
        fontFamily="Archivo, ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="18.5"
        letterSpacing="-0.4"
        fill="url(#hb-silver-hex)"
      >
        9H
      </text>
    </svg>
  )
}

function CarfaxCrestSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hb-rim-crest" x1="12%" y1="4%" x2="88%" y2="94%">
          <stop offset="0%" stopColor="#f1f4f9" />
          <stop offset="30%" stopColor="#adb6c5" />
          <stop offset="56%" stopColor="#4c525f" />
          <stop offset="85%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#d8dee8" />
        </linearGradient>
        <linearGradient id="hb-core-crest" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#3c404b" />
          <stop offset="50%" stopColor="#21242c" />
          <stop offset="100%" stopColor="#14161b" />
        </linearGradient>
        <linearGradient id="hb-silver-crest" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#cfd6e2" />
          <stop offset="100%" stopColor="#8d96a7" />
        </linearGradient>
      </defs>

      {/* Outer machined titanium crest */}
      <path
        d="M32 4 L54 11.5 V31.5 C54 45.5 44.2 54.8 32 60 C19.8 54.8 10 45.5 10 31.5 V11.5 Z"
        fill="url(#hb-rim-crest)"
      />
      {/* Recessed dark undercut */}
      <path
        d="M32 7.2 L51 13.7 V31.2 C51 43.4 42.5 51.7 32 56.4 C21.5 51.7 13 43.4 13 31.2 V13.7 Z"
        fill="#13151a"
      />
      {/* Dark gunmetal shield core */}
      <path
        d="M32 8.4 L49.8 14.5 V31 C49.8 42.5 41.7 50.4 32 54.9 C22.3 50.4 14.2 42.5 14.2 31 V14.5 Z"
        fill="url(#hb-core-crest)"
      />
      {/* Inner hairline accent */}
      <path
        d="M32 11.6 L46.8 16.7 V30.8 C46.8 40.7 40 47.4 32 51.3 C24 47.4 17.2 40.7 17.2 30.8 V16.7 Z"
        fill="none"
        stroke="rgba(226,232,242,0.22)"
        strokeWidth="1"
      />

      {/* Embossed verification check */}
      <path
        d="M22.2 33 L28.8 39.5 L42.4 24.8"
        fill="none"
        stroke="rgba(8,9,12,0.82)"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(0 1.4)"
      />
      <path
        d="M22.2 33 L28.8 39.5 L42.4 24.8"
        fill="none"
        stroke="url(#hb-silver-crest)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ClimateSquircleSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hb-rim-sq" x1="8%" y1="6%" x2="92%" y2="94%">
          <stop offset="0%" stopColor="#f2f4f8" />
          <stop offset="28%" stopColor="#aeb7c6" />
          <stop offset="56%" stopColor="#4f5563" />
          <stop offset="84%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#dae0ea" />
        </linearGradient>
        <linearGradient id="hb-core-sq" x1="14%" y1="8%" x2="86%" y2="92%">
          <stop offset="0%" stopColor="#3e424d" />
          <stop offset="52%" stopColor="#23262e" />
          <stop offset="100%" stopColor="#14161b" />
        </linearGradient>
        <linearGradient id="hb-silver-sq" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#d1d7e3" />
          <stop offset="100%" stopColor="#8a93a4" />
        </linearGradient>
      </defs>

      {/* Machined outer titanium squircle */}
      <rect x="6" y="6" width="52" height="52" rx="14" fill="url(#hb-rim-sq)" />
      {/* Recessed dark undercut */}
      <rect x="8.8" y="8.8" width="46.4" height="46.4" rx="11.5" fill="#13151a" />
      {/* Dark gunmetal anodized core */}
      <rect x="10" y="10" width="44" height="44" rx="10.5" fill="url(#hb-core-sq)" />
      {/* Inner specular bevel */}
      <rect
        x="10.6"
        y="10.6"
        width="42.8"
        height="42.8"
        rx="10"
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="0.9"
      />

      {/* Precision calibrated dial ring */}
      <path
        d="M20.5 42.5 A15.5 15.5 0 1 1 43.5 42.5"
        fill="none"
        stroke="rgba(8,9,12,0.8)"
        strokeWidth="2.5"
        strokeLinecap="round"
        transform="translate(0 1)"
      />
      <path
        d="M20.5 42.5 A15.5 15.5 0 1 1 43.5 42.5"
        fill="none"
        stroke="url(#hb-silver-sq)"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Embossed hydrophobic drop / sealed cure icon */}
      <path
        d="M32 20.5 C32 20.5 24.4 29.6 24.4 35.1 A7.6 7.6 0 0 0 39.6 35.1 C39.6 29.6 32 20.5 32 20.5 Z"
        fill="rgba(8,9,12,0.84)"
        transform="translate(0 1.2)"
      />
      <path
        d="M32 20.5 C32 20.5 24.4 29.6 24.4 35.1 A7.6 7.6 0 0 0 39.6 35.1 C39.6 29.6 32 20.5 32 20.5 Z"
        fill="url(#hb-silver-sq)"
      />
      {/* Subtle metallic highlight arc inside drop */}
      <path
        d="M28.6 34.8 A4.2 4.2 0 0 0 31.6 38.6"
        fill="none"
        stroke="rgba(26,28,34,0.38)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

const HERO_BADGES = [
  {
    id: 'rating',
    title: '4.9★ Google Rating',
    detail: '240+ Verified Reviews',
    Badge: RatingMedallionSvg,
  },
  {
    id: 'ceramic',
    title: '9H SiO2 Ceramic',
    detail: 'Certified Installer',
    Badge: CeramicHexSvg,
  },
  {
    id: 'carfax',
    title: 'Carfax Reported',
    detail: 'Documented Warranty',
    Badge: CarfaxCrestSvg,
  },
  {
    id: 'climate',
    title: 'Climate Studio',
    detail: 'Dust-Free Curing Bay',
    Badge: ClimateSquircleSvg,
  },
]

export default function HeroBadges() {
  return (
    <ul
      aria-label="Studio credentials"
      className="hero-rise-3 relative z-20 order-3 mt-3 grid grid-cols-2 gap-x-4 gap-y-3.5 sm:mt-4 sm:gap-y-4 md:mx-auto md:mt-6 md:w-full md:max-w-[540px] md:gap-x-8 md:gap-y-6 md:border-t md:border-white/10 md:pt-6 lg:mx-0 lg:mt-0 lg:flex lg:max-w-none lg:items-center lg:justify-between lg:gap-4 lg:pt-3 xl:pt-4"
    >
      {HERO_BADGES.map(({ id, title, detail, Badge }, index) => (
        <Fragment key={id}>
          <li className="badge-lift flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-3.5 lg:text-left">
            <div className="badge-emblem-shadow h-[50px] w-[50px] shrink-0 lg:h-[48px] lg:w-[48px]">
              <Badge />
            </div>
            <div className="mt-2 flex min-w-0 flex-col lg:mt-0">
              <span className="font-display text-[13px] leading-tight font-bold tracking-[-0.015em] text-ink-light tabular-nums lg:text-[14.5px]">
                {title}
              </span>
              <span className="mt-0.5 text-[11px] leading-snug text-[#9ea4b0] lg:text-xs">
                {detail}
              </span>
            </div>
          </li>
          {index < HERO_BADGES.length - 1 && (
            <li
              role="presentation"
              aria-hidden="true"
              className="hidden h-9 w-px shrink-0 bg-white/10 lg:block"
            />
          )}
        </Fragment>
      ))}
    </ul>
  )
}
