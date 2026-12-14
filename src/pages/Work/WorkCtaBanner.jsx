import { Link } from 'react-router-dom'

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

export default function WorkCtaBanner() {
  return (
    <section
      aria-labelledby="work-cta-heading"
      className="border-t border-studio-border bg-studio text-ink-dark"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
        <div className="rounded-2xl border border-studio-border bg-studio-surface p-6 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:p-11">
          <div className="max-w-[600px]">
            <h2
              id="work-cta-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Ready for your vehicle&apos;s turn in the bay?
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[15px]">
              Get an exact ballpark quote for your vehicle size and paint
              condition in under 30 seconds.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-0 lg:shrink-0">
            <Link
              to="/quote"
              className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-racing px-6 text-sm font-semibold text-ink-light"
            >
              <span>Get Your Free Quote</span>
              <ArrowRightIcon className="btn-arrow" />
            </Link>

            <Link
              to="/services"
              className="btn-transition btn-press inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-lg border border-studio-border bg-studio px-5 text-sm font-semibold text-ink-dark hover:border-ink-dark/30"
            >
              Compare Packages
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
