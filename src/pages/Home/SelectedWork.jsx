import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LANE_ONE_BUILDS, LANE_TWO_BUILDS } from '../../data/builds'

const LANE_CONFIGS = [
  { id: 'lane-1', baseVelocity: 44, initialOffsetRatio: 0.12, builds: LANE_ONE_BUILDS },
  { id: 'lane-2', baseVelocity: -38, initialOffsetRatio: 0.34, builds: LANE_TWO_BUILDS },
]

function wrapX(x, loopWidth) {
  if (!loopWidth || loopWidth <= 0) return 0
  return (((x % loopWidth) + loopWidth) % loopWidth) - loopWidth
}

function createInitialLaneState(baseVelocity) {
  return {
    x: 0,
    initialized: false,
    loopWidth: 0,
    velocity: baseVelocity,
    hovered: false,
    keyboardFocused: false,
    pointerActive: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastMoveTime: 0,
    holdStartedAt: 0,
    isHorizontalDrag: false,
    isVerticalScroll: false,
    dragVelocity: 0,
    coasting: false,
    resumeAt: 0,
    suppressClickUntil: 0,
  }
}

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

function BuildCard({
  build,
  laneIndex,
  isClone = false,
  isReducedMotion = false,
  onInspect,
}) {
  return (
    <button
      type="button"
      tabIndex={isClone ? -1 : 0}
      aria-hidden={isClone ? 'true' : undefined}
      onClick={(event) => onInspect(laneIndex, build, event)}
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

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      htmlEl.style.overflow = prevHtmlOverflow
      bodyEl.style.overflow = prevBodyOverflow
      bodyEl.style.paddingRight = prevBodyPaddingRight
    }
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
        className="builds-modal-scrim fixed inset-0 touch-none bg-[#121317]/75"
      />

      <div className="builds-modal-panel relative z-10 max-h-[86svh] w-full max-w-[440px] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-graphite-surface text-ink-light shadow-[0_24px_64px_rgba(8,9,12,0.72)] md:max-w-[820px] md:overflow-hidden">
        {/* Shared close button across mobile & desktop */}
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
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-deep md:col-span-6 md:aspect-auto md:min-h-[340px]">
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
              <span className="inline-block rounded border border-white/15 bg-graphite-deep/90 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-light uppercase tabular-nums">
                {build.code} · {build.paint}
              </span>
            </div>
          </div>

          {/* Right Calibrated Specs & Actions Column */}
          <div className="flex flex-col justify-between md:col-span-6">
            <div className="p-5 sm:p-6">
              <h3
                id="build-dossier-title"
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

            <div className="flex flex-col gap-2.5 border-t border-white/10 bg-graphite-deep/65 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
      </div>
    </div>
  )
}

