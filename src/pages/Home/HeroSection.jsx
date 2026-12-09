import { Link } from 'react-router-dom'

const TRUST_ITEMS = [
  { label: '4.9★ (240+ Google Reviews)' },
  { label: 'Certified SiO2 Installer' },
  { label: 'Carfax-Reported Warranty' },
  { label: 'Climate-Controlled Studio' },
]

function TelemetryGauge({ label, value, sublabel }) {
  return (
    <div className="hero-rise-3 relative hidden h-[140px] w-[140px] shrink-0 flex-col items-center justify-center rounded-full border border-obsidian-border/90 bg-obsidian/70 px-3 text-center xl:h-[148px] xl:w-[148px] lg:flex">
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
          stroke="#DC3B2A"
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
      className="relative overflow-x-clip border-b border-obsidian-border bg-obsidian text-ink-light"
    >
      {/* Full-bleed dark studio bay cyclorama + wet epoxy floor */}
      <img
        src="/images/hero-bay-bg.webp"
        alt=""
        aria-hidden="true"
        width="1600"
        height="900"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_74%] opacity-95 select-none"
      />

      {/* Atmospheric vignette for headline legibility & seamless #0B0C0F edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11,12,15,0.84) 0%, rgba(11,12,15,0.28) 36%, rgba(11,12,15,0.06) 62%, rgba(11,12,15,0.72) 92%, rgba(11,12,15,0.96) 100%), radial-gradient(ellipse 85% 75% at 50% 56%, transparent 45%, rgba(11,12,15,0.82) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-7 pb-7 sm:px-6 sm:pt-11 sm:pb-9 lg:px-8 lg:pt-12 lg:pb-10">
        {/* Top headline + CTAs (above the car) */}
        <div className="mx-auto max-w-[760px] text-center">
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
              className="btn-transition btn-caliper-hover inline-flex min-h-[48px] items-center justify-center rounded-lg bg-caliper px-6 text-sm font-semibold text-ink-light sm:text-[15px]"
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

        {/* Studio bay showcase stage: wordmark + driving transparent PNG car + mirrored floor reflection */}
        <div className="relative mt-8 sm:mt-10 lg:mt-8">
          {/* Monumental outlined brand wordmark behind the car on the studio wall */}
          <p
            aria-hidden="true"
            className="hero-wordmark-in hero-wordmark-stroke pointer-events-none absolute -top-[8%] left-1/2 z-0 -translate-x-1/2 font-display text-[clamp(3.25rem,18vw,14rem)] leading-none font-bold tracking-[0.06em] whitespace-nowrap uppercase select-none sm:-top-[10%] lg:-top-[11%]"
          >
            VITREN
          </p>

          {/* Moving vehicle assembly: car + spinning wheels + parked lights + mirrored wet-floor reflection */}
          <div className="hero-car-drive relative z-10 mx-auto w-full max-w-[820px] xl:max-w-[880px]">
            {/* Main transparent car PNG + synced wheel overlays + lights */}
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

              {/* Front LED headlight flare on park */}
              <div
                aria-hidden="true"
                style={{
                  left: '90.27%',
                  top: '44.38%',
                }}
                className="hero-headlight pointer-events-none absolute h-[24%] w-[10%] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(214,232,255,0.72) 24%, rgba(180,210,255,0.18) 54%, transparent 74%)',
                  }}
                />
              </div>

              {/* Forward studio floor headlight beam projecting ahead of the front splitter */}
              <div
                aria-hidden="true"
                style={{
                  left: '91%',
                  top: '42%',
                }}
                className="hero-light-beam pointer-events-none absolute h-[64%] w-[26%] mix-blend-screen"
              >
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(ellipse 90% 48% at 0% 45%, rgba(220,235,255,0.28) 0%, rgba(200,220,255,0.10) 45%, transparent 78%)',
                    clipPath: 'polygon(0 8%, 100% 44%, 100% 100%, 0 68%)',
                  }}
                />
              </div>

              {/* Rear Caliper Vermilion taillight glow on park */}
              <div
                aria-hidden="true"
                style={{
                  left: '8.44%',
                  top: '42.42%',
                }}
                className="hero-taillight pointer-events-none absolute h-[14%] w-[9%] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255,105,82,0.96) 0%, rgba(220,59,42,0.58) 38%, rgba(220,59,42,0.12) 68%, transparent 100%)',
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
                {/* Soft taillight reflection kiss on wet epoxy */}
                <div
                  style={{ left: '8.4%', top: '34%' }}
                  className="hero-taillight absolute h-[24%] w-[11%] -translate-x-1/2 rounded-full mix-blend-screen"
                >
                  <div
                    className="h-full w-full rounded-full"
                    style={{
                      background:
                        'radial-gradient(ellipse, rgba(220,59,42,0.34) 0%, transparent 72%)',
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
                        'radial-gradient(ellipse, rgba(220,234,255,0.24) 0%, transparent 74%)',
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
        <ul className="hero-rise-3 relative z-20 mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-obsidian-border/85 pt-4 sm:mt-5 sm:gap-x-4 sm:gap-y-3 lg:mt-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-obsidian-border/85 lg:pt-5">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item.label}
              className="flex min-w-0 items-start justify-center gap-1.5 text-center font-mono text-[10.5px] leading-snug tracking-[0.02em] text-ink-light-muted tabular-nums sm:items-center sm:gap-2 sm:text-xs sm:tracking-[0.04em] lg:px-4"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-caliper sm:mt-0"
              />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
