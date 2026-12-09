import { Link } from 'react-router-dom'

const TRUST_ITEMS = [
  { label: '4.9★ (240+ Google Reviews)' },
  { label: 'Certified SiO2 Installer' },
  { label: 'Carfax-Reported Warranty' },
  { label: 'Climate-Controlled Studio' },
]

function TelemetryGauge({ label, value, sublabel }) {
  return (
    <div className="hero-rise-3 relative mx-auto hidden h-[152px] w-[152px] flex-col items-center justify-center rounded-full border border-obsidian-border bg-obsidian-surface/40 px-3 text-center lg:flex">
      <svg
        viewBox="0 0 152 152"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="76"
          cy="76"
          r="74"
          fill="none"
          stroke="rgba(35, 39, 48, 0.9)"
          strokeWidth="1"
        />
        <circle
          cx="76"
          cy="76"
          r="74"
          fill="none"
          stroke="#DC3B2A"
          strokeWidth="1.5"
          strokeDasharray="116 465"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-mono text-[10px] tracking-[0.12em] text-titanium uppercase">
        {label}
      </span>
      <span className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink-light tabular-nums">
        {value}
      </span>
      <span className="mt-1 font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase tabular-nums">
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
      {/* Overhead studio softbox illumination */}
      <div
        aria-hidden="true"
        className="hero-softbox-in pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 44% at 50% 16%, rgba(255,255,255,0.065), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-4 pt-5 pb-10 sm:px-6 sm:pt-7 sm:pb-12 lg:px-8 lg:pt-8 lg:pb-14">
        {/* Top studio eyebrow */}
        <div className="hero-rise-1 flex items-center justify-center gap-2 text-center">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-caliper"
          />
          <p className="font-mono text-[11px] tracking-[0.14em] text-ink-light-muted uppercase sm:text-xs">
            Scottsdale, AZ · Climate-Controlled Studio Bay
          </p>
        </div>

        {/* Showcase stage: monumental outlined wordmark + GT3 RS */}
        <div className="relative -mx-4 mt-2 flex flex-col items-center justify-center sm:mx-0 sm:mt-3 lg:mt-4">
          <p
            aria-hidden="true"
            className="hero-wordmark-in hero-wordmark-stroke pointer-events-none absolute top-[4%] left-1/2 -translate-x-1/2 font-display text-[clamp(4.5rem,21vw,14.5rem)] leading-none font-bold tracking-[0.06em] whitespace-nowrap uppercase select-none sm:top-[2%] lg:top-0"
          >
            VITREN
          </p>

          <div className="relative z-10 aspect-[16/9] w-full max-w-[980px]">
            <img
              src="/images/hero-gt3rs.webp"
              alt="2024 Porsche 911 GT3 RS in Ice Grey Metallic finished with 9H SiO2 ceramic coating inside the Vitren Coatworks Scottsdale bay"
              width="1600"
              height="900"
              fetchPriority="high"
              decoding="async"
              className="hero-car-roll hero-car-mask h-full w-full object-contain select-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="hero-gloss-sweep h-full w-1/3"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)',
                }}
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="-mt-6 h-px w-full max-w-[920px] bg-gradient-to-r from-transparent via-titanium/25 to-transparent sm:-mt-10 lg:-mt-12"
          />
        </div>

        {/* Lower deck: desktop flanking gauges + centered conversion copy */}
        <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:mt-6 lg:mt-7 lg:grid-cols-[176px_minmax(0,1fr)_176px] lg:gap-8">
          <TelemetryGauge
            label="Google Rating"
            value="4.9★"
            sublabel="240+ Reviews"
          />

          <div className="text-center">
            <h1
              id="hero-heading"
              className="hero-rise-1 mx-auto max-w-[18ch] font-display text-[clamp(1.85rem,4.2vw,3.1rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink-light"
            >
              Ceramic Coating &amp; Paint Correction in Scottsdale.
            </h1>

            <p className="hero-rise-2 mx-auto mt-3 max-w-[50ch] text-sm leading-relaxed text-ink-light-muted sm:text-base">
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
                className="btn-transition btn-ghost-hover inline-flex min-h-[48px] items-center justify-center rounded-lg border border-obsidian-border bg-obsidian-surface/80 px-6 text-sm font-medium text-ink-light sm:text-[15px]"
              >
                See Real Results
              </a>
            </div>
          </div>

          <TelemetryGauge
            label="Ceramic Shield"
            value="9H SiO2"
            sublabel="Carfax Certified"
          />
        </div>

        {/* Full 4-item calibrated trust bar */}
        <ul className="hero-rise-3 mt-7 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-obsidian-border pt-5 sm:mt-8 lg:mt-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-obsidian-border">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-center gap-2 text-center font-mono text-[11px] tracking-[0.04em] text-ink-light-muted tabular-nums sm:text-xs lg:px-4"
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 shrink-0 rounded-full bg-caliper"
              />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
