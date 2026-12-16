const BAY_TELEMETRY = [
  { label: 'Documented Builds', value: '12 Vehicles' },
  { label: 'Swirl Removal', value: 'Up to 95%' },
  { label: 'Measured Gloss', value: '96–99 GU' },
  { label: 'Studio Environment', value: '48-Hr Curing' },
]

const SECTION_JUMPS = [
  { href: '#transformations', label: '50/50 Inspection Lab' },
  { href: '#builds', label: 'Studio Build Archive' },
]

export default function WorkHero() {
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
      aria-labelledby="work-page-heading"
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
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <h1
              id="work-page-heading"
              className="text-balance font-display text-[clamp(2rem,4.4vw,3.35rem)] leading-[1.04] font-bold tracking-[-0.03em] text-ink-light"
            >
              Proof of Craft.
            </h1>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
              Unfiltered high-CRI 50/50 correction splits and finished ceramic
              builds from our Scottsdale inspection bay.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/10 bg-graphite-surface p-3.5 sm:p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light-muted uppercase">
                  Scottsdale Inspection Log
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-ink-light uppercase">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-racing-signal" />
                  High-CRI Verified
                </span>
              </div>

              <dl className="grid grid-cols-2 divide-x divide-y divide-white/10 rounded-lg border border-white/10 bg-graphite-deep">
                {BAY_TELEMETRY.map((item) => (
                  <div key={item.label} className="px-3.5 py-2.5 sm:px-4 sm:py-3">
                    <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-semibold tracking-[-0.02em] text-ink-light tabular-nums sm:text-sm">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <nav
          aria-label="Gallery sections"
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