export default function SelectedWork() {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isUserPaused, setIsUserPaused] = useState(false)
  const [selectedBuild, setSelectedBuild] = useState(null)

  const sectionRef = useRef(null)
  const laneRefs = useRef([null, null])
  const trackRefs = useRef([null, null])
  const groupRefs = useRef([null, null])
  const lastTriggerRef = useRef(null)
  const openedByKeyboardRef = useRef(false)

  const laneStateRef = useRef(
    LANE_CONFIGS.map((cfg) => createInitialLaneState(cfg.baseVelocity)),
  )
  const scrollBoostRef = useRef(0)
  const isVisibleRef = useRef(true)
  const userPausedRef = useRef(false)
  const modalOpenRef = useRef(false)
  const frameRef = useRef(null)
  const lastFrameTimeRef = useRef(0)

  userPausedRef.current = isUserPaused
  modalOpenRef.current = selectedBuild !== null

  const stopLoop = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
    lastFrameTimeRef.current = 0
  }, [])

  const applyTrackTransform = useCallback((index) => {
    const trackEl = trackRefs.current[index]
    if (!trackEl) return
    const { x } = laneStateRef.current[index]
    trackEl.style.transform = `translate3d(${x.toFixed(3)}px, 0, 0)`
  }, [])

  const syncLoopWidth = useCallback(
    (index) => {
      const groupEl = groupRefs.current[index]
      if (!groupEl) return
      const width = groupEl.getBoundingClientRect().width
      if (width <= 0) return

      const state = laneStateRef.current[index]
      const cfg = LANE_CONFIGS[index]
      state.loopWidth = width

      if (!state.initialized) {
        state.x = -width * cfg.initialOffsetRatio
        state.initialized = true
      } else {
        state.x = wrapX(state.x, width)
      }
      applyTrackTransform(index)
    },
    [applyTrackTransform],
  )

  const stepPhysics = useCallback(
    function tick(now) {
      if (!isVisibleRef.current) {
        frameRef.current = null
        lastFrameTimeRef.current = 0
        return
      }

      const prevTime = lastFrameTimeRef.current || now
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000))
      lastFrameTimeRef.current = now

      scrollBoostRef.current *= Math.exp(-dt * 6.0)
      if (scrollBoostRef.current < 0.004) {
        scrollBoostRef.current = 0
      }

      const globalPaused = userPausedRef.current || modalOpenRef.current

      for (let i = 0; i < LANE_CONFIGS.length; i += 1) {
        const state = laneStateRef.current[i]
        const cfg = LANE_CONFIGS[i]
        const trackEl = trackRefs.current[i]
        if (!trackEl) continue

        if (state.loopWidth <= 0) {
          syncLoopWidth(i)
          if (state.loopWidth <= 0) continue
        }

        // Priority 1: Active pointer hold or horizontal drag
        if (state.pointerActive && !state.isVerticalScroll) {
          state.velocity = 0
          state.dragVelocity *= Math.exp(-dt * 12)
          applyTrackTransform(i)
          continue
        }

        // Priority 2: Post-release inertial coast to rest
        if (state.coasting) {
          state.x = wrapX(state.x + state.velocity * dt, state.loopWidth)
          state.velocity *= Math.exp(-dt * 6.5)

          if (Math.abs(state.velocity) < 6) {
            state.velocity = 0
            state.coasting = false
            state.resumeAt = now + 850
          }

          applyTrackTransform(i)
          continue
        }

        // Priority 3: Post-interaction dwell before gently resuming
        if (now < state.resumeAt) {
          state.velocity = 0
          applyTrackTransform(i)
          continue
        }

        // Priority 4: Smooth cruise, gentle hover slowdown (35%), or global pause
        const isPaused = globalPaused || state.keyboardFocused
        let targetVelocity = 0
        if (!isPaused) {
          targetVelocity = state.hovered
            ? cfg.baseVelocity * 0.35
            : cfg.baseVelocity * (1 + scrollBoostRef.current)
        }

        const easeRate = isPaused ? 10 : state.hovered ? 7.5 : 4.2
        state.velocity +=
          (targetVelocity - state.velocity) * (1 - Math.exp(-dt * easeRate))

        if (Math.abs(targetVelocity - state.velocity) < 0.2) {
          state.velocity = targetVelocity
        }

        if (state.velocity !== 0) {
          state.x = wrapX(state.x + state.velocity * dt, state.loopWidth)
        }

        applyTrackTransform(i)
      }

      frameRef.current = window.requestAnimationFrame(tick)
    },
    [applyTrackTransform, syncLoopWidth],
  )

  const startLoop = useCallback(() => {
    if (reducedMotion || !isVisibleRef.current) return
    if (frameRef.current !== null) return
    lastFrameTimeRef.current = performance.now()
    frameRef.current = window.requestAnimationFrame(stepPhysics)
  }, [reducedMotion, stepPhysics])

  // Track prefers-reduced-motion changes live
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const frame = window.requestAnimationFrame(() => {
      if (mediaQuery.matches) setReducedMotion(true)
    })
    const handleChange = () => setReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => {
      window.cancelAnimationFrame(frame)
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  // Initialize continuous physics loop, ResizeObserver, IntersectionObserver, and scroll boost
  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return undefined

    for (let i = 0; i < LANE_CONFIGS.length; i += 1) {
      syncLoopWidth(i)
    }

    let resizeObserver = null
    if (typeof window.ResizeObserver !== 'undefined') {
      resizeObserver = new window.ResizeObserver(() => {
        for (let i = 0; i < LANE_CONFIGS.length; i += 1) {
          syncLoopWidth(i)
        }
      })
      for (const groupEl of groupRefs.current) {
        if (groupEl) resizeObserver.observe(groupEl)
      }
    }

    let intersectionObserver = null
    if (typeof window.IntersectionObserver !== 'undefined' && sectionRef.current) {
      intersectionObserver = new window.IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry) return

          isVisibleRef.current = entry.isIntersecting
          if (entry.isIntersecting) {
            startLoop()
          } else {
            stopLoop()
          }
        },
        { rootMargin: '140px 0px' },
      )
      intersectionObserver.observe(sectionRef.current)
    } else {
      startLoop()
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

      const boost = Math.min(1.5, delta / 52)
      if (boost > scrollBoostRef.current) {
        scrollBoostRef.current = boost
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    const touchMoveHandlers = laneRefs.current.map((laneEl, index) => {
      if (!laneEl) return null
      const onTouchMove = (event) => {
        if (laneStateRef.current[index]?.isHorizontalDrag) {
          event.preventDefault()
        }
      }
      laneEl.addEventListener('touchmove', onTouchMove, { passive: false })
      return { laneEl, onTouchMove }
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      for (const entry of touchMoveHandlers) {
        if (entry) {
          entry.laneEl.removeEventListener('touchmove', entry.onTouchMove)
        }
      }
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      stopLoop()
    }
  }, [reducedMotion, syncLoopWidth, startLoop, stopLoop])

  const handleLanePointerEnter = (index, event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    laneStateRef.current[index].hovered = true
    if (laneRefs.current[index]) {
      laneRefs.current[index].dataset.hovered = 'true'
    }
  }

  const handleLanePointerLeave = (index) => {
    if (reducedMotion) return
    laneStateRef.current[index].hovered = false
    if (laneRefs.current[index]) {
      laneRefs.current[index].dataset.hovered = 'false'
    }
  }

  const handleLanePointerDown = (index, event) => {
    if (reducedMotion) return
    if (event.pointerType === 'mouse' && event.button !== 0) return

    const now = performance.now()
    const state = laneStateRef.current[index]
    state.pointerActive = true
    state.pointerId = event.pointerId
    state.startX = event.clientX
    state.startY = event.clientY
    state.lastX = event.clientX
    state.lastMoveTime = now
    state.holdStartedAt = now
    state.isHorizontalDrag = false
    state.isVerticalScroll = false
    state.dragVelocity = 0
    state.coasting = false
    state.resumeAt = 0
  }

  const handleLanePointerMove = (index, event) => {
    if (reducedMotion) return
    const state = laneStateRef.current[index]
    if (!state.pointerActive || event.pointerId !== state.pointerId) return
    if (state.isVerticalScroll) return

    const totalDx = event.clientX - state.startX
    const totalDy = event.clientY - state.startY

    if (!state.isHorizontalDrag) {
      if (Math.abs(totalDy) > 8 && Math.abs(totalDy) > Math.abs(totalDx)) {
        state.isVerticalScroll = true
        state.pointerActive = false
        state.pointerId = null
        return
      }

      const lockThreshold = event.pointerType === 'touch' ? 5 : 6
      if (Math.abs(totalDx) > lockThreshold && Math.abs(totalDx) >= Math.abs(totalDy)) {
        state.isHorizontalDrag = true
        const laneEl = laneRefs.current[index]
        if (laneEl) {
          laneEl.dataset.dragging = 'true'
          try {
            laneEl.setPointerCapture?.(event.pointerId)
          } catch {
            // Ignore capture errors on synthetic pointers
          }
        }
      }
    }

    if (!state.isHorizontalDrag) return

    const now = performance.now()
    const dx = event.clientX - state.lastX
    const dtSec = Math.max(0.004, (now - state.lastMoveTime) / 1000)
    state.lastX = event.clientX
    state.lastMoveTime = now

    if (state.loopWidth > 0) {
      state.x = wrapX(state.x + dx, state.loopWidth)
      applyTrackTransform(index)
    }

    const instantVelocity = Math.max(-1600, Math.min(1600, dx / dtSec))
    state.dragVelocity = state.dragVelocity * 0.45 + instantVelocity * 0.55
  }

  const finishPointerInteraction = (index, event, isCancel = false) => {
    const state = laneStateRef.current[index]
    if (!state.pointerActive) return
    if (!isCancel && event.pointerId !== state.pointerId) return

    const now = performance.now()
    const wasDrag = state.isHorizontalDrag
    const holdDuration = now - state.holdStartedAt
    const releaseVelocity = state.dragVelocity
    const activePointerId = state.pointerId

    const laneEl = laneRefs.current[index]
    if (laneEl) {
      laneEl.dataset.dragging = 'false'
      if (activePointerId !== null) {
        try {
          if (laneEl.hasPointerCapture?.(activePointerId)) {
            laneEl.releasePointerCapture(activePointerId)
          }
        } catch {
          // Ignore release errors
        }
      }
    }

    state.pointerActive = false
    state.pointerId = null
    state.isHorizontalDrag = false
    state.isVerticalScroll = false

    if (wasDrag) {
      state.suppressClickUntil = now + 350
      if (!isCancel && Math.abs(releaseVelocity) > 45) {
        state.velocity = releaseVelocity
        state.coasting = true
      } else {
        state.velocity = 0
        state.coasting = false
        state.resumeAt = now + 850
      }
    } else if (!isCancel && holdDuration >= 220) {
      state.suppressClickUntil = now + 350
      state.velocity = 0
      state.coasting = false
      state.resumeAt = now + 700
    }
  }

  const handleLaneFocusCapture = (index, event) => {
    if (reducedMotion) return
    if (event.target?.matches?.(':focus-visible')) {
      laneStateRef.current[index].keyboardFocused = true
    } else {
      laneStateRef.current[index].keyboardFocused = false
    }
  }

  const handleLaneBlurCapture = (index, event) => {
    if (reducedMotion) return
    if (laneRefs.current[index]?.contains(event.relatedTarget)) return
    laneStateRef.current[index].keyboardFocused = false
  }

  const handleInspectBuild = useCallback((laneIndex, build, event) => {
    if (performance.now() < laneStateRef.current[laneIndex].suppressClickUntil) {
      event.preventDefault()
      return
    }

    openedByKeyboardRef.current = event.detail === 0
    lastTriggerRef.current = event.currentTarget
    setSelectedBuild(build)
  }, [])

  const handleCloseModal = useCallback(() => {
    for (const state of laneStateRef.current) {
      state.keyboardFocused = false
    }

    const shouldRestoreFocus = openedByKeyboardRef.current
    openedByKeyboardRef.current = false
    setSelectedBuild(null)

    if (shouldRestoreFocus) {
      window.requestAnimationFrame(() => {
        lastTriggerRef.current?.focus()
      })
    }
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
              Porsches, Ferraris, AMG SUVs, and daily drivers ceramic-locked in
              Scottsdale—drag any lane to scrub, or tap a build to inspect.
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
              data-dragging="false"
              data-interactive={reducedMotion ? 'false' : 'true'}
              onDragStart={(event) => event.preventDefault()}
              onPointerEnter={(event) => handleLanePointerEnter(laneIndex, event)}
              onPointerLeave={() => handleLanePointerLeave(laneIndex)}
              onPointerDown={(event) => handleLanePointerDown(laneIndex, event)}
              onPointerMove={(event) => handleLanePointerMove(laneIndex, event)}
              onPointerUp={(event) => finishPointerInteraction(laneIndex, event, false)}
              onPointerCancel={(event) => finishPointerInteraction(laneIndex, event, true)}
              onLostPointerCapture={(event) => {
                if (event.target !== event.currentTarget) return
                finishPointerInteraction(laneIndex, event, true)
              }}
              onFocusCapture={(event) => handleLaneFocusCapture(laneIndex, event)}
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
                    laneIndex={laneIndex}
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
                  <div
                    ref={(node) => {
                      groupRefs.current[laneIndex] = node
                    }}
                    className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
                  >
                    {lane.builds.map((build) => (
                      <BuildCard
                        key={build.id}
                        build={build}
                        laneIndex={laneIndex}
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
                        laneIndex={laneIndex}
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
