import VehicleSizeToggle from '../../components/ui/VehicleSizeToggle'
import {
  CORE_SERVICES,
  QUOTE_TIMEFRAMES,
  formatCurrency,
  getAdjustedPrice,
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
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StepHeader({ index, title, subtitle }) {
  return (
    <div className="flex flex-col gap-1 border-b border-studio-border pb-4">
      <div className="flex items-baseline gap-2.5">
        <span className="font-mono text-xs font-semibold tracking-[0.08em] text-racing tabular-nums">
          {index}
        </span>
        <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-ink-dark sm:text-xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-xs leading-relaxed text-ink-dark-muted sm:text-[13px]">
          {subtitle}
        </p>
      )}
    </div>
  )
}

function getServicePriceLabel(service, sizeId, selectedTierId) {
  if (selectedTierId) {
    const chosen = service.tiers.find((item) => item.id === selectedTierId)
    if (chosen) {
      return formatCurrency(getAdjustedPrice(chosen.basePrice, sizeId))
    }
  }

  const prices = service.tiers.map((tier) =>
    getAdjustedPrice(tier.basePrice, sizeId),
  )
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  if (min === max) return formatCurrency(min)
  return `${formatCurrency(min)}–${formatCurrency(max)}`
}

export default function QuoteEstimatorForm({
  selectedSize,
  onSizeChange,
  vehicleModel,
  onVehicleModelChange,
  selectedServices,
  selectedTiers,
  onToggleService,
  onSelectTier,
  recommendMode,
  onToggleRecommendMode,
  timeframe,
  onTimeframeChange,
  notes,
  onNotesChange,
  contact,
  onContactChange,
  errors,
  onSubmit,
}) {
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="space-y-6"
      aria-label="Studio quote estimator"
    >
      {/* 01 / Vehicle Size & Model */}
      <section
        id="step-vehicle"
        aria-labelledby="step-vehicle-heading"
        className="scroll-mt-32 rounded-2xl border border-studio-border bg-studio-surface p-5 sm:p-6"
      >
        <StepHeader
          index="01"
          title="Vehicle Size & Model"
          subtitle="Package pricing scales cleanly by vehicle footprint and clear-coat surface area."
        />

        <div className="mt-5 space-y-5">
          <div>
            <span
              id="step-vehicle-heading"
              className="mb-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink-dark-muted uppercase"
            >
              Vehicle Size Class
            </span>
            <VehicleSizeToggle
              tone="light"
              value={selectedSize}
              onChange={onSizeChange}
              idPrefix="quote-size"
            />
          </div>

          <div>
            <label
              htmlFor="quote-vehicle-model"
              className="mb-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink-dark-muted uppercase"
            >
              Year / Make / Model <span className="text-racing">*</span>
            </label>
            <input
              id="quote-vehicle-model"
              name="vehicleModel"
              type="text"
              required
              value={vehicleModel}
              onChange={(event) => onVehicleModelChange(event.target.value)}
              placeholder="e.g. 2024 Porsche 911 Carrera"
              aria-invalid={Boolean(errors.vehicleModel)}
              aria-describedby={
                errors.vehicleModel ? 'quote-vehicle-model-error' : undefined
              }
              className={`min-h-[48px] w-full rounded-lg border bg-studio px-3.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/70 ${
                errors.vehicleModel
                  ? 'border-racing'
                  : 'border-studio-border focus:border-graphite'
              }`}
            />
            {errors.vehicleModel && (
              <p
                id="quote-vehicle-model-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-racing"
              >
                {errors.vehicleModel}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 02 / Protection & Services */}
      <section
        id="step-services"
        aria-labelledby="step-services-heading"
        className="scroll-mt-32 rounded-2xl border border-studio-border bg-studio-surface p-5 sm:p-6"
      >
        <div className="flex flex-col gap-1 border-b border-studio-border pb-4">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-semibold tracking-[0.08em] text-racing tabular-nums">
              02
            </span>
            <h2
              id="step-services-heading"
              className="font-display text-lg font-bold tracking-[-0.02em] text-ink-dark sm:text-xl"
            >
              Protection &amp; Services
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-ink-dark-muted sm:text-[13px]">
            Select one or more studio services—or let our Scottsdale lead
            technician inspect and recommend.
          </p>
        </div>

        <div className="mt-5 space-y-3" id="quote-services-group">
          {CORE_SERVICES.map((service) => {
            const isSelected = !recommendMode && selectedServices.includes(service.id)
            const activeTierId = selectedTiers[service.id] ?? null
            const priceText = getServicePriceLabel(
              service,
              selectedSize,
              activeTierId,
            )

            return (
              <div
                key={service.id}
                className={`rounded-xl border transition-colors duration-150 ${
                  isSelected
                    ? 'border-graphite-border bg-graphite text-ink-light'
                    : 'quote-service-card border-studio-border bg-studio-surface text-ink-dark'
                }`}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onToggleService(service.id)}
                  className="btn-press flex min-h-[68px] w-full items-start justify-between gap-4 rounded-xl p-4 text-left sm:items-center sm:p-4.5"
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-150 sm:mt-0 ${
                        isSelected
                          ? 'border-racing bg-racing text-ink-light'
                          : 'border-studio-border bg-studio text-transparent'
                      }`}
                    >
                      <CheckIcon />
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-[15px] font-bold tracking-[-0.015em] sm:text-base">
                          {service.name}
                        </span>
                        <span
                          className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                            isSelected
                              ? 'text-ink-light-muted'
                              : 'text-ink-dark-muted'
                          }`}
                        >
                          {service.bayCode}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isSelected
                            ? 'text-ink-light-muted'
                            : 'text-ink-dark-muted'
                        }`}
                      >
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <span
                    key={`${service.id}-${selectedSize}-${activeTierId ?? 'range'}`}
                    className={`price-settle shrink-0 font-mono text-sm font-semibold tracking-[-0.02em] tabular-nums sm:text-[15px] ${
                      isSelected ? 'text-ink-light' : 'text-ink-dark'
                    }`}
                  >
                    {priceText}
                  </span>
                </button>

                {/* Inline tier refinement pills when service is active */}
                {isSelected && service.tiers?.length > 0 && (
                  <div className="border-t border-white/10 px-4 pt-3 pb-3.5">
                    <p className="mb-2 font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                      Optional Tier Refinement
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        aria-pressed={!activeTierId}
                        onClick={() => onSelectTier(service.id, null)}
                        className={`quote-choice-pill btn-press inline-flex min-h-[40px] items-center rounded-lg border px-3 font-mono text-[11px] font-medium tabular-nums transition-colors duration-150 ${
                          !activeTierId
                            ? 'border-studio-surface bg-studio-surface text-ink-dark'
                            : 'border-white/15 bg-graphite-deep text-ink-light-muted hover:text-ink-light'
                        }`}
                      >
                        All Tiers (Range)
                      </button>

                      {service.tiers.map((tier) => {
                        const isTierActive = activeTierId === tier.id
                        const tierPrice = formatCurrency(
                          getAdjustedPrice(tier.basePrice, selectedSize),
                        )

                        return (
                          <button
                            key={tier.id}
                            type="button"
                            aria-pressed={isTierActive}
                            onClick={() => onSelectTier(service.id, tier.id)}
                            className={`quote-choice-pill btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 ${
                              isTierActive
                                ? 'border-studio-surface bg-studio-surface text-ink-dark'
                                : 'border-white/15 bg-graphite-deep text-ink-light-muted hover:text-ink-light'
                            }`}
                          >
                            {isTierActive && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                              />
                            )}
                            <span>{tier.name}</span>
                            <span
                              className={`font-mono text-[11px] tabular-nums ${
                                isTierActive
                                  ? 'text-ink-dark-muted'
                                  : 'text-ink-light/85'
                              }`}
                            >
                              {tierPrice}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}

          {/* Consultation Fallback Option */}
          <button
            type="button"
            aria-pressed={recommendMode}
            onClick={onToggleRecommendMode}
            className={`btn-press flex min-h-[64px] w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors duration-150 sm:items-center sm:p-4.5 ${
              recommendMode
                ? 'border-graphite-border bg-graphite text-ink-light'
                : 'quote-service-card border-studio-border bg-studio text-ink-dark'
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-150 sm:mt-0 ${
                  recommendMode
                    ? 'border-racing bg-racing text-ink-light'
                    : 'border-studio-border bg-studio-surface text-transparent'
                }`}
              >
                <CheckIcon />
              </span>
              <div>
                <span className="font-display text-[15px] font-bold tracking-[-0.015em] sm:text-base">
                  Not Sure — Recommend for Me
                </span>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    recommendMode
                      ? 'text-ink-light-muted'
                      : 'text-ink-dark-muted'
                  }`}
                >
                  Our Scottsdale lead technician will inspect your clear coat
                  under high-CRI lights and build a tailored plan.
                </p>
              </div>
            </div>

            <span
              className={`shrink-0 font-mono text-xs font-semibold tracking-[0.04em] uppercase ${
                recommendMode ? 'text-ink-light' : 'text-ink-dark-muted'
              }`}
            >
              Bay Audit
            </span>
          </button>

          {errors.services && (
            <p role="alert" className="text-xs font-medium text-racing">
              {errors.services}
            </p>
          )}
        </div>
      </section>

      {/* 03 / Preferred Drop-Off Timing */}
      <section
        id="step-timing"
        aria-labelledby="step-timing-heading"
        className="scroll-mt-32 rounded-2xl border border-studio-border bg-studio-surface p-5 sm:p-6"
      >
        <StepHeader
          index="03"
          title="Preferred Drop-Off Timing"
          subtitle="Select your target window so we can reserve climate-controlled bay space."
        />

        <div className="mt-5 space-y-5">
          <div
            role="radiogroup"
            aria-labelledby="step-timing-heading"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <span id="step-timing-heading" className="sr-only">
              Preferred drop-off timeframe
            </span>
            {QUOTE_TIMEFRAMES.map((item) => {
              const isSelected = timeframe === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onTimeframeChange(item.id)}
                  className={`btn-press flex min-h-[54px] flex-col items-start justify-center rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-graphite-border bg-graphite text-ink-light'
                      : 'quote-service-card border-studio-border bg-studio text-ink-dark'
                  }`}
                >
                  <span className="flex items-center gap-2 text-[13px] font-semibold">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        isSelected ? 'bg-racing-signal' : 'bg-ink-dark/20'
                      }`}
                    />
                    {item.label}
                  </span>
                  <span
                    className={`mt-0.5 pl-3.5 font-mono text-[10px] tracking-[0.04em] uppercase ${
                      isSelected
                        ? 'text-ink-light-muted'
                        : 'text-ink-dark-muted'
                    }`}
                  >
                    {item.note}
                  </span>
                </button>
              )
            })}
          </div>

          <div>
            <label
              htmlFor="quote-notes"
              className="mb-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink-dark-muted uppercase"
            >
              Vehicle / Paint Notes (Optional)
            </label>
            <textarea
              id="quote-notes"
              name="notes"
              rows={2}
              value={notes}
              onChange={(event) => onNotesChange(event.target.value)}
              placeholder="e.g. Brand-new delivery, dark metallic swirls, front-clip PPF already installed..."
              className="w-full rounded-lg border border-studio-border bg-studio px-3.5 py-2.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/70 focus:border-graphite"
            />
          </div>
        </div>
      </section>

      {/* 04 / Contact Details */}
      <section
        id="step-contact"
        aria-labelledby="step-contact-heading"
        className="scroll-mt-32 rounded-2xl border border-studio-border bg-studio-surface p-5 sm:p-6"
      >
        <div className="flex flex-col gap-1 border-b border-studio-border pb-4">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-semibold tracking-[0.08em] text-racing tabular-nums">
              04
            </span>
            <h2
              id="step-contact-heading"
              className="font-display text-lg font-bold tracking-[-0.02em] text-ink-dark sm:text-xl"
            >
              Contact Details
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-ink-dark-muted sm:text-[13px]">
            Where should we send your written Scottsdale studio estimate and
            bay availability?
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="quote-name"
              className="mb-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink-dark-muted uppercase"
            >
              Full Name <span className="text-racing">*</span>
            </label>
            <input
              id="quote-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={contact.name}
              onChange={(event) =>
                onContactChange('name', event.target.value)
              }
              placeholder="Marcus Vance"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'quote-name-error' : undefined}
              className={`min-h-[48px] w-full rounded-lg border bg-studio px-3.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/70 ${
                errors.name
                  ? 'border-racing'
                  : 'border-studio-border focus:border-graphite'
              }`}
            />
            {errors.name && (
              <p
                id="quote-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-racing"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-email"
              className="mb-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink-dark-muted uppercase"
            >
              Email Address <span className="text-racing">*</span>
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={contact.email}
              onChange={(event) =>
                onContactChange('email', event.target.value)
              }
              placeholder="marcus@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'quote-email-error' : undefined}
              className={`min-h-[48px] w-full rounded-lg border bg-studio px-3.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/70 ${
                errors.email
                  ? 'border-racing'
                  : 'border-studio-border focus:border-graphite'
              }`}
            />
            {errors.email && (
              <p
                id="quote-email-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-racing"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-phone"
              className="mb-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink-dark-muted uppercase"
            >
              Phone Number <span className="text-racing">*</span>
            </label>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={contact.phone}
              onChange={(event) =>
                onContactChange('phone', event.target.value)
              }
              placeholder="(480) 555-0142"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
              className={`min-h-[48px] w-full rounded-lg border bg-studio px-3.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/70 ${
                errors.phone
                  ? 'border-racing'
                  : 'border-studio-border focus:border-graphite'
              }`}
            />
            {errors.phone && (
              <p
                id="quote-phone-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-racing"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6">
          <button
            type="submit"
            className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-racing px-6 text-sm font-semibold text-ink-light sm:text-[15px]"
          >
            <span>Request Exact Studio Quote</span>
            <ArrowRightIcon className="btn-arrow" />
          </button>
          <p className="mt-2.5 text-center font-mono text-[11px] tracking-[0.03em] text-ink-dark-muted">
            No deposit required · Exact quote confirmed within 2 business hours.
          </p>
        </div>
      </section>
    </form>
  )
}
