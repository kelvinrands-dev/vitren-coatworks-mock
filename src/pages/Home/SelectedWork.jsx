import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LANE_ONE_BUILDS, LANE_TWO_BUILDS } from '../../data/builds'

const LANE_CONFIGS = [
  { id: 'lane-1', direction: 'right', durationMs: 48000, builds: LANE_ONE_BUILDS },
  { id: 'lane-2', direction: 'left', durationMs: 56000, builds: LANE_TWO_BUILDS },
]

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

function PauseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="2.25" y="2" width="2.5" height="8" rx="0.75" fill="currentColor" />
      <rect x="7.25" y="2" width="2.5" height="8" rx="0.75" fill="currentColor" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 2.1L9.8 6L3 9.9V2.1Z" fill="currentColor" />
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

function BuildCard({ build, isClone = false, isReducedMotion = false, onInspect }) {
  return (
    <button
      type="button"
      tabIndex={isClone ? -1 : 0}
      aria-hidden={isClone ? 'true' : undefined}
      onClick={(event) => onInspect(build, event.currentTarget)}
      className={`builds-card group relative w-[272px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-graphite-surface text-left sm:w-[340px] lg:w-[400px] xl:w-[430px] ${
        isReducedMotion ? 'snap-start' : ''
      }`.trim()}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-deep">
        <img
          src={build.image.src}
          alt={isClone ? '' : build.image.alt}
          width={build.image.width}
          height={build.image.height}
          loading="lazy"
          decoding="async"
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

        {/* Top calibrated readout + desktop inspect cue */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3">
          <span className="rounded border border-white/10 bg-graphite-deep/85 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink-light/90 uppercase tabular-nums">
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
  )
}

function BuildDossierModal({ build, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="build-dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Non-blurred opaque-tint scrim per DESIGN.md */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="builds-modal-scrim fixed inset-0 bg-[#121317]/75"
      />

      <div className="builds-modal-panel relative z-10 w-full max-w-[680px] overflow-hidden rounded-2xl border border-white/15 bg-graphite-surface text-ink-light shadow-[0_24px_64px_rgba(8,9,12,0.72)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-deep">
          <img
            src={build.image.src}
            alt={build.image.alt}
            width={build.image.width}
            height={build.image.height}
            className="block h-full w-full object-cover select-none"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(48,50,56,0.72) 0%, transparent 45%)',
            }}
          />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5 sm:p-4">
            <span className="rounded border border-white/15 bg-graphite-deep/90 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light uppercase tabular-nums">
              {build.code} · {build.paint}
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close build dossier"
              className="btn-transition btn-ghost-hover btn-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-graphite-deep/95 text-ink-light"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <h3
            id="build-dossier-title"
            className="font-display text-xl leading-tight font-bold tracking-[-0.025em] text-ink-light sm:text-2xl"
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

          <p className="mt-3.5 text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
            {build.summary}
          </p>

          <dl className="mt-5 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-4">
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

        <div className="flex flex-col gap-3 border-t border-white/10 bg-graphite-deep/65 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Link
            to={`/quote?service=${build.category}&size=${build.vehicleSizeId}`}
            className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-racing px-5 text-sm font-semibold text-ink-light"
          >
            <span>Quote Similar Build</span>
            <ArrowRightIcon className="btn-arrow" />
          </Link>

          <Link
            to="/work"
            className="btn-transition btn-ghost-hover btn-press inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-graphite-deep px-4 font-mono text-xs font-medium tracking-[0.06em] text-ink-light uppercase"
          >
            View All Builds
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function SelectedWork() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [isUserPaused, setIsUserPaused] = useState(false)
  const [selectedBuild, setSelectedBuild] = useState(null)

  const sectionRef = useRef(null)
  const laneRefs = useRef([null, null])
  const trackRefs = useRef([null, null])
  const animationsRef = useRef([null, null])
  const lastTriggerRef = useRef(null)

  const laneStateRef = useRef([
    { currentRate: 1, hovered: false, focused: false },
    { currentRate: 1, hovered: false, focused: false },
  ])
  const scrollBoostRef = useRef(0)
  const isVisibleRef = useRef(true)
  const userPausedRef = useRef(false)
  const modalOpenRef = useRef(false)
  const damperFrameRef = useRef(null)
  const lastDamperTimeRef = useRef(0)

  userPausedRef.current = isUserPaused
  modalOpenRef.current = selectedBuild !== null

  const stopDamper = useCallback(() => {
    if (damperFrameRef.current !== null) {
      window.cancelAnimationFrame(damperFrameRef.current)
      damperFrameRef.current = null
    }
  }, [])

  const runDamperStep = useCallback(function step(now) {
    if (!isVisibleRef.current) {
      damperFrameRef.current = null
      return
    }

    const prevTime = lastDamperTimeRef.current || now
    const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000))
    lastDamperTimeRef.current = now

    scrollBoostRef.current *= Math.exp(-dt * 6.5)
    if (scrollBoostRef.current < 0.004) {
      scrollBoostRef.current = 0
    }

    const globalPaused = userPausedRef.current || modalOpenRef.current
    let needsMoreFrames = scrollBoostRef.current > 0

    for (let i = 0; i < 2; i += 1) {
      const anim = animationsRef.current[i]
      const state = laneStateRef.current[i]
      if (!anim) continue

      const isBraked = globalPaused || state.hovered || state.focused
      const targetRate = isBraked ? 0 : 1 + scrollBoostRef.current
      const speed = isBraked ? 11 : 6.5

      state.currentRate += (targetRate - state.currentRate) * (1 - Math.exp(-dt * speed))

      if (Math.abs(targetRate - state.currentRate) < 0.004) {
        state.currentRate = targetRate
      } else {
        needsMoreFrames = true
      }

      const safeRate = state.currentRate < 0.004 ? 0 : state.currentRate
      if (safeRate > 0 && anim.playState === 'paused') {
        anim.play()
      }
      anim.playbackRate = safeRate
    }

    if (needsMoreFrames) {
      damperFrameRef.current = window.requestAnimationFrame(step)
    } else {
      damperFrameRef.current = null
      lastDamperTimeRef.current = 0
    }
  }, [])

  const ensureDamperRunning = useCallback(() => {
    if (reducedMotion || !isVisibleRef.current) return
    if (damperFrameRef.current !== null) return
    lastDamperTimeRef.current = performance.now()
    damperFrameRef.current = window.requestAnimationFrame(runDamperStep)
  }, [reducedMotion, runDamperStep])

  // Track prefers-reduced-motion changes live
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => setReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Initialize off-main-thread WAAPI animations + IntersectionObserver + passive scroll velocity
  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return undefined

    const createdAnims = []

    for (let i = 0; i < LANE_CONFIGS.length; i += 1) {
      const trackEl = trackRefs.current[i]
      if (!trackEl || typeof trackEl.animate !== 'function') continue

      const { direction, durationMs } = LANE_CONFIGS[i]
      const keyframes =
        direction === 'right'
          ? [
              { transform: 'translate3d(-50%, 0, 0)' },
              { transform: 'translate3d(0, 0, 0)' },
            ]
          : [
              { transform: 'translate3d(0, 0, 0)' },
              { transform: 'translate3d(-50%, 0, 0)' },
            ]

      const anim = trackEl.animate(keyframes, {
        duration: durationMs,
        iterations: Infinity,
        easing: 'linear',
      })

      anim.playbackRate = 1
      animationsRef.current[i] = anim
      laneStateRef.current[i].currentRate = 1
      createdAnims.push(anim)
    }

    let observer = null
    if (typeof window.IntersectionObserver !== 'undefined' && sectionRef.current) {
      observer = new window.IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry) return

          isVisibleRef.current = entry.isIntersecting
          if (!entry.isIntersecting) {
            stopDamper()
            for (const anim of animationsRef.current) {
              if (anim && anim.playState === 'running') {
                anim.pause()
              }
            }
          } else {
            for (let i = 0; i < animationsRef.current.length; i += 1) {
              const anim = animationsRef.current[i]
              if (anim && anim.playState === 'paused') {
                anim.play()
              }
            }
            ensureDamperRunning()
          }
        },
        { rootMargin: '140px 0px' },
      )
      observer.observe(sectionRef.current)
    }

    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const nextY = window.scrollY
      const delta = Math.abs(nextY - lastScrollY)
      lastScrollY = nextY

      if (!isVisibleRef.current || userPausedRef.current || modalOpenRef.current) {
        return
      }
      if (delta < 2) return

      const boost = Math.min(1.6, delta / 48)
      if (boost > scrollBoostRef.current) {
        scrollBoostRef.current = boost
      }
      ensureDamperRunning()
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer?.disconnect()
      stopDamper()
      for (const anim of createdAnims) {
        anim.cancel()
      }
      animationsRef.current = [null, null]
    }
  }, [reducedMotion, ensureDamperRunning, stopDamper])

  // Trigger smooth brake/resume whenever user pause or modal open state flips
  useEffect(() => {
    ensureDamperRunning()
  }, [isUserPaused, selectedBuild, ensureDamperRunning])

  const handleLanePointerEnter = (index, event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    laneStateRef.current[index].hovered = true
    if (laneRefs.current[index]) {
      laneRefs.current[index].dataset.hovered = 'true'
    }
    ensureDamperRunning()
  }

  const handleLanePointerLeave = (index) => {
    if (reducedMotion) return
    laneStateRef.current[index].hovered = false
    if (laneRefs.current[index]) {
      laneRefs.current[index].dataset.hovered = 'false'
    }
    ensureDamperRunning()
  }

  const handleLaneFocusCapture = (index) => {
    if (reducedMotion) return
    laneStateRef.current[index].focused = true
    ensureDamperRunning()
  }

  const handleLaneBlurCapture = (index, event) => {
    if (reducedMotion) return
    if (laneRefs.current[index]?.contains(event.relatedTarget)) return
    laneStateRef.current[index].focused = false
    ensureDamperRunning()
  }

  const handleInspectBuild = useCallback((build, triggerEl) => {
    lastTriggerRef.current = triggerEl
    setSelectedBuild(build)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedBuild(null)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="relative overflow-x-clip border-t border-white/10 bg-graphite text-ink-light"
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

      {/* Top Header Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pt-8 xl:pt-10">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[700px]">
            <h2
              id="selected-work-heading"
              className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-light lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
            >
              Selected Studio Builds.
            </h2>
            <p className="mt-2.5 max-w-[66ch] text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
              Porsches, Ferraris, AMG SUVs, and daily drivers corrected and
              ceramic-locked in Scottsdale—hover or tap any build to inspect.
            </p>
          </div>

          {!reducedMotion ? (
            <button
              type="button"
              aria-pressed={isUserPaused}
              onClick={() => setIsUserPaused((prev) => !prev)}
              className="btn-transition btn-ghost-hover btn-press inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2.5 rounded-lg border border-white/15 bg-graphite-deep px-3.5 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light uppercase tabular-nums"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-200 ${
                  isUserPaused ? 'bg-titanium/50' : 'bg-racing-signal'
                }`}
              />
              {isUserPaused ? <PlayIcon /> : <PauseIcon />}
              <span>12 Builds · {isUserPaused ? 'Play' : 'Pause'}</span>
            </button>
          ) : (
            <div className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-graphite-deep px-3.5 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light uppercase tabular-nums">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
              />
              <span>12 Studio Builds</span>
            </div>
          )}
        </header>
      </div>

      {/* Full-Bleed Dual-Lane Kinetic Inspection Bay */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Recent Scottsdale ceramic coating and paint correction builds"
        className="relative z-10 mt-8 border-y border-white/10 py-5 sm:mt-10 sm:py-6 lg:py-7"
      >
        {/* Center High-CRI overhead inspection light pool */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 78% at 50% 50%, rgba(255,255,255,0.055) 0%, transparent 72%)',
          }}
        />

        {/* Side Matte Graphite bay shadow vignette masks */}
        {!reducedMotion && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 sm:w-20 lg:w-32"
              style={{
                background:
                  'linear-gradient(to right, #27282c 0%, rgba(39,40,44,0.84) 38%, transparent 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 sm:w-20 lg:w-32"
              style={{
                background:
                  'linear-gradient(to left, #27282c 0%, rgba(39,40,44,0.84) 38%, transparent 100%)',
              }}
            />
          </>
        )}

        <div className="relative z-10 space-y-4 sm:space-y-5">
          {LANE_CONFIGS.map((lane, laneIndex) => (
            <div
              key={lane.id}
              ref={(node) => {
                laneRefs.current[laneIndex] = node
              }}
              data-hovered="false"
              onPointerEnter={(event) => handleLanePointerEnter(laneIndex, event)}
              onPointerLeave={() => handleLanePointerLeave(laneIndex)}
              onFocusCapture={() => handleLaneFocusCapture(laneIndex)}
              onBlurCapture={(event) => handleLaneBlurCapture(laneIndex, event)}
              className={`builds-lane ${
                reducedMotion
                  ? 'flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 sm:gap-5 sm:px-6 lg:px-8'
                  : 'overflow-hidden'
              }`}
            >
              {reducedMotion ? (
                lane.builds.map((build) => (
                  <BuildCard
                    key={build.id}
                    build={build}
                    isReducedMotion
                    onInspect={handleInspectBuild}
                  />
                ))
              ) : (
                <div
                  ref={(node) => {
                    trackRefs.current[laneIndex] = node
                  }}
                  className="builds-track"
                >
                  <div className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5">
                    {lane.builds.map((build) => (
                      <BuildCard
                        key={build.id}
                        build={build}
                        onInspect={handleInspectBuild}
                      />
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
                  >
                    {lane.builds.map((build) => (
                      <BuildCard
                        key={`${build.id}-clone`}
                        build={build}
                        isClone
                        onInspect={handleInspectBuild}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Conversion Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-12 lg:px-8 lg:pb-8 xl:pb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs leading-relaxed text-ink-light-muted">
            Every key insured in-bay · Climate-controlled Scottsdale curing
            bays.
          </p>

          <Link
            to="/work"
            className="btn-transition btn-racing-hover btn-press btn-arrow-trigger inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-racing px-6 text-sm font-semibold text-ink-light sm:w-auto sm:shrink-0 sm:text-[15px]"
          >
            <span>View All Studio Builds</span>
            <ArrowRightIcon className="btn-arrow" />
          </Link>
        </div>
      </div>

      {selectedBuild && (
        <BuildDossierModal build={selectedBuild} onClose={handleCloseModal} />
      )}
    </section>
  )
}
