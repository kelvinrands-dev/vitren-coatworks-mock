import { formatCurrency, getVehicleSize } from '../../data/services'
import VehicleSizeToggle from '../../components/ui/VehicleSizeToggle'

const SECTION_JUMPS = [
  { href: '#ceramic-coating', label: 'Ceramic Coating' },
  { href: '#why-ceramic', label: 'Why 9H Ceramic' },
  { href: '#paint-correction', label: 'Paint Correction' },
  { href: '#studio-detail', label: 'Full Studio Detail' },
]

export default function ServicesHero({ selectedSize, onSelectSize }) {
  const activeSize = getVehicleSize(selectedSize)
  const multiplierDisplay = `${activeSize.multiplier.toFixed(2).replace(/\.00$/, '.0')}x`

  const handleJumpClick = (event, href) => {
    const target = document.getElementById(href.slice(1))
    if (!target) return
    event.preventDefault()
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    window.history.replaceState(null, '', href)
  }

  return (
    <section
      aria-labelledby="services-page-heading"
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

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-10 pb-9 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8 lg:pt-12 lg:pb-11">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-6">
            <h1
              id="services-page-heading"
              className="text-balance font-display text-[clamp(2rem,4.4vw,3.35rem)] leading-[1.04] font-bold tracking-[-0.03em] text-ink-light"
            >
              Packages &amp; Transparent Pricing.
            </h1>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
              Select your vehicle class to calibrate every ceramic coating,
              paint correction, and studio detail rate across Scottsdale.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/10 bg-graphite-surface p-3.5 sm:p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light-muted uppercase">
                  Vehicle Size Calibration
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink-light tabular-nums uppercase">
                  {activeSize.label} · {multiplierDisplay}
                </span>
              </div>

              <VehicleSizeToggle
                value={selectedSize}
                onChange={onSelectSize}
                tone="dark"
                idPrefix="services-size"
              />

              <div className="mt-3 flex items-center justify-between gap-4 border-t border-white/10 pt-2.5 font-mono text-[11px] text-ink-light-muted tabular-nums">
                <span>Ceramic Coating from {formatCurrency(899)}</span>
                <span>Carfax-Reported Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section jump navigation */}
        <nav
          aria-label="Service categories"
          className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5"
        >
          {SECTION_JUMPS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleJumpClick(event, item.href)}
              className="btn-transition btn-ghost-hover btn-press inline-flex min-h-[44px] items-center rounded-lg border border-white/12 bg-graphite-deep px-3.5 text-xs font-medium tracking-[0.01em] text-ink-light-muted hover:text-ink-light sm:px-4 sm:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
