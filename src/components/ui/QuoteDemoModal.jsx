import { useEffect, useRef, useState } from 'react'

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

function ModalActions({ onClose, className = '' }) {
  return (
    <div className={className}>
      <a
        href="https://kelvinweb.dev"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-racing px-5 text-sm font-semibold text-ink-light"
      >
        <span>Book a Build for Your Shop</span>
        <ArrowRightIcon className="btn-arrow" />
      </a>

      <button
        type="button"
        onClick={onClose}
        className="btn-transition btn-ghost-hover btn-press inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/15 bg-graphite-deep px-5 text-sm font-medium text-ink-light"
      >
        Keep Exploring
      </button>
    </div>
  )
}

function TruncatedValue({
  id,
  label,
  text,
  align = 'left',
  className = '',
  clampClass = 'truncate',
  popoverState,
  onOpenPopover,
  onClosePopover,
}) {
  const textRef = useRef(null)
  const [isTruncated, setIsTruncated] = useState(false)
  const isOpen = popoverState?.id === id

  useEffect(() => {
    const el = textRef.current
    if (!el) return undefined

    const checkOverflow = () => {
      const overflowX = el.scrollWidth > el.clientWidth + 1
      const overflowY = el.scrollHeight > el.clientHeight + 1
      setIsTruncated(overflowX || overflowY)
    }

    checkOverflow()

    let resizeObserver
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(checkOverflow)
      resizeObserver.observe(el)
    }
    window.addEventListener('resize', checkOverflow)

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', checkOverflow)
    }
  }, [text])

  const popoverPositionClass =
    align === 'right'
      ? 'right-0 w-[min(260px,calc(100vw-4rem))]'
      : align === 'full'
        ? 'inset-x-0'
        : 'left-0 w-[min(260px,calc(100vw-4rem))]'

  if (!isTruncated) {
    return (
      <span ref={textRef} className={`block ${clampClass} ${className}`.trim()}>
        {text}
      </span>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => onOpenPopover(id, 'hover')}
      onMouseLeave={() => {
        if (popoverState?.id === id && popoverState?.mode === 'hover') {
          onClosePopover()
        }
      }}
    >
      <button
        type="button"
        title=""
        aria-expanded={isOpen}
        aria-label={`Show full ${label}`}
        onClick={(event) => {
          event.stopPropagation()
          if (popoverState?.id === id && popoverState?.mode === 'click') {
            onClosePopover()
          } else {
            onOpenPopover(id, 'click')
          }
        }}
        className="block w-full cursor-pointer text-left"
      >
        <span
          ref={textRef}
          className={`block ${clampClass} underline decoration-white/25 decoration-dotted underline-offset-4 ${className}`.trim()}
        >
          {text}
        </span>
      </button>

      {isOpen && (
        <div
          role="tooltip"
          onClick={(event) => event.stopPropagation()}
          className={`quote-detail-popover absolute bottom-full z-30 mb-2 rounded-lg border border-white/20 bg-[#16171C] px-3 py-2 text-left shadow-[0_14px_34px_rgba(8,9,12,0.82)] ${popoverPositionClass}`}
        >
          <span className="block font-mono text-[9px] tracking-[0.08em] text-ink-light-muted uppercase">
            {label}
          </span>
          <span className="mt-0.5 block break-words text-xs leading-snug font-medium text-ink-light">
            {text}
          </span>
        </div>
      )}
    </div>
  )
}

