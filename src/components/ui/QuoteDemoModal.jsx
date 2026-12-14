import { useEffect, useRef } from 'react'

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

function CheckBadgeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5.75 9.25L8 11.5L12.5 6.75"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function QuoteDemoModal({ isOpen, onClose, submission }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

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
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen || !submission) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Non-blurred opaque-tint scrim per DESIGN.md */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="builds-modal-scrim fixed inset-0 touch-none bg-[#121317]/75"
      />

      <div className="builds-modal-panel relative z-10 max-h-[90svh] w-full max-w-[540px] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-graphite-surface text-ink-light shadow-[0_24px_64px_rgba(8,9,12,0.72)]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close quote confirmation"
          className="btn-transition btn-ghost-hover btn-press absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep/95 text-ink-light"
        >
          <CloseIcon />
        </button>

        <div className="p-6 sm:p-7">
          <div className="flex items-start gap-3 pr-12">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep text-racing-signal">
              <CheckBadgeIcon />
            </span>
            <div>
              <h3
                id="quote-demo-modal-title"
                className="font-display text-2xl leading-tight font-bold tracking-[-0.025em] text-ink-light sm:text-[26px]"
              >
                Demo Lead Captured.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-light-muted">
                Imagine qualified $1,500+ ceramic coating and paint correction
                inquiries like this landing directly in your inbox—pre-filtered
                by vehicle size and service. Built by Kelvin for high-ticket
                detailing studios.
              </p>
            </div>
          </div>

          {/* Pre-filtered Lead Payload Preview */}
          <div className="mt-5 rounded-xl border border-white/10 bg-graphite-deep p-4">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
              <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-ink-light-muted uppercase">
                Pre-Filtered Lead Payload
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-ink-light uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-racing-signal"
                />
                Ready for Inbox
              </span>
            </div>

            <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Vehicle
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-ink-light">
                  {submission.vehicleModel}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Size Class
                </dt>
                <dd className="mt-0.5 font-mono text-xs font-medium text-ink-light tabular-nums">
                  {submission.sizeLabel}
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Selected Scope
                </dt>
                <dd className="mt-0.5 text-sm text-ink-light">
                  {submission.scopeSummary}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Ballpark Estimate
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-semibold text-ink-light tabular-nums">
                  {submission.estimateDisplay}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Preferred Drop-Off
                </dt>
                <dd className="mt-0.5 font-mono text-xs font-medium text-ink-light">
                  {submission.timeframeLabel}
                </dd>
              </div>

              <div className="border-t border-white/10 pt-2.5 sm:col-span-2">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Client Contact
                </dt>
                <dd className="mt-0.5 text-xs text-ink-light-muted">
                  <span className="font-medium text-ink-light">{submission.name}</span>
                  {' · '}
                  <span>{submission.email}</span>
                  {' · '}
                  <span className="font-mono tabular-nums">{submission.phone}</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              href="https://kelvinweb.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-racing px-5 text-sm font-semibold text-ink-light"
            >
              <span>Book a Build for Your Shop</span>
              <ArrowRightIcon className="btn-arrow" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="btn-transition btn-ghost-hover btn-press inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/15 bg-graphite-deep px-5 text-sm font-medium text-ink-light"
            >
              Keep Exploring
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
