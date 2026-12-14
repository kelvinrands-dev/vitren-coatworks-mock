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

export default function PaintCorrectionSection({ selectedSize }) {
  const correctionService =
    CORE_SERVICES.find((service) => service.id === 'paint-correction') ??
    CORE_SERVICES[1]
  const activeSize = getVehicleSize(selectedSize)

  return (
    <section
      id="paint-correction"
      aria-labelledby="paint-correction-heading"
      className="scroll-mt-20 border-t border-studio-border bg-studio text-ink-dark"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-10 xl:py-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <header className="max-w-[680px]">
            <h2
              id="paint-correction-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Machine Paint Correction.
            </h2>
            <p className="mt-2.5 max-w-[64ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[15px]">
              Ceramic coating locks in whatever clear-coat condition sits
              underneath—machine leveling removes swirls before protection goes
              on.
            </p>
          </header>

          <div className="font-mono text-xs font-medium tracking-[0.06em] text-ink-dark-muted tabular-nums uppercase">
            {correctionService.bayCode} · {activeSize.shortLabel}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch">
          {/* Studio visual + inspection note */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-studio-border bg-studio-surface lg:col-span-5">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-graphite-deep">
              <img
                src={correctionService.image.src}
                alt={correctionService.image.alt}
                width={correctionService.image.width}
                height={correctionService.image.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(32,33,38,0.82) 0%, rgba(32,33,38,0.12) 45%, transparent 72%)',
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light uppercase">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-racing-signal"
                  />
                  High-CRI Inspection Bay
                </span>
                <span>Up to 95% Cut</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink-dark">
                  Measured Clear-Coat Safety
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dark-muted">
                  Every panel is mapped with an ultrasonic paint-depth gauge
                  before a pad touches the surface—leveling defects without
                  compromising OEM UV clear coat.
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-studio-border pt-4 font-mono text-[11px] text-ink-dark-muted uppercase">
                <span>Pair with 5-Yr Ceramic</span>
                <Link
                  to="/work"
                  className="font-semibold text-ink-dark underline-offset-4 hover:underline"
                >
                  See 50/50 Results →
                </Link>
              </div>
            </div>
          </div>

          {/* 1-Stage vs 2-Stage Tier Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {correctionService.tiers.map((tier) => {
              const adjustedPrice = getAdjustedPrice(
                tier.basePrice,
                selectedSize,
              )
              const isRecommended = Boolean(tier.recommended)
              const quoteHref = buildQuoteUrl({
                service: correctionService.id,
                tier: tier.id,
                size: selectedSize,
              })

              return (
                <article
                  key={tier.id}
                  className={`flex flex-col rounded-2xl border p-6 ${
                    isRecommended
                      ? 'border-graphite-border bg-graphite text-ink-light'
                      : 'light-card-hover border-studio-border bg-studio-surface text-ink-dark'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`font-display text-xl font-bold tracking-[-0.02em] ${
                        isRecommended ? 'text-ink-light' : 'text-ink-dark'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {isRecommended && (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-white/15 bg-graphite-deep px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink-light uppercase">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-racing-signal"
                        />
                        Popular
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isRecommended
                        ? 'text-ink-light-muted'
                        : 'text-ink-dark-muted'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <div
                    className={`mt-5 flex items-baseline justify-between border-y py-3.5 ${
                      isRecommended
                        ? 'border-white/10'
                        : 'border-studio-border'
                    }`}
                  >
                    <span
                      key={`${tier.id}-${selectedSize}`}
                      className={`price-settle font-mono text-[28px] leading-none font-semibold tracking-[-0.03em] tabular-nums ${
                        isRecommended ? 'text-ink-light' : 'text-ink-dark'
                      }`}
                    >
                      {formatCurrency(adjustedPrice)}
                    </span>
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isRecommended
                          ? 'text-ink-light-muted'
                          : 'text-ink-dark-muted'
                      }`}
                    >
                      {tier.defectRemoval} Swirl Cut · {tier.bayTime}
                    </span>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {tier.included.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm"
                      >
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
                              ? 'text-ink-light/90'
                              : 'text-ink-dark/90'
                          }
                        >
                          {step}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <Link
                      to={quoteHref}
                      className={`btn-transition btn-press btn-arrow-trigger inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold ${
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
      </div>
    </section>
  )
}
