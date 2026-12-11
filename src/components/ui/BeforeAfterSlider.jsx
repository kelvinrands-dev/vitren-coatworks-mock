import { useCallback, useEffect, useRef } from 'react'

function clampPercentage(value) {
  return Math.min(100, Math.max(0, value))
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  width,
  height,
  beforeLabel = 'Before · Swirled',
  afterLabel = 'After · 9H SiO2',
  ariaLabel = 'Compare before and after paint correction',
  initialPosition = 50,
  variant = 'seamless',
  autoHint = false,
  revealed = true,
  loading = 'lazy',
  className = '',
}) {
  const stageRef = useRef(null)
  const beforeLayerRef = useRef(null)
  const dividerTrackRef = useRef(null)
  const handleRef = useRef(null)
  const rangeInputRef = useRef(null)

  const positionRef = useRef(clampPercentage(initialPosition))
  const activePointerIdRef = useRef(null)
  const hasInteractedRef = useRef(false)
  const hintFrameRef = useRef(0)
  const hintTimerRef = useRef(0)

  const applyPosition = useCallback((rawPct) => {
    const pct = clampPercentage(rawPct)
    positionRef.current = pct

    if (beforeLayerRef.current) {
      beforeLayerRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`
    }
    if (dividerTrackRef.current) {
      dividerTrackRef.current.style.transform = `translate3d(${pct}%, 0, 0)`
    }
    if (rangeInputRef.current) {
      rangeInputRef.current.value = String(Math.round(pct))
    }
  }, [])

  const cancelAutoHint = useCallback(() => {
    hasInteractedRef.current = true
    if (hintTimerRef.current) {
      window.clearTimeout(hintTimerRef.current)
      hintTimerRef.current = 0
    }
    if (hintFrameRef.current) {
      cancelAnimationFrame(hintFrameRef.current)
      hintFrameRef.current = 0
    }
  }, [])

  useEffect(() => {
    applyPosition(initialPosition)
  }, [applyPosition, initialPosition])

  useEffect(() => {
    if (!autoHint || !revealed || hasInteractedRef.current) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const basePct = clampPercentage(initialPosition)
    const dipPct = Math.max(12, basePct - 8)

    hintTimerRef.current = window.setTimeout(() => {
      if (hasInteractedRef.current) return
      const start = performance.now()
      const duration = 760

      const tick = (now) => {
        if (hasInteractedRef.current) return
        const progress = Math.min(1, (now - start) / duration)
        // Smooth 50 -> 42 -> 50 single inspection sweep
        const wave = Math.sin(progress * Math.PI)
        const eased = easeInOutCubic(wave)
        applyPosition(basePct + (dipPct - basePct) * eased)

        if (progress < 1) {
          hintFrameRef.current = requestAnimationFrame(tick)
        } else {
          applyPosition(basePct)
          hintFrameRef.current = 0
        }
      }

      hintFrameRef.current = requestAnimationFrame(tick)
    }, 520)

    return () => {
      if (hintTimerRef.current) {
        window.clearTimeout(hintTimerRef.current)
        hintTimerRef.current = 0
      }
      if (hintFrameRef.current) {
        cancelAnimationFrame(hintFrameRef.current)
        hintFrameRef.current = 0
      }
    }
  }, [applyPosition, autoHint, initialPosition, revealed])

  const updateFromClientX = useCallback(
    (clientX) => {
      const stage = stageRef.current
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      if (rect.width <= 0) return
      const pct = ((clientX - rect.left) / rect.width) * 100
      applyPosition(pct)
    },
    [applyPosition]
  )

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (activePointerIdRef.current !== null) return

    cancelAutoHint()
    activePointerIdRef.current = event.pointerId
    event.currentTarget.setPointerCapture(event.pointerId)
    handleRef.current?.setAttribute('data-dragging', 'true')
    updateFromClientX(event.clientX)
  }

  const handlePointerMove = (event) => {
    if (event.pointerId !== activePointerIdRef.current) return
    updateFromClientX(event.clientX)
  }

  const endPointerDrag = (event) => {
    if (event.pointerId !== activePointerIdRef.current) return
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    activePointerIdRef.current = null
    handleRef.current?.setAttribute('data-dragging', 'false')
  }

  const handleRangeChange = (event) => {
    cancelAutoHint()
    applyPosition(Number(event.currentTarget.value))
  }

  const handleRangeKeyDown = (event) => {
    cancelAutoHint()
    const step = event.shiftKey ? 10 : 2
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault()
      applyPosition(positionRef.current - step)
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault()
      applyPosition(positionRef.current + step)
    } else if (event.key === 'PageDown') {
      event.preventDefault()
      applyPosition(positionRef.current - 10)
    } else if (event.key === 'PageUp') {
      event.preventDefault()
      applyPosition(positionRef.current + 10)
    } else if (event.key === 'Home') {
      event.preventDefault()
      applyPosition(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      applyPosition(100)
    }
  }

  const handleRangeFocus = (event) => {
    const showRing = event.currentTarget.matches(':focus-visible')
    handleRef.current?.setAttribute('data-focused', showRing ? 'true' : 'false')
  }

  const handleRangeBlur = () => {
    handleRef.current?.setAttribute('data-focused', 'false')
  }

  const isFramed = variant === 'framed'
  const aspectStyle = width && height ? { aspectRatio: `${width} / ${height}` } : undefined

  return (
    <div className={`relative w-full ${className}`}>
      {/* Corner inspection labels */}
      {isFramed ? null : (
        <div
          aria-hidden="true"
          className="mb-2 flex items-center justify-between px-0.5 font-mono text-[10px] font-medium tracking-[0.12em] uppercase sm:mb-3 sm:text-[11px]"
        >
          <span className="text-ink-dark-muted">{beforeLabel}</span>
          <span className="inline-flex items-center gap-1.5 text-ink-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-racing" />
            {afterLabel}
          </span>
        </div>
      )}

      {/* Interactive split stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        style={aspectStyle}
        className={`relative w-full touch-pan-y select-none cursor-ew-resize ${
          isFramed
            ? 'overflow-hidden rounded-xl border border-studio-border bg-studio-surface'
            : 'overflow-x-clip'
        }`}
      >
        {/* Accessible keyboard range input */}
        <input
          ref={rangeInputRef}
          type="range"
          min={0}
          max={100}
          step={1}
          defaultValue={clampPercentage(initialPosition)}
          aria-label={ariaLabel}
          onChange={handleRangeChange}
          onKeyDown={handleRangeKeyDown}
          onFocus={handleRangeFocus}
          onBlur={handleRangeBlur}
          className="sr-only"
        />

        {/* Base layer: After (corrected + ceramic-coated) */}
        <img
          src={afterSrc}
          alt={afterAlt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          draggable={false}
          className={`pointer-events-none block h-full w-full select-none ${
            isFramed ? 'object-cover' : 'object-contain'
          }`}
        />

        {/* Clipped overlay: Before (swirled / oxidized / road-dusted) */}
        <div
          ref={beforeLayerRef}
          style={{ clipPath: `inset(0 ${100 - clampPercentage(initialPosition)}% 0 0)` }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={beforeSrc}
            alt={beforeAlt}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            draggable={false}
            className={`block h-full w-full select-none ${
              isFramed ? 'object-cover' : 'object-contain'
            }`}
          />
        </div>

        {/* Framed variant corner pills */}
        {isFramed ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between"
          >
            <span className="rounded-md border border-white/15 bg-graphite-deep/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.1em] text-ink-light uppercase">
              {beforeLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-graphite-deep/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.1em] text-ink-light uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-racing" />
              {afterLabel}
            </span>
          </div>
        ) : null}

        {/* GPU-translated vertical inspection scan line + machined dial */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-x-clip"
        >
          <div
            ref={dividerTrackRef}
            style={{ transform: `translate3d(${clampPercentage(initialPosition)}%, 0, 0)` }}
            className="relative h-full w-full"
          >
            {/* Razor-thin high-CRI inspection scan line */}
            <div
              className="slider-scanline absolute inset-y-0 left-0 w-[2px] -translate-x-1/2"
              style={{
                background:
                  'linear-gradient(90deg, rgba(14,16,20,0.92) 0%, rgba(14,16,20,0.92) 55%, rgba(255,255,255,0.72) 55%, rgba(255,255,255,0.72) 100%)',
                maskImage: isFramed
                  ? 'none'
                  : 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
                WebkitMaskImage: isFramed
                  ? 'none'
                  : 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
              }}
            />

            {/* Machined 48px circular dial handle */}
            <div
              ref={handleRef}
              data-dragging="false"
              data-focused="false"
              className="slider-handle absolute top-[54%] left-0 flex h-12 w-12 items-center justify-center rounded-full border border-titanium/80 bg-ink-dark text-ink-light shadow-[0_8px_20px_rgba(14,16,20,0.28)]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M7.25 6.5L3.75 10L7.25 13.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.75 6.5L16.25 10L12.75 13.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="10" r="1.25" className="fill-racing-signal" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
