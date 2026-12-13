import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

const STORAGE_KEY = 'vitren-concept-docked'
const CONCEPT_CTA_URL = ''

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

function ChevronRightIcon() {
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
        d="M6.25 4L10.25 8L6.25 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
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

export default function ConceptPill() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)
  const [docked, setDocked] = useState(readInitialDocked)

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

  const updateDocked = (nextDocked) => {
    setDocked(nextDocked)
    try {
      window.sessionStorage.setItem(STORAGE_KEY, nextDocked ? '1' : '0')
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  const expandedActive = visible && !docked
  const dockedActive = visible && docked

  return (
    <aside
      aria-label="Concept showcase notice"
      className="pointer-events-none fixed right-0 bottom-7 z-30 flex items-center justify-end sm:bottom-8"
    >
      {/* Expanded Orbiting-Rim Pill */}
      <div
        aria-hidden={!expandedActive}
        inert={!expandedActive}
        className={`concept-pill-motion mr-3 sm:mr-5 ${
          expandedActive
            ? 'pointer-events-auto translate-x-0 opacity-100'
            : 'pointer-events-none translate-x-[118%] opacity-0'
        }`}
      >
        <div className="concept-pill-shell relative overflow-hidden rounded-full p-[1.5px] shadow-[0_12px_28px_rgba(8,9,12,0.52)]">
          <span aria-hidden="true" className="concept-pill-orbit" />
          <div className="relative z-10 flex items-center rounded-full bg-[#1B1C21] pr-1 pl-3.5">
            <a
              href={CONCEPT_CTA_URL || undefined}
              target={CONCEPT_CTA_URL ? '_blank' : undefined}
              rel={CONCEPT_CTA_URL ? 'noopener noreferrer' : undefined}
              aria-disabled={!CONCEPT_CTA_URL || undefined}
              onClick={(event) => {
                if (!CONCEPT_CTA_URL) event.preventDefault()
              }}
              className={`btn-transition btn-arrow-trigger inline-flex min-h-[44px] items-center gap-2 pr-2 text-xs font-medium text-ink-light ${
                CONCEPT_CTA_URL ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
              />
              <span className="whitespace-nowrap text-ink-light">
                Want this for your studio?
              </span>
              <ArrowRightIcon className="btn-arrow text-racing-signal" />
            </a>

            <span aria-hidden="true" className="h-4 w-px shrink-0 bg-white/10" />

            <button
              type="button"
              onClick={() => updateDocked(true)}
              aria-label="Dock concept badge to screen edge"
              title="Hide to edge"
              className="btn-transition btn-press concept-dock-btn inline-flex min-h-[44px] min-w-[36px] items-center justify-center rounded-full text-ink-light-muted"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Docked Screen-Edge Tab */}
      <div
        aria-hidden={!dockedActive}
        inert={!dockedActive}
        className={`concept-pill-motion absolute right-0 ${
          dockedActive
            ? 'pointer-events-auto translate-x-0 opacity-100'
            : 'pointer-events-none translate-x-[110%] opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={() => updateDocked(false)}
          aria-label="Expand concept showcase badge"
          title="Concept Showcase"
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
  )
}
