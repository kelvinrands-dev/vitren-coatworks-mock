import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

const STORAGE_KEY = 'vitren-concept-docked'
const CONTACT_EMAIL = 'kelvin@kelvinweb.dev'
const MAIL_SUBJECT = 'Website inquiry — similar to Vitren Coatworks'
const MAIL_BODY = [
  'Hi Kelvin,',
  '',
  "I just checked out the Vitren Coatworks concept and I'm interested in something like this for my detailing studio.",
  '',
  'Studio name:',
  'Location / City:',
  'Current website (if any):',
].join('\r\n')

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  CONTACT_EMAIL,
)}&su=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(
  MAIL_BODY,
)}`

const MAILTO_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  MAIL_SUBJECT,
)}&body=${encodeURIComponent(MAIL_BODY)}`

function readInitialDocked() {
  if (typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function ArrowRightIcon({ className = '' }) {
  return (
    <svg
      width="13"
      height="13"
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
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M9.75 4L5.75 8L9.75 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ConceptPill() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)
  const [docked, setDocked] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    if (!readInitialDocked()) return undefined
    const frame = window.requestAnimationFrame(() => setDocked(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    let rafId = 0

    const evaluateVisibility = () => {
      rafId = 0
      if (pathname === '/') {
        const curtain = document.querySelector('#main-content .curtain-stack')
        if (curtain) {
          const rect = curtain.getBoundingClientRect()
          setVisible(rect.bottom <= window.innerHeight * 0.45)
        } else {
          setVisible(window.scrollY >= window.innerHeight * 1.65)
        }
      } else {
        setVisible(window.scrollY >= 220)
      }
    }

    const scheduleEvaluate = () => {
      if (rafId !== 0) return
      rafId = window.requestAnimationFrame(evaluateVisibility)
    }

    scheduleEvaluate()
    window.addEventListener('scroll', scheduleEvaluate, { passive: true })
    window.addEventListener('resize', scheduleEvaluate, { passive: true })

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleEvaluate)
      window.removeEventListener('resize', scheduleEvaluate)
    }
  }, [pathname])

  useEffect(() => {
    if (!modalOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modalOpen])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const updateDocked = (nextDocked) => {
    setDocked(nextDocked)
    try {
      window.sessionStorage.setItem(STORAGE_KEY, nextDocked ? '1' : '0')
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  const handleCopyEmail = async () => {
    let didCopy = false
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL)
        didCopy = true
      } catch {
        didCopy = false
      }
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = CONTACT_EMAIL
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        didCopy = document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        didCopy = false
      }
    }

    if (didCopy) {
      setCopied(true)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2200)
    }
  }

  const expandedActive = visible && !docked
  const dockedActive = visible && docked
  const isDesktopPointer =
    modalOpen &&
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches

  return (
    <>
      <aside
        aria-label="Concept showcase notice"
        data-visible={visible ? 'true' : 'false'}
        className="concept-pill-viewport pointer-events-none fixed right-0 bottom-7 z-30 flex items-center justify-end sm:bottom-8"
      >
        {/* Expanded Orbiting-Rim Pill */}
        <div
          aria-hidden={!expandedActive}
          inert={!expandedActive}
          data-active={expandedActive ? 'true' : 'false'}
          className="concept-pill-expanded mr-3 sm:mr-5"
        >
          <div className="concept-pill-shell relative overflow-hidden rounded-full p-[1.5px] shadow-[0_12px_28px_rgba(8,9,12,0.52)]">
            <span aria-hidden="true" className="concept-pill-orbit" />
            <div className="relative z-10 flex items-center rounded-full bg-[#1B1C21] pr-1 pl-3.5">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn-transition btn-arrow-trigger inline-flex min-h-[44px] cursor-pointer items-center gap-2 pr-2.5 text-xs font-medium text-ink-light"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                />
                <span className="leading-none whitespace-nowrap text-ink-light">
                  Want this for your studio?
                </span>
                <ArrowRightIcon className="btn-arrow text-racing-signal" />
              </button>

              <span aria-hidden="true" className="h-4 w-px shrink-0 bg-white/10" />

              <button
                type="button"
                onClick={() => updateDocked(true)}
                aria-label="Hide concept badge to screen edge"
                title="Hide to edge"
                className="btn-transition btn-press concept-dock-btn inline-flex min-h-[44px] min-w-[38px] items-center justify-center rounded-full text-ink-light-muted"
              >
                <CloseIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Docked Screen-Edge Tab */}
        <div
          aria-hidden={!dockedActive}
          inert={!dockedActive}
          data-active={dockedActive ? 'true' : 'false'}
          className="concept-pill-docked absolute right-0 flex items-center"
        >
          <button
            type="button"
            onClick={() => updateDocked(false)}
            aria-label="Show concept showcase badge"
            title="Want this for your studio?"
            className="concept-edge-tab btn-press relative overflow-hidden rounded-l-xl p-[1.5px] pr-0 shadow-[0_10px_24px_rgba(8,9,12,0.48)]"
          >
            <span aria-hidden="true" className="concept-pill-orbit" />
            <span className="concept-edge-inner btn-transition relative z-10 flex min-h-[44px] items-center gap-1.5 rounded-l-[10.5px] bg-[#1B1C21] pr-2 pl-2.5 text-ink-light-muted">
              <ChevronLeftIcon />
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
              />
            </span>
          </button>
        </div>
      </aside>

      {/* Quick Contact Sheet Modal */}
      {modalOpen && (
        <div
          className="builds-modal-scrim fixed inset-0 z-50 flex items-end justify-center bg-[#121317]/65 p-4 sm:items-center"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-contact-title"
            className="builds-modal-panel relative w-full max-w-[420px] rounded-2xl border border-white/12 bg-[#1B1C21] p-5 text-ink-light shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(8,9,12,0.65)] sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3
                id="concept-contact-title"
                className="font-display text-lg leading-snug font-bold tracking-[-0.02em] text-ink-light"
              >
                Want this for your detailing studio?
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close contact options"
                className="btn-transition btn-press -mt-2 -mr-2 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-ink-light-muted hover:text-ink-light"
              >
                <CloseIcon />
              </button>
            </div>

            <p className="mt-1.5 text-xs leading-relaxed text-ink-light-muted">
              Get a conversion-focused site engineered around your packages,
              pricing, and builds.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              {isDesktopPointer ? (
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-racing px-4 text-sm font-semibold text-ink-light"
                >
                  <span>Compose in Gmail</span>
                  <ArrowRightIcon className="btn-arrow" />
                </a>
              ) : (
                <a
                  href={MAILTO_URL}
                  className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-racing px-4 text-sm font-semibold text-ink-light"
                >
                  <span>Send an Email</span>
                  <ArrowRightIcon className="btn-arrow" />
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-transition btn-press cta-tel-hover flex min-h-[46px] w-full items-center justify-between gap-3 rounded-lg border border-white/12 bg-[#141519] px-3.5 text-left"
              >
                <span className="font-mono text-xs text-ink-light">
                  {CONTACT_EMAIL}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] uppercase ${
                    copied ? 'text-emerald-400' : 'text-ink-light-muted'
                  }`}
                >
                  {copied && <CheckIcon />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </span>
              </button>

              {isDesktopPointer && (
                <a
                  href={MAILTO_URL}
                  className="btn-transition inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-4 text-xs font-medium text-ink-light-muted hover:border-white/20 hover:text-ink-light"
                >
                  Open in Default Mail App
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
