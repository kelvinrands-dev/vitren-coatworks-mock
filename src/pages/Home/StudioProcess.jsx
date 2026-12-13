import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PROCESS_STEPS } from '../../data/process'

function DecontaminationIcon({ connected }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      data-connected={connected ? 'true' : 'false'}
      className="process-icon shrink-0"
    >
      <path
        d="M12 3.2C12 3.2 6.2 9.8 6.2 14.1C6.2 17.3 8.8 19.9 12 19.9C15.2 19.9 17.8 17.3 17.8 14.1C17.8 9.8 12 3.2 12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.4C9.5 15.8 10.6 16.9 12 16.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function InspectionIcon({ connected }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      data-connected={connected ? 'true' : 'false'}
      className="process-icon shrink-0"
    >
      <circle
        cx="12"
        cy="12"
        r="6.8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 2.8V5.2M12 18.8V21.2M2.8 12H5.2M18.8 12H21.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CorrectionIcon({ connected }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      data-connected={connected ? 'true' : 'false'}
      className="process-icon shrink-0"
    >
      <circle
        cx="12"
        cy="12"
        r="7.2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M12 7.6A4.4 4.4 0 0 1 16.4 12M12 16.4A4.4 4.4 0 0 1 7.6 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </svg>
  )
}

function CeramicLockIcon({ connected }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      data-connected={connected ? 'true' : 'false'}
      className="process-icon shrink-0"
    >
      <path
        d="M12 3.2L19.2 7.4V16.6L12 20.8L4.8 16.6V7.4L12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 12.2L11 14.4L15.4 9.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const STEP_ICONS = {
  decontamination: DecontaminationIcon,
  'clay-inspection': InspectionIcon,
  'machine-correction': CorrectionIcon,
  'ceramic-lock': CeramicLockIcon,
}

function getInitialConnectedCount() {
  if (typeof window === 'undefined') return 1
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    window.innerHeight < 580
  ) {
    return 4
  }
  return 1
}

