import { Link } from 'react-router-dom'

const SPEC_ITEMS = [
  {
    label: 'Google Rating',
    value: '4.9★',
    detail: '240+ Verified Reviews',
  },
  {
    label: 'Ceramic Shield',
    value: '9H SiO2',
    detail: 'Certified Installer',
  },
  {
    label: 'Protection',
    value: 'CARFAX',
    detail: 'Reported Warranty',
  },
  {
    label: 'Environment',
    value: 'CLIMATE',
    detail: 'Controlled Studio Bay',
  },
]

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-65px)] flex-col overflow-x-clip border-b border-white/10 bg-[#27282c] text-ink-light lg:h-[calc(100dvh-73px)] lg:min-h-[600px] lg:max-h-[920px]"
    >
      {/* Pure-CSS matte-graphite studio lighting falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 50% 48%, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.015) 42%, rgba(14,15,18,0.36) 100%), linear-gradient(to bottom, transparent 76%, rgba(18,19,23,0.42) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-4 pt-10 pb-5 sm:px-6 sm:pt-12 sm:pb-6 lg:px-8 lg:pt-6 lg:pb-6">
        {/* Copy & CTAs: below car on mobile (order-2), above car on desktop (lg:order-1) */}
        <div className="order-2 mx-auto mt-5 max-w-[760px] text-center sm:mt-6 lg:order-1 lg:mt-0">
          <h1
            id="hero-heading"
            className="hero-rise-1 mx-auto max-w-[20ch] text-balance font-display text-[clamp(1.7rem,4.2vw,3.15rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink-light"
          >
            Ceramic Coating &amp; Paint Correction in Scottsdale.
          </h1>

          <p className="hero-rise-2 mx-auto mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#b8bdc7] sm:text-[15px] lg:mt-3 lg:max-w-[64ch]">
            Restoring factory-beating gloss and locking it in for years under
            Arizona sun.
          </p>

          <div className="hero-rise-2 mt-4 flex flex-col items-stretch justify-center gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:gap-3 lg:mt-4">
            <Link
              to="/quote"
              className="btn-transition btn-racing-hover inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#e61115] px-6 text-sm font-semibold text-ink-light sm:text-[15px]"
            >
              Get a Free Quote
            </Link>
            <a
              href="#before-after"
              className="btn-transition btn-ghost-hover inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/15 bg-[#202126]/85 px-6 text-sm font-medium text-ink-light sm:text-[15px]"
            >
              See Real Results
            </a>
          </div>
        </div>

        {/* Studio vehicle showcase stage: above headline on mobile (order-1), centered on desktop (lg:order-2) */}
        <div className="relative order-1 flex flex-1 flex-col justify-center py-2 sm:py-3 lg:order-2 lg:py-0">
          {/* Monumental embossed brand wordmark behind the car */}
          <p
            aria-hidden="true"
            className="hero-wordmark-in hero-wordmark-embossed pointer-events-none absolute top-1/2 left-1/2 z-0 -translate-x-1/2 -translate-y-[78%] font-display text-[clamp(4.2rem,22vw,14.5rem)] leading-none font-extrabold tracking-[0.06em] whitespace-nowrap uppercase select-none lg:-translate-y-[74%]"
          >
            VITREN
          </p>

          {/* Moving vehicle assembly: car + spinning wheels + gloss sweep + parked lights + dual-layer contact shadow */}
          <div className="hero-car-drive relative z-10 mx-auto w-full max-w-[820px] lg:max-w-[min(860px,calc((100dvh-330px)*2.65))]">
            {/* Main transparent car PNG + synced wheel overlays + ceramic gloss sweep + lights */}
            <div className="relative z-20 aspect-[1161/356] w-full">
              <img
                src="/images/hero-gt3rs.png"
                alt="2024 Porsche 911 GT3 RS in Ice Grey Metallic finished with 9H SiO2 ceramic coating inside the Vitren Coatworks Scottsdale bay"
                width="1161"
                height="356"
                fetchPriority="high"
                decoding="async"
                className="block h-full w-full object-contain select-none"
              />

              {/* Rear wheel spinning in sync with drive-in */}
              <img
                src="/images/hero-wheel-rear.png"
                alt=""
                aria-hidden="true"
                style={{
                  left: '17.05%',
                  top: '51.69%',
                  width: '12.75%',
                }}
                className="hero-wheel-spin pointer-events-none absolute aspect-square select-none"
              />

              {/* Front wheel spinning in sync with drive-in */}
              <img
                src="/images/hero-wheel-front.png"
                alt=""
                aria-hidden="true"
                style={{
                  left: '73.39%',
                  top: '53.37%',
                  width: '12.23%',
                }}
                className="hero-wheel-spin pointer-events-none absolute aspect-square select-none"
              />

              {/* Silhouette-masked 9H ceramic specular gloss sweep */}
              <div
                aria-hidden="true"
                className="hero-ceramic-mask pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
              >
                <div
                  className="hero-ceramic-sheen h-full w-[34%]"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.08) 28%, rgba(240,248,255,0.58) 50%, rgba(255,255,255,0.10) 72%, transparent 100%)',
                  }}
                />
              </div>

              {/* Front Matrix LED headlight: slanted lens housing core */}
              <div
                aria-hidden="true"
                style={{
                  left: '90.6%',
                  top: '46.2%',
                }}
                className="hero-headlight pointer-events-none absolute h-[9.5%] w-[4.2%] -translate-x-1/2 -translate-y-1/2 rotate-[38deg] mix-blend-screen"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(248,252,255,0.96) 0%, rgba(205,228,255,0.56) 42%, rgba(175,210,255,0.14) 72%, transparent 100%)',
                  }}
                />
              </div>

              {/* Front Matrix LED micro anamorphic optic glint */}
              <div
                aria-hidden="true"
                style={{
                  left: '90.8%',
                  top: '46.4%',
                }}
                className="hero-headlight pointer-events-none absolute h-[1.6%] w-[9%] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
              >
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(220,236,255,0.38) 30%, rgba(255,255,255,0.94) 50%, rgba(220,236,255,0.38) 70%, transparent 100%)',
                  }}
                />
              </div>

              {/* Soft feathered forward studio floor headlight beam */}
              <div
                aria-hidden="true"
                style={{
                  left: '91.4%',
                  top: '44%',
                }}
                className="hero-light-beam pointer-events-none absolute h-[60%] w-[24%] mix-blend-screen"
              >
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(ellipse 95% 42% at 0% 42%, rgba(224,238,255,0.26) 0%, rgba(196,220,255,0.10) 46%, transparent 78%)',
                  }}
                />
              </div>

              {/* Rear Racing Red 992 horizontal LED taillight blade */}
              <div
                aria-hidden="true"
                style={{
                  left: '8.5%',
                  top: '42.4%',
                }}
                className="hero-taillight pointer-events-none absolute h-[3.6%] w-[8.4%] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(242,22,22,0.96) 22%, rgba(255,120,120,0.98) 52%, rgba(210,12,18,0.86) 82%, transparent 100%)',
                  }}
                />
              </div>

              {/* Subtle wide diffused racing-red taillight ambient bloom */}
              <div
                aria-hidden="true"
                style={{
                  left: '8.4%',
                  top: '42.4%',
                }}
                className="hero-taillight pointer-events-none absolute h-[10%] w-[10%] -translate-x-1/2 -translate-y-1/2 opacity-50 mix-blend-screen"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(242,22,22,0.54) 0%, rgba(242,22,22,0.14) 56%, transparent 100%)',
                  }}
                />
              </div>
            </div>

            {/* Tight deep tire-to-floor & underbody contact shadow */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto -mt-[2.4%] h-3.5 w-[84%] rounded-full sm:h-5"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(10,11,14,0.92) 0%, rgba(10,11,14,0.62) 52%, transparent 78%)',
              }}
            />

            {/* Soft wider ambient studio floor occlusion */}
            <div
              aria-hidden="true"
              className="relative z-0 mx-auto -mt-[2.2%] h-7 w-[92%] rounded-full sm:h-10"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(12,13,17,0.48) 0%, rgba(12,13,17,0.18) 54%, transparent 80%)',
              }}
            />
          </div>
        </div>

        {/* Bottom 4-item calibrated telemetry spec bar (2x2 cards mobile, 4-col bar desktop) */}
        <ul className="hero-rise-3 relative z-20 order-3 mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 lg:mt-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10 lg:border-t lg:border-white/10 lg:pt-4">
          {SPEC_ITEMS.map((item) => (
            <li
              key={item.label}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#202126]/80 px-3 py-2.5 text-left lg:rounded-none lg:border-0 lg:bg-transparent lg:px-5 lg:py-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.12em] text-[#9ea4b0] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f21616]"
                />
                {item.label}
              </span>
              <span className="mt-1 font-display text-base font-bold tracking-[-0.02em] text-ink-light tabular-nums sm:text-lg lg:text-xl">
                {item.value}
              </span>
              <span className="mt-0.5 text-[11px] leading-snug text-[#9ea4b0] lg:text-xs">
                {item.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
