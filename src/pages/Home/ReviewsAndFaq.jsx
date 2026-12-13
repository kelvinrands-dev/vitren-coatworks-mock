import { Link } from 'react-router-dom'
import FaqAccordion from '../../components/ui/FaqAccordion'
import { CLIENT_REVIEWS, REVIEW_SUMMARY } from '../../data/reviews'
import { STUDIO_FAQS } from '../../data/faqs'

function StarIcon({ size = 12 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M8 1.35L9.96 5.32L14.34 5.96L11.17 9.05L11.92 13.41L8 11.35L4.08 13.41L4.83 9.05L1.66 5.96L6.04 5.32L8 1.35Z" />
    </svg>
  )
}

function FiveStars({ size = 12, label, className = 'text-racing' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`.trim()}>
      <span className="sr-only">{label}</span>
      {[0, 1, 2, 3, 4].map((index) => (
        <StarIcon key={index} size={size} />
      ))}
    </span>
  )
}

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

export default function ReviewsAndFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="reviews-faq-heading"
      className="scroll-mt-[65px] border-t border-studio-border bg-studio text-ink-dark"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-8 xl:py-10">
        {/* Canonical Light Bay Header + Google Rating Calibration Pill */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[700px]">
            <h2
              id="reviews-faq-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Verified Owners &amp; Straight Answers.
            </h2>
            <p className="mt-2.5 max-w-[64ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[15px]">
              Real Scottsdale vehicles, documented results, and straight
              technical answers before you book.
            </p>
          </div>

          <div className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-3 rounded-lg border border-studio-border bg-studio-surface px-3.5 py-2">
            <div className="inline-flex items-center gap-2">
              <span className="font-mono text-sm font-semibold text-ink-dark tabular-nums">
                {REVIEW_SUMMARY.rating}
              </span>
              <FiveStars
                size={13}
                label={`${REVIEW_SUMMARY.rating} out of 5 stars`}
              />
            </div>
            <span
              aria-hidden="true"
              className="h-4 w-px bg-studio-border"
            />
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink-dark-muted uppercase tabular-nums">
              {REVIEW_SUMMARY.reviewCount} {REVIEW_SUMMARY.source}
            </span>
          </div>
        </header>

        {/* Asymmetric 12-Column Inspection Bay Split */}
        <div className="mt-7 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:items-start lg:gap-8 xl:gap-10">
          {/* Left Column: 3 Verified Owner Sign-Offs */}
          <div
            aria-label="Verified Scottsdale owner reviews"
            className="space-y-3.5 lg:col-span-5"
          >
            {CLIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="review-card rounded-xl border border-white/10 bg-graphite p-4 text-ink-light sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-display text-[14px] font-bold tracking-[-0.015em] text-ink-light sm:text-[15px]">
                      {review.vehicle}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-ink-light-muted">
                      {review.paint}
                    </p>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-1.5 pt-0.5">
                    <FiveStars
                      size={11}
                      label={`${review.rating} out of 5 stars`}
                      className="text-racing-signal"
                    />
                    <span className="font-mono text-[11px] font-semibold text-ink-light tabular-nums">
                      {review.rating}
                    </span>
                  </div>
                </div>

                <blockquote className="mt-2.5 text-[14px] leading-[1.6] text-ink-light/90">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="text-xs font-semibold text-ink-light">
                    {review.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink-light-muted">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                    />
                    <span>{review.packageLabel}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Right Column: Technical Briefing Accordion + Direct Studio Strip */}
          <div className="lg:col-span-7">
            <FaqAccordion items={STUDIO_FAQS} />

            <div className="mt-4 flex flex-col gap-3.5 rounded-xl border border-studio-border bg-studio-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div>
                <p className="text-sm font-semibold text-ink-dark">
                  Have a specific paint condition or PPF question?
                </p>
                <p className="mt-0.5 text-xs text-ink-dark-muted">
                  Speak directly with the Scottsdale installer before booking.
                </p>
              </div>

              <div className="flex flex-row items-center gap-2 sm:shrink-0 sm:gap-2.5">
                <a
                  href="tel:+14805550194"
                  className="btn-transition btn-press studio-tel-link inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-studio-border bg-studio px-3 font-mono text-[11.5px] font-medium tracking-[0.03em] text-ink-dark tabular-nums sm:px-3.5 sm:text-xs"
                >
                  (480) 555-0194
                </a>
                <Link
                  to="/quote"
                  className="btn-transition btn-obsidian-hover btn-press btn-arrow-trigger inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-ink-dark px-3 text-xs font-semibold text-ink-light sm:flex-none sm:gap-2 sm:px-4"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRightIcon className="btn-arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
