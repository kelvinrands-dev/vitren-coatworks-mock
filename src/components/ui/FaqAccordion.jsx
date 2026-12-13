import { useId, useRef, useState } from 'react'

function PlusIcon({ className = '' }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <path
        d="M7 2.25V11.75M2.25 7H11.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Accessible studio briefing accordion.
 * All items start collapsed by default; supports single-open or multi-open mode
 * and WAI-ARIA ArrowUp / ArrowDown / Home / End keyboard focus navigation.
 */
export default function FaqAccordion({
  items = [],
  allowMultiple = false,
  className = '',
}) {
  const [openIds, setOpenIds] = useState([])
  const baseId = useId()
  const triggerRefs = useRef([])

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const isCurrentlyOpen = prev.includes(id)
      if (isCurrentlyOpen) {
        return prev.filter((itemId) => itemId !== id)
      }
      return allowMultiple ? [...prev, id] : [id]
    })
  }

  const handleKeyDown = (event, index) => {
    const count = items.length
    if (count === 0) return

    let nextIndex = null
    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % count
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = count - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      triggerRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div
      className={`divide-y divide-studio-border overflow-hidden rounded-2xl border border-studio-border bg-studio-surface ${className}`.trim()}
    >
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id)
        const triggerId = `${baseId}-trigger-${item.id}`
        const panelId = `${baseId}-panel-${item.id}`

        return (
          <div
            key={item.id}
            data-open={isOpen ? 'true' : 'false'}
            className={`faq-item transition-colors duration-200 ${
              isOpen ? 'bg-[#FAFBFD]' : 'bg-studio-surface'
            }`}
          >
            <h3>
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el
                }}
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="faq-trigger flex min-h-[60px] w-full items-center gap-3.5 px-4 py-4 text-left sm:gap-4 sm:px-5 sm:py-4.5"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-8 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-medium tabular-nums transition-colors duration-180 ${
                    isOpen
                      ? 'border-graphite bg-graphite text-ink-light'
                      : 'border-studio-border bg-studio text-ink-dark-muted'
                  }`}
                >
                  {item.index}
                </span>

                <span className="flex-1 font-display text-[15px] leading-snug font-semibold tracking-[-0.015em] text-ink-dark sm:text-[16px]">
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-180 ${
                    isOpen
                      ? 'border-racing/25 bg-racing/[0.06] text-racing'
                      : 'border-studio-border bg-studio text-ink-dark-muted'
                  }`}
                >
                  <PlusIcon className="faq-plus-icon" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
            >
              {isOpen && (
                <div className="faq-answer-reveal pr-4 pb-5 pl-[3.25rem] sm:pr-6 sm:pb-5 sm:pl-[3.75rem]">
                  <p className="max-w-[62ch] text-sm leading-[1.65] text-ink-dark-muted">
                    {item.answer}
                  </p>
                  {item.specTag && (
                    <div className="mt-3 inline-flex items-center gap-2 rounded-md border border-studio-border bg-studio px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-ink-dark">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                      />
                      <span>{item.specTag}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