export default function StudioProcess() {
  const runwayRef = useRef(null)
  const mobileLineRef = useRef(null)
  const mobileGlowRef = useRef(null)
  const desktopLineRef = useRef(null)
  const desktopGlowRef = useRef(null)

  const [connectedCount, setConnectedCount] = useState(getInitialConnectedCount)
  const connectedCountRef = useRef(connectedCount)

  useEffect(() => {
    connectedCountRef.current = connectedCount
  }, [connectedCount])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const runway = runwayRef.current
    if (!runway) return undefined

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const minHeightQuery = window.matchMedia('(min-height: 580px)')

    const setTransforms = (progress) => {
      const yValue = `scaleY(${progress})`
      const xValue = `scaleX(${progress})`

      if (mobileLineRef.current) {
        mobileLineRef.current.style.transform = yValue
      }
      if (mobileGlowRef.current) {
        mobileGlowRef.current.style.transform = yValue
      }
      if (desktopLineRef.current) {
        desktopLineRef.current.style.transform = xValue
      }
      if (desktopGlowRef.current) {
        desktopGlowRef.current.style.transform = xValue
      }
    }

    let frameId = null

    const updateProgress = () => {
      frameId = null

      if (reducedMotionQuery.matches || !minHeightQuery.matches) {
        setTransforms(1)
        if (connectedCountRef.current !== 4) {
          connectedCountRef.current = 4
          setConnectedCount(4)
        }
        return
      }

      const stickyTop = 65
      const scrollable = Math.max(
        1,
        runway.offsetHeight - (window.innerHeight - stickyTop),
      )
      const raw = (stickyTop - runway.getBoundingClientRect().top) / scrollable
      const progress = Math.min(1, Math.max(0, (raw - 0.04) / 0.86))

      setTransforms(progress)

      const nextCount =
        progress >= 0.97
          ? 4
          : progress >= 0.66
            ? 3
            : progress >= 0.33
              ? 2
              : 1

      if (nextCount !== connectedCountRef.current) {
        connectedCountRef.current = nextCount
        setConnectedCount(nextCount)
      }
    }

    const scheduleUpdate = () => {
      if (frameId !== null) return
      frameId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    reducedMotionQuery.addEventListener('change', scheduleUpdate)
    minHeightQuery.addEventListener('change', scheduleUpdate)

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      reducedMotionQuery.removeEventListener('change', scheduleUpdate)
      minHeightQuery.removeEventListener('change', scheduleUpdate)
    }
  }, [])

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="process-curtain-sheet relative z-10 scroll-mt-[65px] border-t border-studio-border bg-studio text-ink-dark shadow-[0_-6px_18px_rgba(14,16,20,0.18)] lg:shadow-[0_-12px_32px_rgba(14,16,20,0.28)]"
    >
      <div ref={runwayRef} className="process-runway relative">
        <div className="process-sticky-stage flex flex-col justify-between overflow-x-clip">
          <div className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 xl:py-10">
            {/* Editorial section header + live calibrated stage telemetry */}
            <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <div className="max-w-[660px]">
                <h2
                  id="process-heading"
                  className="text-balance font-display text-[clamp(1.5rem,3.4vw,2.65rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark"
                >
                  The Precision Process.
                </h2>
                <p className="mt-1.5 max-w-[60ch] text-xs leading-snug text-ink-dark-muted sm:mt-2 sm:text-sm sm:leading-relaxed lg:text-[15px]">
                  Four calibrated bay stages that turn raw clear coat into
                  locked 9H gloss.
                </p>
              </div>

              <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-studio-border bg-studio-surface px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-dark uppercase tabular-nums">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                />
                <span>STAGE 0{connectedCount} / 04</span>
              </div>
            </header>

            {/* Mobile & Tablet Vertical Circuit (<lg) */}
            <ol
              aria-label="Four-stage studio detailing process"
              className="relative my-3 grid flex-1 grid-rows-4 gap-2 sm:my-4 sm:gap-3 lg:hidden"
            >
              {/* Continuous vertical rail aligned dead-center with the 40px left nodes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[12.5%] bottom-[12.5%] left-[20px] z-0"
              >
                <div className="h-full w-[2px] -translate-x-1/2 bg-studio-border" />
                <div
                  ref={mobileGlowRef}
                  className="process-rail-track absolute inset-y-0 left-0 w-[10px] -translate-x-1/2 origin-top"
                  style={{
                    transform: 'scaleY(0)',
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(242,22,22,0.34) 50%, transparent 100%)',
                  }}
                />
                <div
                  ref={mobileLineRef}
                  className="process-rail-track absolute inset-y-0 left-0 w-[2px] -translate-x-1/2 origin-top bg-racing-signal"
                  style={{ transform: 'scaleY(0)' }}
                />
              </div>

              {PROCESS_STEPS.map((step, index) => {
                const isConnected = index < connectedCount
                const StepIcon = STEP_ICONS[step.id]

                return (
                  <li
                    key={step.id}
                    className="relative z-10 flex items-center gap-3 sm:gap-4"
                  >
                    {/* Left 40px machined titanium-rimmed junction node */}
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                      <span
                        aria-hidden="true"
                        data-connected={isConnected ? 'true' : 'false'}
                        className="process-node-ring pointer-events-none absolute inset-0 rounded-full border border-racing-signal"
                      />
                      <div
                        data-connected={isConnected ? 'true' : 'false'}
                        className={`process-node-core relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] ${
                          isConnected
                            ? 'border-racing-signal bg-ink-dark text-ink-light'
                            : 'border-titanium/65 bg-studio-surface text-ink-dark-muted'
                        }`}
                      >
                        <StepIcon connected={isConnected} />
                      </div>
                    </div>

                    {/* Right compact architectural step card */}
                    <div
                      data-connected={isConnected ? 'true' : 'false'}
                      className="relative flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-studio-border bg-studio-surface px-3.5 py-2 sm:px-4 sm:py-3"
                    >
                      {/* Pre-mounted Racing Red outline + soft outer halo (opacity-only transition) */}
                      <span
                        aria-hidden="true"
                        data-connected={isConnected ? 'true' : 'false'}
                        className="process-card-halo pointer-events-none absolute -inset-[3px] rounded-[14px] border border-racing-signal/25"
                      />
                      <span
                        aria-hidden="true"
                        data-connected={isConnected ? 'true' : 'false'}
                        className="process-card-outline pointer-events-none absolute -inset-[1px] rounded-xl border-[1.5px] border-racing"
                      />

                      <div className="relative z-10 flex items-baseline justify-between gap-2">
                        <div className="flex min-w-0 items-baseline gap-2">
                          <span
                            className={`font-mono text-[11px] font-semibold tracking-[0.08em] tabular-nums transition-colors duration-200 ${
                              isConnected
                                ? 'text-racing'
                                : 'text-ink-dark-muted'
                            }`}
                          >
                            {step.number}
                          </span>
                          <h3
                            className={`truncate font-display text-[15px] leading-tight font-bold tracking-[-0.02em] transition-colors duration-200 sm:text-base ${
                              isConnected
                                ? 'text-ink-dark'
                                : 'text-ink-dark-muted'
                            }`}
                          >
                            {step.title}
                          </h3>
                        </div>

                        <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.06em] text-ink-dark-muted uppercase min-[375px]:inline">
                          {step.telemetry}
                        </span>
                      </div>

                      <p
                        className={`relative z-10 mt-1 line-clamp-2 text-xs leading-snug transition-colors duration-200 sm:text-sm ${
                          isConnected
                            ? 'text-ink-dark-muted'
                            : 'text-ink-dark-muted/85'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* Desktop Horizontal 4-Column Schematic (lg+) */}
            <ol
              aria-label="Four-stage studio detailing process"
              className="relative my-auto hidden lg:grid lg:grid-cols-4 lg:gap-5 xl:gap-7"
            >
              {/* Continuous horizontal rail aligned dead-center with the 48px top nodes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[24px] right-[12.5%] left-[12.5%] z-0"
              >
                <div className="h-[2px] w-full -translate-y-1/2 bg-studio-border" />
                <div
                  ref={desktopGlowRef}
                  className="process-rail-track absolute inset-x-0 top-0 h-[10px] -translate-y-1/2 origin-left"
                  style={{
                    transform: 'scaleX(0)',
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(242,22,22,0.34) 50%, transparent 100%)',
                  }}
                />
                <div
                  ref={desktopLineRef}
                  className="process-rail-track absolute inset-x-0 top-0 h-[2px] -translate-y-1/2 origin-left bg-racing-signal"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>

              {PROCESS_STEPS.map((step, index) => {
                const isConnected = index < connectedCount
                const StepIcon = STEP_ICONS[step.id]

                return (
                  <li
                    key={step.id}
                    className="relative z-10 flex flex-col items-stretch"
                  >
                    {/* Top 48px machined titanium-rimmed junction node */}
                    <div className="relative mx-auto flex h-12 w-12 items-center justify-center">
                      <span
                        aria-hidden="true"
                        data-connected={isConnected ? 'true' : 'false'}
                        className="process-node-ring pointer-events-none absolute inset-0 rounded-full border border-racing-signal"
                      />
                      <div
                        data-connected={isConnected ? 'true' : 'false'}
                        className={`process-node-core relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] ${
                          isConnected
                            ? 'border-racing-signal bg-ink-dark text-ink-light'
                            : 'border-titanium/65 bg-studio-surface text-ink-dark-muted'
                        }`}
                      >
                        <StepIcon connected={isConnected} />
                      </div>
                    </div>

                    {/* Architectural step card */}
                    <div
                      data-connected={isConnected ? 'true' : 'false'}
                      className="relative mt-5 flex flex-1 flex-col rounded-xl border border-studio-border bg-studio-surface p-5 xl:p-6"
                    >
                      <span
                        aria-hidden="true"
                        data-connected={isConnected ? 'true' : 'false'}
                        className="process-card-halo pointer-events-none absolute -inset-[3px] rounded-[14px] border border-racing-signal/25"
                      />
                      <span
                        aria-hidden="true"
                        data-connected={isConnected ? 'true' : 'false'}
                        className="process-card-outline pointer-events-none absolute -inset-[1px] rounded-xl border-[1.5px] border-racing"
                      />

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-semibold tracking-[0.08em] tabular-nums transition-colors duration-200 ${
                            isConnected ? 'text-racing' : 'text-ink-dark-muted'
                          }`}
                        >
                          {step.number} / 04
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.06em] text-ink-dark-muted uppercase">
                          {step.telemetry}
                        </span>
                      </div>

                      <h3
                        className={`relative z-10 mt-3 font-display text-xl font-bold tracking-[-0.02em] transition-colors duration-200 ${
                          isConnected ? 'text-ink-dark' : 'text-ink-dark-muted'
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`relative z-10 mt-2 text-sm leading-relaxed transition-colors duration-200 ${
                          isConnected
                            ? 'text-ink-dark-muted'
                            : 'text-ink-dark-muted/85'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* Bottom calibrated studio note & route CTA */}
            <div className="flex flex-col gap-2.5 border-t border-studio-border pt-3 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
              <p className="font-mono text-[11px] leading-snug text-ink-dark-muted sm:text-xs">
                1–3 days in our climate-controlled Scottsdale bay · Never
                rushed.
              </p>

              <Link
                to="/services"
                className="btn-transition btn-arrow-trigger inline-flex min-h-[44px] w-fit items-center gap-2 font-mono text-xs font-semibold tracking-[0.06em] text-ink-dark uppercase underline-offset-4 hover:text-racing hover:underline"
              >
                <span>Explore Packages &amp; Specs</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="btn-arrow shrink-0"
                >
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
