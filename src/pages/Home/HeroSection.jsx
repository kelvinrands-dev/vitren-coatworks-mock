import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroBadges from './HeroBadges'

function waitForImage(img) {
  if (!img) return Promise.resolve()

  const loadPromise =
    img.complete && img.naturalWidth > 0
      ? Promise.resolve()
      : new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true })
          img.addEventListener('error', resolve, { once: true })
        })

  return loadPromise.then(() =>
    typeof img.decode === 'function' ? img.decode().catch(() => {}) : undefined
  )
}

export default function HeroSection() {
  const [heroReady, setHeroReady] = useState(false)
  const bodyImgRef = useRef(null)
  const rearWheelRef = useRef(null)
  const frontWheelRef = useRef(null)

  useEffect(() => {
    let active = true
    const fallbackTimer = window.setTimeout(() => {
      if (active) setHeroReady(true)
    }, 1200)

    Promise.all([
      waitForImage(bodyImgRef.current),
      waitForImage(rearWheelRef.current),
      waitForImage(frontWheelRef.current),
    ]).then(() => {
      window.clearTimeout(fallbackTimer)
      if (active) setHeroReady(true)
    })

    return () => {
      active = false
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  const handleSeeResults = (event) => {
    event.preventDefault()
    const target = document.getElementById('before-after')
    if (!target) return
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-curtain-sticky relative z-0 flex h-[calc(100svh-65px)] min-h-[480px] flex-col overflow-x-clip border-b border-white/10 bg-graphite text-ink-light md:h-auto md:min-h-[calc(100svh-65px)] lg:h-[calc(100svh-65px)] lg:min-h-[500px] lg:max-h-[920px]"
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

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-evenly px-4 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-5 md:justify-between md:pt-10 md:pb-8 lg:px-8 lg:pt-4 lg:pb-4 xl:pt-6 xl:pb-6">
        {/* Copy & CTAs: below car on mobile (<md), above car on tablet/desktop (md+) */}
        <div className="order-2 mx-auto mt-0 max-w-[760px] text-center sm:mt-1 md:order-1 md:mt-0">
          <h1
            id="hero-heading"
            className="hero-rise-1 mx-auto max-w-[20ch] text-balance font-display text-[clamp(1.7rem,4.2vw,3.15rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink-light lg:max-w-[21ch] lg:text-[clamp(2.35rem,min(3.6vw,6.6svh),3.35rem)]"
          >
            Ceramic Coating &amp; Paint Correction in Scottsdale.
          </h1>

          <p className="hero-rise-2 mx-auto mt-2.5 max-w-[54ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px] lg:mt-2 lg:max-w-[64ch] lg:text-sm xl:mt-3 xl:text-[15px]">
            Restoring factory-beating gloss and locking it in for years under
            Arizona sun.
          </p>

          <div className="hero-rise-2 mt-4 flex flex-col items-stretch justify-center gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:gap-3 lg:mt-3 xl:mt-4">
            <Link
              to="/quote"
              className="btn-transition btn-racing-hover inline-flex min-h-[46px] items-center justify-center rounded-lg bg-racing px-6 text-sm font-semibold text-ink-light sm:text-[15px] lg:min-h-[44px] xl:min-h-[46px]"
            >
              Get a Free Quote
            </Link>
            <a
              href="#before-after"
              onClick={handleSeeResults}
              className="btn-transition btn-ghost-hover inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/15 bg-graphite-deep/85 px-6 text-sm font-medium text-ink-light sm:text-[15px] lg:min-h-[44px] xl:min-h-[46px]"
            >
              See Real Results
            </a>
          </div>
        </div>

        {/* Studio vehicle showcase stage: above headline on mobile (<md), centered below CTAs on tablet/desktop (md+) */}
        <div className="relative order-1 flex flex-col justify-center pt-2 pb-0 sm:pt-3 sm:pb-0 md:order-2 md:mt-6 md:flex-1 md:py-0 lg:mt-5 xl:mt-7">
          {/* Monumental embossed brand wordmark behind the car */}
          <p
            aria-hidden="true"
            className="hero-wordmark-in hero-wordmark-embossed pointer-events-none absolute top-1/2 left-1/2 z-0 -translate-x-1/2 -translate-y-[78%] font-display text-[clamp(4.2rem,22vw,14.5rem)] leading-none font-extrabold tracking-[0.06em] whitespace-nowrap uppercase select-none md:text-[clamp(6.8rem,18vw,9.8rem)] md:-translate-y-[80%] lg:text-[clamp(5.6rem,min(17vw,22.5svh),13.5rem)] lg:-translate-y-[82%]"
          >
            VITREN
          </p>

          {/* Moving vehicle assembly: car + spinning wheels + gloss sweep + parked lights + dual-layer contact shadow */}
          <div
            data-ready={heroReady ? 'true' : 'false'}
            className="hero-car-drive relative z-10 mx-auto w-full max-w-[820px] md:max-w-[680px] lg:max-w-[min(860px,calc((100svh-345px)*2.35))]"
          >
            {/* Main transparent car WebP + synced wheel overlays + ceramic gloss sweep + lights */}
            <div className="relative z-20 aspect-[1161/356] w-full">
              <img
                ref={bodyImgRef}
                src="/images/hero-gt3rs.webp"
                alt="2024 Porsche 911 GT3 RS in Ice Grey Metallic finished with 9H SiO2 ceramic coating inside the Vitren Coatworks Scottsdale bay"
                width="1161"
                height="356"
                fetchPriority="high"
                decoding="sync"
                className="block h-full w-full object-contain select-none"
              />

              {/* Rear wheel spinning in sync with drive-in */}
              <img
                ref={rearWheelRef}
                src="/images/hero-wheel-rear.webp"
                alt=""
                aria-hidden="true"
                width="148"
                height="148"
                decoding="sync"
                style={{
                  left: '17.05%',
                  top: '51.69%',
                  width: '12.75%',
                }}
                className="hero-wheel-spin pointer-events-none absolute aspect-square select-none"
              />

              {/* Front wheel spinning in sync with drive-in */}
              <img
                ref={frontWheelRef}
                src="/images/hero-wheel-front.webp"
                alt=""
                aria-hidden="true"
                width="142"
                height="142"
                decoding="sync"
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

        {/* Bottom 4-item machined metallic credentials (2 cols mobile, 1 row desktop) */}
        <HeroBadges />
      </div>
    </section>
  )
}
