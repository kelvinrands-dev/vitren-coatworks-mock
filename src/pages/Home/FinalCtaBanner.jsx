import { useRef } from 'react'
import { Link } from 'react-router-dom'
import CeramicLiquidCanvas from './CeramicLiquidCanvas'

function ArrowRightIcon({ className = '' }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function FinalCtaBanner() {
  const panelRef = useRef(null)

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-t border-white/10 bg-graphite text-ink-light"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-10 xl:py-12">
        <div
          ref={panelRef}
          className="cta-liquid-panel relative overflow-hidden rounded-2xl border border-white/12 bg-graphite-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.09)]"
        >
          <CeramicLiquidCanvas containerRef={panelRef} />

          {/* Subtle readability scrim behind foreground copy */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_85%_at_22%_52%,rgba(32,33,38,0.68)_0%,rgba(32,33,38,0.28)_60%,rgba(32,33,38,0.12)_100%)]"
          />

          <div className="relative z-10 px-6 py-11 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="select-none lg:col-span-7">
                <h2
                  id="final-cta-heading"
                  className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-light lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
                >
                  Protect your finish before the next wash swirls it.
                </h2>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
                  Get an exact quote for your vehicle in under 30 seconds.
                </p>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    to="/quote"
                    className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-racing px-6 text-sm font-semibold text-ink-light"
                  >
                    <span>Get Your Free Quote</span>
                    <ArrowRightIcon className="btn-arrow" />
                  </Link>
                  <a
                    href="tel:+14805550194"
                    className="btn-transition btn-press cta-tel-hover inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-lg border border-white/15 bg-graphite-deep/80 px-5 font-mono text-xs font-medium tracking-[0.04em] text-ink-light tabular-nums"
                  >
                    (480) 555-0194
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex select-none flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-4 font-mono text-[11px] tracking-[0.06em] text-ink-light-muted uppercase sm:mt-10">
              <span>Scottsdale, AZ · Climate-Controlled Bay</span>
              <span>9H SiO2 · Carfax-Reported Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
