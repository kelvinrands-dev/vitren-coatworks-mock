import { Link } from 'react-router-dom'
import { buildQuoteUrl } from '../../data/services'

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

export default function ServicesCtaBanner({ selectedSize }) {
  return (
    <section
      aria-labelledby="services-cta-heading"
      className="border-t border-studio-border bg-studio text-ink-dark"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
        <div className="rounded-2xl border border-studio-border bg-studio-surface p-6 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:p-11">
          <div className="max-w-[600px]">
            <h2
              id="services-cta-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Not sure which stage your paint needs?
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[15px]">
              Tell us your year, make, and goals—we&apos;ll give you an exact
              ballpark range in under 30 seconds.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
            <Link
              to={buildQuoteUrl({ size: selectedSize })}
              className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-racing px-6 text-sm font-semibold text-ink-light"
            >
              <span>Build Your Custom Quote</span>
              <ArrowRightIcon className="btn-arrow" />
            </Link>

            <a
              href="tel:+14805550194"
              className="btn-transition btn-press inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-lg border border-studio-border bg-studio px-5 font-mono text-xs font-medium tracking-[0.04em] text-ink-dark tabular-nums hover:border-ink-dark/30"
            >
              (480) 555-0194
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
