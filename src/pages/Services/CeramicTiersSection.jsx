import { Link } from 'react-router-dom'
import {
  CORE_SERVICES,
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

export default function CeramicTiersSection({ selectedSize }) {
  const ceramicService =
    CORE_SERVICES.find((service) => service.id === 'ceramic-coating') ??
    CORE_SERVICES[0]
  const activeSize = getVehicleSize(selectedSize)

  return (
    <section
      id="ceramic-coating"
      aria-labelledby="ceramic-tiers-heading"
      className="scroll-mt-20 border-t border-studio-border bg-studio text-ink-dark"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-10 xl:py-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <header className="max-w-[680px]">
            <h2
              id="ceramic-tiers-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Ceramic Coating Tiers.
            </h2>
            <p className="mt-2.5 max-w-[64ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[15px]">
              9H SiO2 glass protection cured inside our climate-controlled
              Scottsdale bay—priced for {activeSize.label}.
            </p>
          </header>

          <div className="font-mono text-xs font-medium tracking-[0.06em] text-ink-dark-muted tabular-nums uppercase">
            {ceramicService.bayCode} · {activeSize.shortLabel}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-3 lg:items-stretch xl:gap-6">
          {ceramicService.tiers.map((tier) => {
            const adjustedPrice = getAdjustedPrice(tier.basePrice, selectedSize)
            const isRecommended = Boolean(tier.recommended)
            const quoteHref = buildQuoteUrl({
              service: ceramicService.id,
              tier: tier.id,
              size: selectedSize,
            })

            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-2xl border p-6 sm:p-7 ${
                  isRecommended
                    ? 'border-graphite-border bg-graphite text-ink-light shadow-[0_20px_44px_rgba(14,16,20,0.16)]'
                    : 'light-card-hover border-studio-border bg-studio-surface text-ink-dark'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3
                      className={`font-display text-xl font-bold tracking-[-0.02em] sm:text-[22px] ${
                        isRecommended ? 'text-ink-light' : 'text-ink-dark'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        isRecommended
                          ? 'text-ink-light-muted'
                          : 'text-ink-dark-muted'
                      }`}
                    >
                      {tier.bestFor}
                    </p>
                  </div>

                  {isRecommended && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-white/15 bg-graphite-deep px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-ink-light uppercase">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-racing-signal"
                      />
                      Recommended
                    </span>
                  )}
                </div>

                {/* Calibrated price readout */}
                <div
                  className={`mt-6 flex items-baseline justify-between border-y py-4 ${
                    isRecommended ? 'border-white/10' : 'border-studio-border'
                  }`}
                >
                  <div>
                    <span
                      key={`${tier.id}-${selectedSize}`}
                      className={`price-settle inline-block font-mono text-3xl leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[34px] ${
                        isRecommended ? 'text-ink-light' : 'text-ink-dark'
                      }`}
                    >
                      {formatCurrency(adjustedPrice)}
                    </span>
                    <span
                      className={`ml-2 font-mono text-[11px] tracking-[0.06em] uppercase ${
                        isRecommended
                          ? 'text-ink-light-muted'
                          : 'text-ink-dark-muted'
                      }`}
                    >
                      {activeSize.shortLabel}
                    </span>
                  </div>
                </div>

                {/* Spec telemetry strip */}
                <dl
                  className={`grid grid-cols-2 gap-3 border-b py-3.5 font-mono text-xs ${
                    isRecommended ? 'border-white/10' : 'border-studio-border'
                  }`}
                >
                  <div>
                    <dt
                      className={`text-[10px] tracking-[0.08em] uppercase ${
                        isRecommended
                          ? 'text-ink-light-muted'
                          : 'text-ink-dark-muted'
                      }`}
                    >
                      Warranty
                    </dt>
                    <dd
                      className={`mt-0.5 font-semibold tabular-nums ${
                        isRecommended ? 'text-ink-light' : 'text-ink-dark'
                      }`}
                    >
                      {tier.warranty}
                    </dd>
                  </div>
                  <div>
                    <dt
                      className={`text-[10px] tracking-[0.08em] uppercase ${
                        isRecommended
                          ? 'text-ink-light-muted'
                          : 'text-ink-dark-muted'
                      }`}
                    >
                      Bay Time
                    </dt>
                    <dd
                      className={`mt-0.5 font-semibold tabular-nums ${
                        isRecommended ? 'text-ink-light' : 'text-ink-dark'
                      }`}
                    >
                      {tier.bayTime}
                    </dd>
                  </div>
                </dl>

                {/* Coverage list */}
                <div className="mt-5 flex-1">
                  <p
                    className={`font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${
                      isRecommended
                        ? 'text-titanium'
                        : 'text-ink-dark-muted'
                    }`}
                  >
                    {tier.coatingSpec}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {tier.coverage.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <CheckIcon
                          className={`mt-0.5 ${
                            isRecommended
                              ? 'text-racing-signal'
                              : 'text-ink-dark'
                          }`}
                        />
                        <span
                          className={
                            isRecommended
                              ? 'text-ink-light/92'
                              : 'text-ink-dark/90'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <Link
                    to={quoteHref}
                    className={`btn-transition btn-press btn-arrow-trigger inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold ${
                      isRecommended
                        ? 'btn-racing-hover bg-racing text-ink-light'
                        : 'btn-obsidian-hover bg-graphite text-ink-light'
                    }`}
                  >
                    <span>Select {tier.name}</span>
                    <ArrowRightIcon className="btn-arrow" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
