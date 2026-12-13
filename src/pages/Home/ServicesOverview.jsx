import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CORE_SERVICES, formatCurrency } from '../../data/services'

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

function ServiceSpecStrip({ specs, className = '' }) {
  return (
    <dl
      className={`grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 ${className}`}
    >
      {specs.map((spec, index) => (
        <div
          key={spec.label}
          className={`flex flex-col justify-between ${
            index === 0 ? 'pr-3 sm:pr-4' : 'px-3 sm:px-4'
          } ${index === specs.length - 1 ? 'pr-0' : ''}`}
        >
          <dt className="font-mono text-[10px] leading-tight tracking-[0.08em] text-ink-light-muted uppercase">
            {spec.label}
          </dt>
          <dd className="mt-1 font-mono text-xs leading-none font-semibold tracking-[-0.02em] text-ink-light tabular-nums sm:text-[14px]">
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default function ServicesOverview() {
  const [activeId, setActiveId] = useState(CORE_SERVICES[0].id)
  const [switchCount, setSwitchCount] = useState(0)
  const [litCardIds, setLitCardIds] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      (typeof window.IntersectionObserver === 'undefined' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return CORE_SERVICES.map((service) => service.id)
    }
    return []
  })
  const sectionRef = useRef(null)
  const tabRefs = useRef([])
  const mobileCardRefs = useRef([])

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof window === 'undefined') return undefined

    const minHeightQuery = window.matchMedia('(min-height: 580px)')
    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const updateStickyTop = () => {
      if (!minHeightQuery.matches || reducedMotionQuery.matches) {
        el.style.top = ''
        return
      }
      const stickyTop = Math.min(
        65,
        Math.floor(window.innerHeight - el.offsetHeight),
      )
      el.style.top = `${stickyTop}px`
    }

    updateStickyTop()

    let observer
    if (typeof window.ResizeObserver !== 'undefined') {
      observer = new window.ResizeObserver(updateStickyTop)
      observer.observe(el)
    }

    window.addEventListener('resize', updateStickyTop)
    minHeightQuery.addEventListener('change', updateStickyTop)
    reducedMotionQuery.addEventListener('change', updateStickyTop)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', updateStickyTop)
      minHeightQuery.removeEventListener('change', updateStickyTop)
      reducedMotionQuery.removeEventListener('change', updateStickyTop)
      el.style.top = ''
    }
  }, [])

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        const newlyLit = []

        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const serviceId = entry.target.dataset.serviceId
          if (serviceId) {
            newlyLit.push(serviceId)
          }
          observer.unobserve(entry.target)
        }

        if (newlyLit.length > 0) {
          setLitCardIds((prev) => {
            const next = [...prev]
            for (const id of newlyLit) {
              if (!next.includes(id)) {
                next.push(id)
              }
            }
            return next.length === prev.length ? prev : next
          })
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' },
    )

    for (const node of mobileCardRefs.current) {
      if (node) {
        observer.observe(node)
      }
    }

    return () => observer.disconnect()
  }, [])

  const activeService =
    CORE_SERVICES.find((service) => service.id === activeId) ?? CORE_SERVICES[0]

  const selectService = (nextId) => {
    if (nextId === activeId) return
    setActiveId(nextId)
    setSwitchCount((count) => count + 1)
  }

  const handleTabKeyDown = (event, currentIndex) => {
    const count = CORE_SERVICES.length
    let nextIndex = null

    if (event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % count
    } else if (event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + count) % count
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = count - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    selectService(CORE_SERVICES[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="services-curtain-sticky relative z-0 overflow-x-clip border-t border-white/10 bg-graphite text-ink-light"
    >
      {/* Overhead matte-graphite studio softbox radial illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 46% at 50% 0%, rgba(255,255,255,0.048) 0%, rgba(255,255,255,0.012) 44%, transparent 74%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Editorial section header (no eyebrow above heading) */}
        <header className="max-w-[700px]">
          <h2
            id="services-heading"
            className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-light"
          >
            Three Core Disciplines. Zero Shortcuts.
          </h2>
          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
            Transparent starting rates engineered for Scottsdale sun—every
            package begins with clinical prep.
          </p>
        </header>

        {/* Desktop Interactive Bay Spec Index (lg+) */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-8 xl:mt-12 xl:gap-10">
          {/* Left Column: Flush architectural hairline index */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div
              role="tablist"
              aria-label="Core studio services"
              aria-orientation="vertical"
              className="flex flex-1 flex-col divide-y divide-white/10 border-y border-white/10"
            >
              {CORE_SERVICES.map((service, index) => {
                const isActive = service.id === activeService.id

                return (
                  <button
                    key={service.id}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    type="button"
                    role="tab"
                    id={`service-tab-${service.id}`}
                    aria-selected={isActive}
                    aria-controls="service-stage-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectService(service.id)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') {
                        selectService(service.id)
                      }
                    }}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`btn-transition flex flex-1 flex-col justify-center px-5 py-6 text-left ${
                      isActive
                        ? 'bg-graphite-surface text-ink-light'
                        : 'service-tab-row bg-transparent text-ink-light-muted'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-200 ${
                            isActive ? 'bg-racing-signal' : 'bg-white/25'
                          }`}
                        />
                        <span className="font-mono text-[11px] tracking-[0.1em] text-titanium uppercase">
                          {service.bayCode}
                        </span>
                        <span
                          className={`font-display text-xl font-bold tracking-[-0.02em] xl:text-[22px] ${
                            isActive ? 'text-ink-light' : 'text-ink-light/85'
                          }`}
                        >
                          {service.name}
                        </span>
                        {service.badge && (
                          <span className="rounded border border-white/15 bg-graphite-deep px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink-light uppercase">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <span
                        className={`shrink-0 font-mono text-sm font-medium tabular-nums ${
                          isActive ? 'text-ink-light' : 'text-ink-light-muted'
                        }`}
                      >
                        From {formatCurrency(service.basePrice)}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 max-w-[52ch] pl-4 text-sm leading-relaxed ${
                        isActive ? 'text-ink-light-muted' : 'text-ink-light-muted/80'
                      }`}
                    >
                      {service.summary}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Column: Framed inspection viewport + telemetry + contextual CTAs */}
          <div className="lg:col-span-6">
            <div
              id="service-stage-panel"
              role="tabpanel"
              aria-labelledby={`service-tab-${activeService.id}`}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-graphite-surface"
            >
              {/* Pre-mounted crossfading full-car studio inspection viewport */}
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-graphite-deep">
                {CORE_SERVICES.map((service) => {
                  const isActive = service.id === activeService.id

                  return (
                    <img
                      key={service.id}
                      src={service.image.src}
                      alt={service.image.alt}
                      width={service.image.width}
                      height={service.image.height}
                      loading="lazy"
                      decoding="async"
                      aria-hidden={!isActive}
                      data-active={isActive ? 'true' : 'false'}
                      className={`service-stage-media absolute inset-0 h-full w-full object-cover select-none ${
                        isActive ? 'z-10' : 'z-0'
                      }`}
                    />
                  )
                })}

                {switchCount > 0 && (
                  <div
                    key={switchCount}
                    aria-hidden="true"
                    className="service-bay-sheen pointer-events-none absolute inset-y-0 left-0 z-[15] w-[36%] mix-blend-screen"
                    style={{
                      background:
                        'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.05) 28%, rgba(240,248,255,0.28) 50%, rgba(255,255,255,0.05) 72%, transparent 100%)',
                    }}
                  />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(32,33,38,0.84) 0%, rgba(32,33,38,0.18) 42%, transparent 72%)',
                  }}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-racing-signal"
                    />
                    <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ink-light uppercase">
                      {activeService.bayCode} · {activeService.name}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-ink-light tabular-nums">
                    From {formatCurrency(activeService.basePrice)}
                  </span>
                </div>
              </div>

              <ServiceSpecStrip
                specs={activeService.specs}
                className="px-5 py-4"
              />

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 bg-graphite-deep/60 px-5 py-4">
                <Link
                  to={`/services#${activeService.id}`}
                  className="btn-transition btn-ghost-hover btn-press btn-arrow-trigger inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-graphite-deep px-4 text-sm font-semibold text-ink-light"
                >
                  <span>Explore {activeService.name}</span>
                  <ArrowRightIcon className="btn-arrow" />
                </Link>

                <Link
                  to={`/quote?service=${activeService.id}`}
                  className="btn-transition inline-flex min-h-[44px] items-center px-3 font-mono text-xs tracking-[0.06em] text-ink-light-muted uppercase underline-offset-4 hover:text-ink-light hover:underline"
                >
                  Quote This
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Stacked Studio Dossier (<lg) */}
        <div className="mt-8 grid gap-5 lg:hidden">
          {CORE_SERVICES.map((service, index) => {
            const isLit = litCardIds.includes(service.id)

            return (
              <article
                key={service.id}
                ref={(node) => {
                  mobileCardRefs.current[index] = node
                }}
                data-service-id={service.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-graphite-surface"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-deep">
                  <img
                    src={service.image.src}
                    alt={service.image.alt}
                    width={service.image.width}
                    height={service.image.height}
                    loading="lazy"
                    decoding="async"
                    data-lit={isLit ? 'true' : 'false'}
                    className="service-mobile-media block h-full w-full object-cover select-none"
                  />

                  {isLit && (
                    <div
                      aria-hidden="true"
                      className="service-bay-sheen pointer-events-none absolute inset-y-0 left-0 z-[15] w-[36%] mix-blend-screen"
                      style={{
                        background:
                          'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.05) 28%, rgba(240,248,255,0.28) 50%, rgba(255,255,255,0.05) 72%, transparent 100%)',
                      }}
                    />
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(32,33,38,0.82) 0%, rgba(32,33,38,0.16) 45%, transparent 75%)',
                    }}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
                          isLit ? 'bg-racing-signal' : 'bg-white/30'
                        }`}
                      />
                      <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ink-light uppercase">
                        {service.bayCode}
                      </span>
                    </div>
                    {service.badge && (
                      <span className="rounded border border-white/15 bg-graphite-deep/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink-light uppercase">
                        {service.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink-light">
                      {service.name}
                    </h3>
                    <span className="shrink-0 font-mono text-sm font-semibold text-ink-light tabular-nums">
                      From {formatCurrency(service.basePrice)}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-ink-light-muted">
                    {service.summary}
                  </p>
                </div>

                <ServiceSpecStrip
                  specs={service.specs}
                  className="px-4 py-3.5 sm:px-5"
                />

                <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-graphite-deep/60 px-4 py-3 sm:px-5">
                  <Link
                    to={`/services#${service.id}`}
                    className="btn-transition btn-ghost-hover btn-press btn-arrow-trigger inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-graphite-deep px-4 text-sm font-semibold text-ink-light"
                  >
                    <span>Explore Package</span>
                    <ArrowRightIcon className="btn-arrow" />
                  </Link>

                  <Link
                    to={`/quote?service=${service.id}`}
                    className="btn-transition inline-flex min-h-[44px] items-center px-3 font-mono text-xs tracking-[0.06em] text-ink-light-muted uppercase underline-offset-4 hover:text-ink-light hover:underline"
                  >
                    Quote This
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom conversion bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs leading-relaxed text-ink-light-muted">
            Starting rates for Coupe / Sedan. Final pricing scales by vehicle
            size &amp; paint condition.
          </p>

          <Link
            to="/services"
            className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-racing px-6 text-sm font-semibold text-ink-light sm:w-auto sm:shrink-0 sm:text-[15px]"
          >
            <span>Compare Packages &amp; Pricing</span>
            <ArrowRightIcon className="btn-arrow" />
          </Link>
        </div>
      </div>
    </section>
  )
}
