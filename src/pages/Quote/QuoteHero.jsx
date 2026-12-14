const STUDIO_ASSURANCE = [
  { label: 'Response', value: '< 2 Bus. Hrs' },
  { label: 'Estimate', value: 'No-Obligation' },
  { label: 'Inspection', value: 'Free Depth Audit' },
]

export default function QuoteHero({ handoffSummary, onResetHandoff }) {
  return (
    <section
      aria-labelledby="quote-page-heading"
      className="relative overflow-x-clip bg-graphite text-ink-light"
    >
      {/* Overhead matte-graphite studio softbox radial illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 50% 0%, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.015) 44%, transparent 76%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-9 pb-8 sm:px-6 sm:pt-11 sm:pb-9 lg:px-8 lg:pt-10 lg:pb-10">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <h1
              id="quote-page-heading"
              className="text-balance font-display text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.04] font-bold tracking-[-0.03em] text-ink-light"
            >
              Get Your Studio Estimate.
            </h1>
            <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
              Configure your vehicle and protection goals for an instant
              Scottsdale ballpark—no obligation, under 30 seconds.
            </p>
          </div>

          <div className="lg:col-span-5">
            <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-graphite-surface">
              {STUDIO_ASSURANCE.map((item) => (
                <div key={item.label} className="px-3 py-3 sm:px-4 sm:py-3.5">
                  <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-semibold tracking-[-0.02em] text-ink-light tabular-nums sm:text-[13px]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {handoffSummary && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-graphite-deep px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
              />
              <p className="font-mono text-xs tracking-[0.04em] text-ink-light">
                <span className="text-ink-light-muted uppercase">Pre-loaded:</span>{' '}
                {handoffSummary}
              </p>
            </div>

            <button
              type="button"
              onClick={onResetHandoff}
              className="btn-transition btn-ghost-hover btn-press inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-graphite px-3.5 font-mono text-[11px] font-medium tracking-[0.06em] text-ink-light-muted uppercase hover:text-ink-light"
            >
              Reset Selection
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
