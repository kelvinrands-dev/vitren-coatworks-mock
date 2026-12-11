import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BeforeAfterSlider from '../../components/ui/BeforeAfterSlider'

const PROOF_STATS = [
  { label: 'Swirl Removal', value: 'Up to 95%' },
  { label: 'Glass Shield', value: '9H SiO2' },
  { label: 'Controlled Cure', value: '48-Hr' },
]

export default function BeforeAfterProof() {
  const stageObserverRef = useRef(null)
  const [revealed, setRevealed] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    if (revealed) return undefined
    const target = stageObserverRef.current
    if (!target || typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setRevealed(true))
      return () => cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [revealed])

  return (
    <section
      id="before-after"
      aria-labelledby="proof-heading"
      className="proof-curtain-sheet relative z-10 flex min-h-[calc(100lvh-65px)] scroll-mt-[65px] flex-col overflow-x-clip border-t border-studio-border bg-studio text-ink-dark shadow-[0_-6px_18px_rgba(14,16,20,0.18)] lg:h-[calc(100svh-65px)] lg:min-h-[500px] lg:max-h-[920px] lg:shadow-[0_-12px_32px_rgba(14,16,20,0.28)]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-4 pt-8 pb-6 sm:px-6 sm:pt-10 sm:pb-8 lg:px-8 lg:pt-5 lg:pb-5 xl:pt-7 xl:pb-7">
        {/* Top editorial headline */}
        <header className="mx-auto max-w-[680px] text-center">
          <h2
            id="proof-heading"
            className="text-balance font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink-dark lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]"
          >
            Swirl-Marked to Mirror Gloss.
          </h2>
          <p className="mx-auto mt-2.5 max-w-[54ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[15px] lg:mt-1.5 lg:max-w-[64ch] lg:text-sm xl:mt-2 xl:text-[15px]">
            Drag across the Obsidian Black finish to inspect multi-stage machine
            correction locked under 9H SiO2 ceramic.
          </p>
        </header>

        {/* Center seamless studio Cybertruck stage */}
        <div
          ref={stageObserverRef}
          className="relative my-auto flex min-h-0 flex-col items-center justify-center py-4 lg:py-1"
        >
          <div className="w-full max-w-[960px] lg:max-w-[min(880px,calc((100svh-355px)*2.95))]">
            <div
              data-revealed={revealed ? 'true' : 'false'}
              className="proof-vehicle-glide relative z-20"
            >
              <BeforeAfterSlider
                beforeSrc="/images/proof-cybertruck-before.webp"
                afterSrc="/images/proof-cybertruck-after.webp"
                beforeAlt="Obsidian Black Tesla Cybertruck before correction showing severe wash swirls, oxidized haze, and desert road dust"
                afterAlt="Obsidian Black Tesla Cybertruck after multi-stage machine paint correction and 9H SiO2 ceramic coating with mirror studio gloss"
                width={1189}
                height={394}
                beforeLabel="Before · Swirled"
                afterLabel="After · 9H SiO2"
                ariaLabel="Drag to compare Obsidian Black Cybertruck before and after paint correction"
                variant="seamless"
                autoHint
                revealed={revealed}
              />
            </div>

            {/* Dual-layer matte studio floor contact shadow */}
            <div
              data-revealed={revealed ? 'true' : 'false'}
              aria-hidden="true"
              className="proof-shadow-settle pointer-events-none relative z-10"
            >
              <div
                className="mx-auto -mt-[2.1%] h-3.5 w-[86%] rounded-full sm:h-4"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(14,16,20,0.34) 0%, rgba(14,16,20,0.16) 48%, transparent 76%)',
                }}
              />
              <div
                className="mx-auto -mt-[2%] h-6 w-[94%] rounded-full sm:h-8"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(14,16,20,0.12) 0%, rgba(14,16,20,0.04) 55%, transparent 80%)',
                }}
              />
            </div>

            <p className="mt-2 text-center font-mono text-[10px] tracking-[0.14em] text-ink-dark-muted uppercase sm:mt-2.5">
              Drag slider or use arrow keys to inspect
            </p>
          </div>
        </div>

        {/* Bottom calibrated telemetry strip & primary route CTA */}
        <div className="flex flex-col gap-4 border-t border-studio-border pt-4 sm:pt-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pt-3.5 xl:pt-4">
          <dl className="grid grid-cols-3 divide-x divide-studio-border lg:min-w-[540px]">
            {PROOF_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col justify-between ${
                  index === 0 ? 'pr-3 sm:pr-6' : 'px-3 sm:px-6'
                } ${index === PROOF_STATS.length - 1 ? 'pr-0' : ''}`}
              >
                <dt className="font-mono text-[10px] leading-tight tracking-[0.08em] text-ink-dark-muted uppercase sm:text-[11px]">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-mono text-sm leading-none font-semibold tracking-[-0.02em] text-ink-dark tabular-nums sm:text-lg lg:text-[21px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            to="/work"
            className="btn-transition btn-obsidian-hover btn-press inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-ink-dark px-6 text-sm font-semibold text-ink-light sm:w-auto sm:text-[15px] lg:min-h-[44px] lg:shrink-0 xl:min-h-[46px]"
          >
            <span>Explore Full Gallery</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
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
    </section>
  )
}
