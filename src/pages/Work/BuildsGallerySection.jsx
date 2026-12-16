import { useCallback, useMemo, useRef, useState } from 'react'
import { STUDIO_BUILDS, WORK_CATEGORIES } from '../../data/builds'
import BuildDossierModal from './BuildDossierModal'

function InspectArrowIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M3 9L9 3M9 3H4.5M9 3V7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function BuildsGallerySection({ activeCategory, onSelectCategory }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const lastTriggerRef = useRef(null)
  const openedByKeyboardRef = useRef(false)

  const categoryCounts = useMemo(() => {
    const counts = { all: STUDIO_BUILDS.length }
    for (const build of STUDIO_BUILDS) {
      counts[build.category] = (counts[build.category] || 0) + 1
    }
    return counts
  }, [])

  const filteredBuilds = useMemo(() => {
    if (activeCategory === 'all') return STUDIO_BUILDS
    return STUDIO_BUILDS.filter((build) => build.category === activeCategory)
  }, [activeCategory])

  const handleOpenDossier = useCallback((index, event) => {
    openedByKeyboardRef.current = event.detail === 0
    lastTriggerRef.current = event.currentTarget
    setSelectedIndex(index)
  }, [])

  const handleCloseDossier = useCallback(() => {
    const shouldRestoreFocus = openedByKeyboardRef.current
    openedByKeyboardRef.current = false
    setSelectedIndex(null)

    if (shouldRestoreFocus) {
      window.requestAnimationFrame(() => {
        lastTriggerRef.current?.focus()
      })
    }
  }, [])

  const handleNavigateDossier = useCallback(
    (nextIndex) => {
      if (filteredBuilds.length === 0) return
      const wrapped =
        ((nextIndex % filteredBuilds.length) + filteredBuilds.length) %
        filteredBuilds.length
      setSelectedIndex(wrapped)
    },
    [filteredBuilds.length],
  )

  return (
    <section
      id="builds"
      aria-labelledby="builds-archive-heading"
      className="relative scroll-mt-20 overflow-x-clip border-t border-white/10 bg-graphite text-ink-light"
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

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[680px]">
            <h2
              id="builds-archive-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-light lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Studio Build Archive.
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
              Select a service discipline or open any vehicle dossier for gloss
              readings, bay time, and protection specs.
            </p>
          </div>

          <p
            aria-live="polite"
            className="shrink-0 font-mono text-xs font-medium tracking-[0.06em] text-ink-light-muted tabular-nums uppercase"
          >
            Showing {filteredBuilds.length} of {STUDIO_BUILDS.length} Builds
          </p>
        </header>

        {/* Category Filter Tabs (Decisive Polarity Inversion) */}
        <div
          role="group"
          aria-label="Filter studio builds by service category"
          className="mt-6 flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {WORK_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id
            const count = categoryCounts[cat.id] || 0

            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setSelectedIndex(null)
                  onSelectCategory(cat.id)
                }}
                className={`btn-transition btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold tracking-[0.01em] sm:px-4 sm:text-[13px] ${
                  isActive
                    ? 'border-studio-surface bg-studio-surface text-ink-dark'
                    : 'btn-ghost-hover border-white/12 bg-graphite-deep text-ink-light-muted hover:text-ink-light'
                }`}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing"
                  />
                ) : null}
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-ink-dark-muted' : 'text-ink-light-muted/80'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Responsive Studio Build Grid */}
        <div className="builds-grid mt-6 grid grid-cols-1 gap-5 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {filteredBuilds.map((build, index) => (
            <button
              key={build.id}
              type="button"
              onClick={(event) => handleOpenDossier(index, event)}
              className="builds-card group relative w-full overflow-hidden rounded-xl border border-white/10 bg-graphite-surface text-left"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-deep">
                <img
                  src={build.image.src}
                  alt={build.image.alt}
                  width={build.image.width}
                  height={build.image.height}
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                  className="builds-card-img block h-full w-full object-cover select-none"
                />

                {/* One-shot diagonal specular ceramic gloss sheen on desktop hover */}
                <span
                  aria-hidden="true"
                  className="builds-card-sheen pointer-events-none absolute inset-y-0 left-0 z-10 w-[36%] mix-blend-screen"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.05) 28%, rgba(240,248,255,0.28) 50%, rgba(255,255,255,0.05) 72%, transparent 100%)',
                  }}
                />

                {/* Bottom readability scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(32,33,38,0.92) 0%, rgba(32,33,38,0.38) 46%, transparent 76%)',
                  }}
                />

                {/* Top calibrated readout + inspect cue */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <span className="rounded border border-white/10 bg-graphite-deep/85 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink-light/90 tabular-nums uppercase">
                    {build.code} · {build.specs[0].value}
                  </span>

                  <span className="builds-inspect-cue inline-flex items-center gap-1 rounded border border-white/15 bg-graphite-deep/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-ink-light uppercase">
                    <span>Inspect</span>
                    <InspectArrowIcon />
                  </span>
                </div>

                {/* Bottom vehicle name + package tag */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3.5 py-3 sm:px-4 sm:py-3.5">
                  <p className="truncate font-display text-[15px] leading-tight font-bold tracking-[-0.02em] text-ink-light sm:text-[17px]">
                    {build.year} {build.vehicle}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                    />
                    <span className="truncate font-mono text-[11px] font-medium tracking-[0.04em] text-ink-light-muted">
                      {build.packageLabel}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedIndex !== null && filteredBuilds[selectedIndex] ? (
        <BuildDossierModal
          builds={filteredBuilds}
          currentIndex={selectedIndex}
          onNavigate={handleNavigateDossier}
          onClose={handleCloseDossier}
        />
      ) : null}
    </section>
  )
}
