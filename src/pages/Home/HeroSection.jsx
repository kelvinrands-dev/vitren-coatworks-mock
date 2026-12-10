import { Link } from 'react-router-dom'

const TRUST_ITEMS = [
  { label: '4.9★ (240+ Google Reviews)' },
  { label: 'Certified SiO2 Installer' },
  { label: 'Carfax-Reported Warranty' },
  { label: 'Climate-Controlled Studio' },
]

function TelemetryGauge({ label, value, sublabel }) {
  return (
    <div className="hero-rise-3 relative mx-auto hidden h-[140px] w-[140px] shrink-0 flex-col items-center justify-center rounded-full border border-obsidian-border/90 bg-obsidian/70 px-3 text-center xl:h-[148px] xl:w-[148px] lg:flex">
      <svg
        viewBox="0 0 148 148"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="74"
          cy="74"
          r="72"
          fill="none"
          stroke="rgba(142, 150, 164, 0.16)"
          strokeWidth="1"
        />
        <circle
          cx="74"
          cy="74"
          r="72"
          fill="none"
          stroke="#EF0606"
          strokeWidth="1.5"
          strokeDasharray="112 452"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-mono text-[9.5px] tracking-[0.12em] text-titanium uppercase">
        {label}
      </span>
      <span className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink-light tabular-nums">
        {value}
      </span>
      <span className="mt-1 font-mono text-[9.5px] tracking-[0.08em] text-ink-light-muted uppercase tabular-nums">
        {sublabel}
      </span>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-64px)] flex-col overflow-x-clip border-b border-obsidian-border bg-obsidian text-ink-light lg:min-h-[calc(100dvh-72px)]"
    >
      {/* Full-bleed dark studio bay cyclorama + wet epoxy floor */}
      <img
        src="/images/hero-bay-bg.webp"
        alt=""
        aria-hidden="true"
        width="1600"
        height="900"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_38%] opacity-95 select-none lg:object-[50%_74%]"
      />

      {/* Atmospheric vignette for headline legibility & seamless #0B0C0F edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11,12,15,0.72) 0%, rgba(11,12,15,0.18) 28%, rgba(11,12,15,0.08) 54%, rgba(11,12,15,0.78) 88%, rgba(11,12,15,0.96) 100%), radial-gradient(ellipse 88% 76% at 50% 52%, transparent 45%, rgba(11,12,15,0.82) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-4 pt-12 pb-6 sm:px-6 sm:pt-14 sm:pb-8 lg:px-8 lg:pt-10 lg:pb-8">
        {/* Copy & CTAs: below car on mobile (order-2), above car on desktop (lg:order-1) */}
        <div className="order-2 mx-auto mt-6 max-w-[760px] text-center sm:mt-8 lg:order-1 lg:mt-0">
          <h1
            id="hero-heading"
            className="hero-rise-1 mx-auto max-w-[19ch] text-balance font-display text-[clamp(1.75rem,4.6vw,3.45rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink-light"
          >
            Ceramic Coating &amp; Paint Correction in Scottsdale.
          </h1>

          <p className="hero-rise-2 mx-auto mt-3.5 max-w-[52ch] text-sm leading-relaxed text-ink-light-muted sm:text-base">
            Restoring factory-beating gloss and locking it in for years under
            Arizona sun.
          </p>

          <div className="hero-rise-2 mt-5 flex flex-col items-stretch justify-center gap-3 sm:mt-6 sm:flex-row sm:items-center">
            <Link
              to="/quote"
              className="btn-transition btn-crimson-hover inline-flex min-h-[48px] items-center justify-center rounded-lg bg-crimson px-6 text-sm font-semibold text-ink-light sm:text-[15px]"
            >
              Get a Free Quote
            </Link>
            <a
              href="#before-after"
              className="btn-transition btn-ghost-hover inline-flex min-h-[48px] items-center justify-center rounded-lg border border-obsidian-border bg-obsidian-surface/75 px-6 text-sm font-medium text-ink-light sm:text-[15px]"
            >
              See Real Results
            </a>
          </div>
        </div>

        {/* Studio bay showcase stage: above headline on mobile (order-1), below headline on desktop (lg:order-2) */}
        <div className="relative order-1 mt-4 sm:mt-5 lg:order-2 lg:mt-6">
          {/* Monumental outlined brand wordmark behind the car on the studio wall */}
          <p
            aria-hidden="true"
            className="hero-wordmark-in hero-wordmark-stroke pointer-events-none absolute -top-[8%] left-1/2 z-0 -translate-x-1/2 font-display text-[clamp(3.25rem,18vw,14rem)] leading-none font-bold tracking-[0.06em] whitespace-nowrap uppercase select-none sm:-top-[10%] lg:-top-[11%]"
          >
            VITREN
          </p>

          {/* Moving vehicle assembly: car + spinning wheels + gloss sweep + parked lights + mirrored wet-floor reflection */}
          <div className="hero-car-drive relative z-10 mx-auto w-full max-w-[820px] xl:max-w-[880px]">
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

              {/* Front Matrix LED headlight: slanted lens housing core (no floating round ball) */}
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
                      'radial-gradient(ellipse at center, rgba(248,252,255,0.94) 0%, rgba(205,228,255,0.52) 42%, rgba(175,210,255,0.12) 72%, transparent 100%)',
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
                      'linear-gradient(90deg, transparent 0%, rgba(220,236,255,0.35) 30%, rgba(255,255,255,0.92) 50%, rgba(220,236,255,0.35) 70%, transparent 100%)',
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
                      'radial-gradient(ellipse 95% 42% at 0% 42%, rgba(224,238,255,0.22) 0%, rgba(196,220,255,0.08) 46%, transparent 78%)',
                  }}
                />
              </div>

              {/* Rear Crimson Red 992 horizontal LED taillight blade */}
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
                      'linear-gradient(90deg, transparent 0%, rgba(239,6,6,0.96) 22%, rgba(255,110,110,0.98) 52%, rgba(204,6,6,0.84) 82%, transparent 100%)',
                  }}
                />
              </div>

              {/* Subtle wide diffused crimson taillight ambient bloom */}
              <div
                aria-hidden="true"
                style={{
                  left: '8.4%',
                  top: '42.4%',
                }}
                className="hero-taillight pointer-events-none absolute h-[10%] w-[10%] -translate-x-1/2 -translate-y-1/2 opacity-45 mix-blend-screen"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(239,6,6,0.52) 0%, rgba(239,6,6,0.12) 56%, transparent 100%)',
                  }}
                />
              </div>
            </div>

            {/* Grounded tire-to-floor contact shadow */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto -mt-[1.6%] h-4 w-[86%] rounded-full sm:h-6"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(5,6,8,0.92) 0%, rgba(5,6,8,0.58) 52%, transparent 78%)',
              }}
            />

            {/* Mirrored wet-floor car reflection directly underneath tires */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-10 -mt-[2.2%] aspect-[1161/175] w-full overflow-hidden select-none"
            >
              <div className="hero-reflection-fade relative aspect-[1161/356] w-full">
                <img
                  src="/images/hero-gt3rs.png"
                  alt=""
                  width="1161"
                  height="356"
                  decoding="async"
                  className="block h-full w-full -scale-y-100 object-contain opacity-[0.34] blur-[1.5px]"
                />
                {/* Soft crimson taillight reflection kiss on wet epoxy */}
                <div
                  style={{ left: '8.4%', top: '34%' }}
                  className="hero-taillight absolute h-[24%] w-[11%] -translate-x-1/2 rounded-full mix-blend-screen"
                >
                  <div
                    className="h-full w-full rounded-full"
                    style={{
                      background:
                        'radial-gradient(ellipse, rgba(239,6,6,0.36) 0%, transparent 72%)',
                    }}
                  />
                </div>
                {/* Soft headlight reflection kiss on wet epoxy */}
                <div
                  style={{ left: '92%', top: '28%' }}
                  className="hero-headlight absolute h-[28%] w-[16%] -translate-x-1/2 rounded-full mix-blend-screen"
                >
                  <div
                    className="h-full w-full rounded-full"
                    style={{
                      background:
                        'radial-gradient(ellipse, rgba(220,234,255,0.2) 0%, transparent 74%)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Flanking desktop circular telemetry gauges seated in the lower studio floor corners */}
          <div className="pointer-events-none relative z-20 hidden lg:-mt-[156px] lg:flex lg:items-end lg:justify-between lg:pb-3">
            <TelemetryGauge
              label="Google Rating"
              value="4.9★"
              sublabel="240+ Reviews"
            />
            <TelemetryGauge
              label="Ceramic Shield"
              value="9H SiO2"
              sublabel="Carfax Certified"
            />
          </div>
        </div>

        {/* Bottom 4-item calibrated trust bar */}
        <ul className="hero-rise-3 relative z-20 order-3 mt-8 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-obsidian-border/85 pt-4 sm:gap-x-4 sm:gap-y-3 lg:mt-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-obsidian-border/85 lg:pt-5">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item.label}
              className="flex min-w-0 items-start justify-center gap-1.5 text-center font-mono text-[10.5px] leading-snug tracking-[0.02em] text-ink-light-muted tabular-nums sm:items-center sm:gap-2 sm:text-xs sm:tracking-[0.04em] lg:px-4"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-signal sm:mt-0"
              />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
