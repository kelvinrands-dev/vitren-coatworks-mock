import { QUOTE_TIMEFRAMES, formatCurrency, getVehicleSize } from '../../data/services'

function formatEstimateHeadline(estimate) {
  if (estimate.mode === 'recommend') return 'Custom Quote'
  if (estimate.mode === 'empty') return '$0'
  if (estimate.isExact) return formatCurrency(estimate.min)
  return `${formatCurrency(estimate.min)} – ${formatCurrency(estimate.max)}`
}

function getMultiplierBadge(multiplier) {
  if (multiplier <= 1) return 'Base Rate'
  return `+${Math.round((multiplier - 1) * 100)}%`
}

export function MobileEstimateStrip({
  estimate,
  sizeId,
  quickAction,
  onQuickAction,
}) {
  const activeSize = getVehicleSize(sizeId)
  const headline = formatEstimateHeadline(estimate)

  return (
    <div className="sticky top-[65px] z-20 border-y border-white/10 bg-graphite-deep/95 text-ink-light lg:hidden">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-2.5 px-4 py-2 sm:px-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
            />
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-ink-light-muted uppercase">
              Live Ballpark
            </span>
          </div>
          <p className="truncate font-mono text-[11px] text-ink-light-muted">
            {activeSize.shortLabel}
            {estimate.lineItems.length > 0
              ? ` · ${estimate.lineItems.length} ${
                  estimate.lineItems.length === 1 ? 'service' : 'services'
                }`
              : estimate.mode === 'recommend'
                ? ' · Studio Bay Audit'
                : ' · Select services'}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <div
            key={`${headline}-${sizeId}`}
            className="price-settle font-mono text-base font-semibold tracking-[-0.02em] text-ink-light tabular-nums sm:text-lg"
          >
            {headline}
          </div>

          {quickAction && (
            <button
              type="button"
              onClick={onQuickAction}
              className={`btn-transition btn-press inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 text-xs font-semibold ${
                quickAction.isReady
                  ? 'btn-racing-hover bg-racing text-ink-light'
                  : 'border border-white/15 bg-graphite text-ink-light'
              }`}
            >
              <span>{quickAction.mobileLabel}</span>
              <span aria-hidden="true" className="font-mono text-[11px]">
                {quickAction.isReady ? '→' : '↓'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export function DesktopFloatingEstimateBar({
  visible,
  estimate,
  sizeId,
  vehicleModel,
  quickAction,
  onQuickAction,
}) {
  const activeSize = getVehicleSize(sizeId)
  const headline = formatEstimateHeadline(estimate)
  const scopeText =
    estimate.lineItems.length > 0
      ? `${estimate.lineItems.length} ${
          estimate.lineItems.length === 1 ? 'service' : 'services'
        }`
      : estimate.mode === 'recommend'
        ? 'Studio Bay Audit'
        : 'Select services'

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      data-visible={visible ? 'true' : 'false'}
      className="quote-floating-bar fixed inset-x-0 top-[65px] z-30 hidden border-b border-white/12 bg-graphite-deep/98 text-ink-light shadow-[0_12px_28px_rgba(8,9,12,0.42)] lg:block"
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-6 px-8 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
            />
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-ink-light-muted uppercase">
              Live Ballpark
            </span>
          </div>

          <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-white/12" />

          <span className="shrink-0 rounded border border-white/12 bg-graphite px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-ink-light tabular-nums uppercase">
            {activeSize.shortLabel}
          </span>

          {vehicleModel.trim() && (
            <span className="truncate text-xs font-medium text-ink-light-muted">
              {vehicleModel.trim()}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-6">
          <div className="flex items-center gap-3 font-mono text-[11px] text-ink-light-muted tabular-nums">
            <span>{scopeText}</span>
            {estimate.estimatedBayTime !== '—' && (
              <>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <span>Est. {estimate.estimatedBayTime}</span>
              </>
            )}
          </div>

          <div
            key={`${headline}-${sizeId}`}
            className="price-settle font-mono text-xl font-semibold tracking-[-0.02em] text-ink-light tabular-nums"
          >
            {headline}
          </div>

          {quickAction && (
            <button
              type="button"
              onClick={onQuickAction}
              className={`btn-transition btn-press inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold ${
                quickAction.isReady
                  ? 'btn-racing-hover bg-racing text-ink-light'
                  : 'border border-white/15 bg-graphite text-ink-light hover:border-white/25 hover:bg-graphite-surface'
              }`}
            >
              <span>{quickAction.desktopLabel}</span>
              <span aria-hidden="true" className="font-mono text-[11px]">
                {quickAction.isReady ? '→' : '↓'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function QuoteEstimatePanel({
  estimate,
  sizeId,
  vehicleModel,
  timeframe,
  panelRef,
  quickAction,
  onQuickAction,
}) {
  const activeSize = getVehicleSize(sizeId)
  const activeTimeframe =
    QUOTE_TIMEFRAMES.find((item) => item.id === timeframe) ?? QUOTE_TIMEFRAMES[0]
  const headline = formatEstimateHeadline(estimate)

  const subtitle =
    estimate.mode === 'recommend'
      ? 'Confirmed after a 10-minute high-CRI bay inspection.'
      : estimate.mode === 'empty'
        ? 'Select one or more services to calculate.'
        : estimate.isExact
          ? `Exact package rate for ${activeSize.shortLabel}.`
          : `Estimated studio range for ${activeSize.shortLabel}.`

  return (
    <aside
      ref={panelRef}
      aria-label="Live studio estimate"
      className="hidden lg:block"
    >
      <div className="rounded-2xl border border-graphite-border bg-graphite p-6 text-ink-light shadow-[0_20px_44px_rgba(14,16,20,0.16)]">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
            />
            <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light uppercase">
              Live Ballpark
            </span>
          </div>
          <span className="rounded border border-white/12 bg-graphite-deep px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-ink-light-muted tabular-nums uppercase">
            {activeSize.shortLabel} · {getMultiplierBadge(activeSize.multiplier)}
          </span>
        </div>

        {/* Primary Price Readout */}
        <div className="border-b border-white/10 py-5">
          <div
            key={`${headline}-${sizeId}`}
            className="price-settle font-mono text-[34px] leading-none font-semibold tracking-[-0.03em] text-ink-light tabular-nums"
          >
            {headline}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-light-muted">
            {subtitle}
          </p>
        </div>

        {/* Itemized Scope */}
        <div className="border-b border-white/10 py-4">
          <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-ink-light-muted uppercase">
            Configured Scope
          </p>

          {estimate.mode === 'recommend' ? (
            <div className="mt-2.5 rounded-lg border border-white/10 bg-graphite-deep p-3">
              <p className="text-xs font-semibold text-ink-light">
                Studio Paint &amp; Protection Audit
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-light-muted">
                We will measure clear-coat depth and recommend the right
                correction + SiO2 package on arrival.
              </p>
            </div>
          ) : estimate.lineItems.length > 0 ? (
            <ul className="mt-2.5 space-y-2.5">
              {estimate.lineItems.map((item) => (
                <li
                  key={item.serviceId}
                  className="flex items-start justify-between gap-3 text-xs"
                >
                  <span className="text-ink-light/92">{item.label}</span>
                  <span className="shrink-0 font-mono font-medium text-ink-light tabular-nums">
                    {item.isExact
                      ? formatCurrency(item.min)
                      : `${formatCurrency(item.min)}–${formatCurrency(item.max)}`}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-xs text-ink-light-muted">
              No services selected yet.
            </p>
          )}
        </div>

        {/* Telemetry Rows */}
        <dl className="space-y-2.5 border-b border-white/10 py-4 text-xs">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
              Vehicle
            </dt>
            <dd className="max-w-[210px] truncate text-right font-medium text-ink-light">
              {vehicleModel.trim() || 'Not entered yet'}
            </dd>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
              Est. Bay Time
            </dt>
            <dd className="font-mono font-medium text-ink-light tabular-nums">
              {estimate.estimatedBayTime}
            </dd>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
              Drop-Off Window
            </dt>
            <dd className="font-mono font-medium text-ink-light">
              {activeTimeframe.label}
            </dd>
          </div>
        </dl>

        {/* Quick Contextual Action */}
        {quickAction && (
          <div className="border-b border-white/10 py-4">
            <button
              type="button"
              onClick={onQuickAction}
              className={`btn-transition btn-press inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold tracking-[0.01em] sm:text-[13px] ${
                quickAction.isReady
                  ? 'btn-racing-hover bg-racing text-ink-light'
                  : 'border border-white/15 bg-graphite-deep text-ink-light hover:border-white/25 hover:bg-graphite-surface'
              }`}
            >
              <span>{quickAction.desktopLabel}</span>
              <span aria-hidden="true" className="font-mono text-xs">
                {quickAction.isReady ? '→' : '↓'}
              </span>
            </button>
          </div>
        )}

        {/* Direct Studio Contact */}
        <div className="pt-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
            Prefer to talk to a specialist?
          </p>
          <a
            href="tel:+14805550194"
            className="btn-transition cta-tel-hover btn-press mt-2.5 inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-white/12 bg-graphite-deep px-3.5 text-xs font-medium text-ink-light"
          >
            <span>Call Scottsdale Studio</span>
            <span className="font-mono font-semibold tabular-nums">
              (480) 555-0194
            </span>
          </a>
          <p className="mt-2.5 text-[11px] leading-relaxed text-ink-light-muted">
            15420 N Hayden Rd, Suite 108 · Scottsdale, AZ 85260
          </p>
        </div>
      </div>
    </aside>
  )
}
