import { Link } from 'react-router-dom'
import {
  CORE_SERVICES,
  DETAIL_CHECKLISTS,
  buildQuoteUrl,
  formatCurrency,
  getAdjustedPrice,
  getVehicleSize,
} from '../../data/services'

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

function CheckIcon({ className = '' }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function StudioDetailSection({ selectedSize }) {
  const detailService =
    CORE_SERVICES.find((service) => service.id === 'studio-detail') ??
    CORE_SERVICES[2]
  const activeSize = getVehicleSize(selectedSize)

  return (
    <section
      id="studio-detail"
      aria-labelledby="studio-detail-heading"
      className="scroll-mt-20 border-t border-white/10 bg-graphite text-ink-light"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-10 xl:py-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <header className="max-w-[680px]">
            <h2
              id="studio-detail-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-light lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Full Studio Detail.
            </h2>
            <p className="mt-2.5 max-w-[64ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
              Deep steam sanitization, factory-matte leather preservation, iron
              decontamination, and satin engine bay dressing.
            </p>
          </header>

          <div className="font-mono text-xs font-medium tracking-[0.06em] text-titanium tabular-nums uppercase">
            {detailService.bayCode} · {activeSize.shortLabel}
          </div>
        </div>

        {/* Tier Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 xl:gap-6">
          {detailService.tiers.map((tier, index) => {
            const adjustedPrice = getAdjustedPrice(tier.basePrice, selectedSize)
            const isConcours = index === 1
            const quoteHref = buildQuoteUrl({
              service: detailService.id,
              tier: tier.id,
              size: selectedSize,
            })

            return (
              <article
                key={tier.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-graphite-surface p-6 sm:p-7"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink-light sm:text-[22px]">
                    {tier.name}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-titanium tabular-nums">
                    {tier.bayTime}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-ink-light-muted">
                  {tier.description}
                </p>

                <div className="mt-5 flex items-baseline justify-between border-y border-white/10 py-3.5">
                  <span
                    key={`${tier.id}-${selectedSize}`}
                    className="price-settle font-mono text-[28px] leading-none font-semibold tracking-[-0.03em] text-ink-light tabular-nums"
                  >
                    {formatCurrency(adjustedPrice)}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.06em] text-ink-light-muted uppercase">
                    {activeSize.shortLabel}
                  </span>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {tier.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-light/90"
                    >
                      <CheckIcon className="mt-0.5 text-racing-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-2">
                  <Link
                    to={quoteHref}
                    className={`btn-transition btn-press btn-arrow-trigger inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold ${
                      isConcours
                        ? 'btn-racing-hover bg-racing text-ink-light'
                        : 'btn-ghost-hover border border-white/15 bg-graphite-deep text-ink-light'
                    }`}
                  >
                    <span>Book {tier.name}</span>
                    <ArrowRightIcon className="btn-arrow" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        {/* Visual + Exterior/Interior Checklist Split */}
        <div className="mt-6 grid gap-6 overflow-hidden rounded-2xl border border-white/10 bg-graphite-deep p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-white/10 bg-graphite lg:col-span-5">
            <img
              src={detailService.image.src}
              alt={detailService.image.alt}
              width={detailService.image.width}
              height={detailService.image.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover select-none"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-light uppercase">
                Exterior Studio Protocol
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {DETAIL_CHECKLISTS.exterior.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-snug text-ink-light-muted"
                  >
                    <CheckIcon className="mt-0.5 text-titanium" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-light uppercase">
                Interior Cabin Protocol
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {DETAIL_CHECKLISTS.interior.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-snug text-ink-light-muted"
                  >
                    <CheckIcon className="mt-0.5 text-titanium" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
