import { useRef } from 'react'
import { VEHICLE_SIZES } from '../../data/services'

function getMultiplierBadge(multiplier) {
  if (multiplier <= 1) return 'Base'
  return `+${Math.round((multiplier - 1) * 100)}%`
}

export default function VehicleSizeToggle({
  value = 'sedan',
  onChange,
  tone = 'dark',
  className = '',
  idPrefix = 'vehicle-size',
}) {
  const buttonRefs = useRef([])
  const activeIndex = Math.max(
    0,
    VEHICLE_SIZES.findIndex((size) => size.id === value),
  )

  const handleKeyDown = (event, currentIndex) => {
    const count = VEHICLE_SIZES.length
    let nextIndex = null

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % count
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + count) % count
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = count - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    const nextSize = VEHICLE_SIZES[nextIndex]
    if (nextSize && onChange) {
      onChange(nextSize.id)
    }
    buttonRefs.current[nextIndex]?.focus()
  }

  const isDark = tone === 'dark'

  return (
    <div
      role="radiogroup"
      aria-label="Vehicle size class"
      className={`relative grid grid-cols-1 rounded-lg p-1 sm:grid-cols-3 ${
        isDark
          ? 'border border-white/12 bg-graphite-deep'
          : 'border border-studio-border bg-studio'
      } ${className}`.trim()}
    >
      {/* GPU-composited sliding active thumb (vertical on mobile, horizontal on sm+) */}
      <div
        aria-hidden="true"
        data-index={activeIndex}
        className="size-toggle-thumb pointer-events-none absolute inset-x-1 top-1 h-[calc((100%-8px)/3)] sm:inset-y-1 sm:right-auto sm:left-1 sm:h-auto sm:w-[calc((100%-8px)/3)]"
      >
        <div
          className={`h-full w-full rounded-[6px] ${
            isDark
              ? 'bg-studio-surface shadow-[0_2px_8px_rgba(14,16,20,0.28)]'
              : 'bg-graphite shadow-[0_2px_8px_rgba(14,16,20,0.14)]'
          }`}
        />
      </div>

      {VEHICLE_SIZES.map((size, index) => {
        const isSelected = index === activeIndex
        const badge = getMultiplierBadge(size.multiplier)

        return (
          <button
            key={size.id}
            ref={(node) => {
              buttonRefs.current[index] = node
            }}
            id={`${idPrefix}-${size.id}`}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange?.(size.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`btn-press relative z-10 flex min-h-[46px] flex-row items-center justify-between gap-2 rounded-[6px] px-3.5 py-2.5 text-left transition-colors duration-150 sm:min-h-[48px] sm:justify-center sm:px-3 sm:py-2 sm:text-center ${
              isSelected
                ? isDark
                  ? 'text-ink-dark'
                  : 'text-ink-light'
                : isDark
                  ? 'text-ink-light-muted hover:text-ink-light'
                  : 'text-ink-dark-muted hover:text-ink-dark'
            }`}
          >
            <span className="flex items-center gap-2 sm:gap-1.5">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-150 ${
                  isSelected
                    ? 'bg-racing-signal'
                    : isDark
                      ? 'bg-white/20'
                      : 'bg-ink-dark/20'
                }`}
              />
              <span className="text-[13px] leading-tight font-semibold tracking-[-0.01em] sm:hidden">
                {size.label}
              </span>
              <span className="hidden text-[13px] leading-tight font-semibold tracking-[-0.01em] whitespace-nowrap sm:inline">
                {size.shortLabel}
              </span>
            </span>

            <span
              className={`font-mono text-[10px] leading-none font-medium tracking-[0.06em] tabular-nums uppercase ${
                isSelected
                  ? isDark
                    ? 'text-ink-dark-muted'
                    : 'text-ink-light-muted'
                  : isDark
                    ? 'text-titanium'
                    : 'text-ink-dark-muted/80'
              }`}
            >
              {badge}
            </span>
          </button>
        )
      })}
    </div>
  )
}
