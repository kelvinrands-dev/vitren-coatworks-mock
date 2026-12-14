import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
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

function ChevronIcon({ direction = 'left' }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d={direction === 'left' ? 'M10 3.5L5.5 8L10 12.5' : 'M6 3.5L10.5 8L6 12.5'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function BuildDossierModal({
  builds,
  currentIndex,
  onNavigate,
  onClose,
}) {
  const closeButtonRef = useRef(null)
  const build = builds[currentIndex]

  useEffect(() => {
    closeButtonRef.current?.focus()

    const htmlEl = document.documentElement
    const bodyEl = document.body
    const prevHtmlOverflow = htmlEl.style.overflow
    const prevBodyOverflow = bodyEl.style.overflow
    const prevBodyPaddingRight = bodyEl.style.paddingRight
    const scrollbarGap = window.innerWidth - htmlEl.clientWidth

    htmlEl.style.overflow = 'hidden'
    bodyEl.style.overflow = 'hidden'
    if (scrollbarGap > 0) {
      bodyEl.style.paddingRight = `${scrollbarGap}px`
    }

    return () => {
      htmlEl.style.overflow = prevHtmlOverflow
      bodyEl.style.overflow = prevBodyOverflow
      bodyEl.style.paddingRight = prevBodyPaddingRight
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowLeft' && builds.length > 1) {
        event.preventDefault()
        onNavigate(currentIndex - 1)
      } else if (event.key === 'ArrowRight' && builds.length > 1) {
        event.preventDefault()
        onNavigate(currentIndex + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [builds.length, currentIndex, onClose, onNavigate])

  if (!build) return null

  const positionLabel = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
    builds.length,
  ).padStart(2, '0')}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Non-blurred opaque-tint scrim per DESIGN.md */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="builds-modal-scrim fixed inset-0 touch-none bg-[#121317]/75"
      />

      <div className="builds-modal-panel relative z-10 max-h-[88svh] w-full max-w-[440px] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-graphite-surface text-ink-light shadow-[0_24px_64px_rgba(8,9,12,0.72)] md:max-w-[840px] md:overflow-hidden">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close build dossier"
          className="btn-transition btn-ghost-hover btn-press absolute top-3.5 right-3.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep/95 text-ink-light"
        >
          <CloseIcon />
        </button>

        <div className="grid md:grid-cols-12">
          {/* Left Studio Photo Column */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-deep md:col-span-6 md:aspect-auto md:min-h-[360px]">
            <img
              src={build.image.src}
              alt={build.image.alt}
              width={build.image.width}
              height={build.image.height}
              draggable={false}
              className="block h-full w-full object-cover select-none"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(48,50,56,0.55) 0%, transparent 45%)',
              }}
            />

            <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 pr-14 sm:top-4 sm:left-4">
              <span className="inline-block rounded border border-white/15 bg-graphite-deep/90 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light tabular-nums uppercase">
                {build.code} · {build.paint}
              </span>
            </div>
          </div>

          {/* Right Calibrated Specs & Actions Column */}
          <div className="flex flex-col justify-between md:col-span-6">
            <div className="p-5 sm:p-6">
              <h3
                id="work-dossier-title"
                className="font-display text-xl leading-tight font-bold tracking-[-0.025em] text-ink-light sm:text-2xl md:pr-12"
              >
                {build.year} {build.vehicle}
              </h3>

              <div className="mt-1.5 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                />
                <p className="font-mono text-xs font-medium tracking-[0.04em] text-ink-light-muted">
                  {build.packageLabel}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-light-muted">
                {build.summary}
              </p>

              <dl className="mt-4 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-3.5">
                {build.specs.map((spec, index) => (
                  <div
                    key={spec.label}
                    className={
                      index === 0
                        ? 'pr-3 sm:pr-4'
                        : index === build.specs.length - 1
                          ? 'pl-3 sm:pl-4'
                          : 'px-3 sm:px-4'
                    }
                  >
                    <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-semibold tracking-[-0.02em] text-ink-light tabular-nums sm:text-sm">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 bg-graphite-deep/65 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <Link
                to={buildQuoteUrl({
                  service: build.category,
                  size: build.vehicleSizeId,
                })}
                className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-racing px-5 text-sm font-semibold text-ink-light"
              >
                <span>Quote Similar Build</span>
                <ArrowRightIcon className="btn-arrow" />
              </Link>

              {builds.length > 1 ? (
                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => onNavigate(currentIndex - 1)}
                    aria-label="Previous build"
                    className="btn-transition btn-ghost-hover btn-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep text-ink-light"
                  >
                    <ChevronIcon direction="left" />
                  </button>
                  <span className="min-w-[54px] text-center font-mono text-[11px] font-medium tracking-[0.06em] text-ink-light-muted tabular-nums">
                    {positionLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(currentIndex + 1)}
                    aria-label="Next build"
                    className="btn-transition btn-ghost-hover btn-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep text-ink-light"
                  >
                    <ChevronIcon direction="right" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
