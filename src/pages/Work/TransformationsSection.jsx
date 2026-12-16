import { Link } from 'react-router-dom'
import BeforeAfterSlider from '../../components/ui/BeforeAfterSlider'
import { BEFORE_AFTER_CASES } from '../../data/builds'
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

export default function TransformationsSection() {
  return (
    <section
      id="transformations"
      aria-labelledby="transformations-heading"
      className="scroll-mt-20 border-t border-studio-border bg-studio text-ink-dark"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
        <header className="max-w-[680px]">
          <h2
            id="transformations-heading"
            className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
          >
            50/50 Inspection Lab.
          </h2>
          <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[15px]">
            Drag the inspection line or use keyboard arrow keys to compare
            incoming vehicle defects against finished studio clarity.
          </p>
        </header>

        <div className="mt-7 grid gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
          {BEFORE_AFTER_CASES.map((item, index) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-studio-border bg-studio-surface p-4 sm:p-5"
            >
              <div>
                <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg leading-tight font-bold tracking-[-0.02em] text-ink-dark sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-ink-dark-muted sm:text-[13px]">
                      {item.vehicle}
                    </p>
                  </div>
                  <span className="rounded border border-studio-border bg-studio px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-ink-dark-muted tabular-nums uppercase">
                    {item.code}
                  </span>
                </div>

                <BeforeAfterSlider
                  beforeSrc={item.beforeSrc}
                  afterSrc={item.afterSrc}
                  beforeAlt={item.beforeAlt}
                  afterAlt={item.afterAlt}
                  width={item.width}
                  height={item.height}
                  beforeLabel={item.beforeLabel}
                  afterLabel={item.afterLabel}
                  ariaLabel={`Compare before and after for ${item.title}`}
                  initialPosition={50}
                  variant="framed"
                  autoHint={index === 0}
                  loading="eager"
                />

                <dl className="mt-4 grid grid-cols-3 divide-x divide-studio-border border-y border-studio-border py-3">
                  {item.metrics.map((metric, mIndex) => (
                    <div
                      key={metric.label}
                      className={
                        mIndex === 0
                          ? 'pr-2.5 sm:pr-4'
                          : mIndex === item.metrics.length - 1
                            ? 'pl-2.5 sm:pl-4'
                            : 'px-2.5 sm:px-4'
                      }
                    >
                      <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-dark-muted uppercase">
                        {metric.label}
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs font-semibold tracking-[-0.02em] text-ink-dark tabular-nums sm:text-sm">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-3.5 text-sm leading-relaxed text-ink-dark-muted">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 pt-1">
                <Link
                  to={buildQuoteUrl({
                    service: item.category,
                    size: item.vehicleSizeId,
                  })}
                  className="btn-transition btn-obsidian-hover btn-press btn-arrow-trigger inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-ink-dark px-5 text-sm font-semibold text-ink-light sm:w-auto"
                >
                  <span>Quote Similar Result</span>
                  <ArrowRightIcon className="btn-arrow" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