export default function QuoteDemoModal({ isOpen, onClose, submission }) {
  const closeButtonRef = useRef(null)
  const [popoverState, setPopoverState] = useState(null)

  useEffect(() => {
    if (!isOpen) {
      setPopoverState(null)
      return undefined
    }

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
        if (popoverState) {
          setPopoverState(null)
        } else {
          onClose()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, popoverState])

  if (!isOpen || !submission) return null

  const openPopover = (id, mode) => setPopoverState({ id, mode })
  const closePopover = () => setPopoverState(null)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6"
    >
      {/* Non-blurred opaque-tint scrim per DESIGN.md */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="builds-modal-scrim fixed inset-0 touch-none bg-[#121317]/75"
      />

      <div
        onClick={closePopover}
        className="builds-modal-panel no-scrollbar relative z-10 max-h-[92svh] w-full max-w-[440px] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-graphite-surface text-ink-light shadow-[0_24px_64px_rgba(8,9,12,0.72)] md:max-w-[740px] md:overflow-visible"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close quote confirmation"
          className="btn-transition btn-ghost-hover btn-press absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep/95 text-ink-light"
        >
          <CloseIcon />
        </button>

        <div className="grid md:grid-cols-12">
          {/* Left Column: Pitch & Desktop Actions */}
          <div className="flex flex-col justify-between rounded-t-2xl p-4 sm:p-6 md:col-span-6 md:rounded-t-none md:rounded-l-2xl">
            <div>
              <div className="flex min-h-[44px] items-center gap-3 pr-13 md:min-h-0 md:pr-0">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep text-racing-signal">
                  <CheckBadgeIcon />
                </span>
                <h3
                  id="quote-demo-modal-title"
                  className="font-display text-xl leading-tight font-bold tracking-[-0.025em] text-ink-light sm:text-2xl"
                >
                  Demo Lead Captured.
                </h3>
              </div>

              <p className="mt-2.5 text-[13px] leading-snug text-ink-light-muted sm:mt-3 sm:text-sm sm:leading-relaxed">
                Imagine qualified $1,500+ ceramic coating and paint correction
                inquiries like this landing directly in your inbox—pre-filtered
                by vehicle size and service. Built by Kelvin for high-ticket
                detailing studios.
              </p>
            </div>

            <ModalActions
              onClose={onClose}
              className="mt-6 hidden flex-col gap-2.5 md:flex"
            />
          </div>

          {/* Right Column: Recessed Inbox Lead Preview */}
          <div className="rounded-b-2xl border-t border-white/10 bg-graphite-deep p-4 sm:p-6 md:col-span-6 md:rounded-b-none md:rounded-r-2xl md:border-t-0 md:border-l">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 md:pr-10">
              <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-ink-light-muted uppercase">
                Inbox Lead Preview
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.06em] text-ink-light uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-racing-signal"
                />
                Ready
              </span>
            </div>

            {/* Calibrated Ballpark Readout */}
            <div className="mt-2.5 flex items-baseline justify-between gap-3 border-b border-white/10 pb-2.5 md:block">
              <span className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                Ballpark Estimate
              </span>
              <div className="font-mono text-lg font-semibold tracking-[-0.02em] text-ink-light tabular-nums md:mt-1 md:text-2xl">
                {submission.estimateDisplay}
              </div>
            </div>

            <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2.5">
              <div className="min-w-0">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Vehicle
                </dt>
                <dd className="mt-0.5">
                  <TruncatedValue
                    id="vehicle"
                    label="Vehicle"
                    text={submission.vehicleModel}
                    align="left"
                    className="text-xs font-semibold text-ink-light sm:text-[13px]"
                    popoverState={popoverState}
                    onOpenPopover={openPopover}
                    onClosePopover={closePopover}
                  />
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Size Class
                </dt>
                <dd className="mt-0.5">
                  <TruncatedValue
                    id="size"
                    label="Size Class"
                    text={submission.sizeLabel}
                    align="right"
                    className="font-mono text-[11px] font-medium text-ink-light tabular-nums sm:text-xs"
                    popoverState={popoverState}
                    onOpenPopover={openPopover}
                    onClosePopover={closePopover}
                  />
                </dd>
              </div>

              <div className="col-span-2 min-w-0">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Selected Scope
                </dt>
                <dd className="mt-0.5">
                  <TruncatedValue
                    id="scope"
                    label="Selected Scope"
                    text={submission.scopeSummary}
                    align="full"
                    clampClass="line-clamp-2"
                    className="text-xs text-ink-light"
                    popoverState={popoverState}
                    onOpenPopover={openPopover}
                    onClosePopover={closePopover}
                  />
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Drop-Off
                </dt>
                <dd className="mt-0.5">
                  <TruncatedValue
                    id="dropoff"
                    label="Preferred Drop-Off"
                    text={submission.timeframeLabel}
                    align="left"
                    className="font-mono text-[11px] font-medium text-ink-light sm:text-xs"
                    popoverState={popoverState}
                    onOpenPopover={openPopover}
                    onClosePopover={closePopover}
                  />
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-light-muted uppercase">
                  Client
                </dt>
                <dd className="mt-0.5">
                  <TruncatedValue
                    id="client"
                    label="Client"
                    text={submission.name}
                    align="right"
                    className="text-xs font-medium text-ink-light"
                    popoverState={popoverState}
                    onOpenPopover={openPopover}
                    onClosePopover={closePopover}
                  />
                </dd>
              </div>

              <div className="col-span-2 min-w-0 border-t border-white/10 pt-2">
                <dt className="sr-only">Contact details</dt>
                <dd>
                  <TruncatedValue
                    id="contact"
                    label="Client Contact"
                    text={`${submission.email} · ${submission.phone}`}
                    align="full"
                    className="font-mono text-[11px] text-ink-light-muted tabular-nums"
                    popoverState={popoverState}
                    onOpenPopover={openPopover}
                    onClosePopover={closePopover}
                  />
                </dd>
              </div>
            </dl>

            <ModalActions
              onClose={onClose}
              className="mt-4 flex flex-col gap-2 md:hidden"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
