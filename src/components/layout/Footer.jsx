import { Link } from 'react-router-dom'

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Process', to: '/#process' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Get a Quote', to: '/quote' },
]

export default function Footer() {
  return (
    <footer className="footer-monolith relative overflow-hidden border-t border-white/10 bg-[#141519] text-ink-light">
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8 lg:pt-14 lg:pb-10">
        {/* Top Utility Row */}
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:flex sm:flex-col sm:gap-0.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="btn-transition footer-link inline-flex min-h-[44px] items-center text-[15px] font-medium text-ink-light sm:text-base"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start sm:items-end sm:text-right">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-ink-light-muted uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
              />
              <span>Scottsdale Studio · By Appointment</span>
            </p>

            <a
              href="mailto:studio@vitrencoatworks.com"
              className="btn-transition footer-contact-link mt-3 inline-flex min-h-[44px] items-center text-sm font-medium text-ink-light/90 sm:text-[15px]"
            >
              studio@vitrencoatworks.com
            </a>

            <a
              href="tel:+14805550194"
              className="btn-transition footer-contact-link inline-flex min-h-[44px] items-center font-mono text-sm font-medium tracking-[0.04em] text-ink-light tabular-nums"
            >
              (480) 555-0194
            </a>

            <div className="mt-2 space-y-1 text-xs leading-relaxed text-ink-light-muted sm:text-[13px]">
              <p>15420 N Hayden Rd, Suite 108 · Scottsdale, AZ 85260</p>
              <p className="font-mono text-[11.5px] tracking-[0.03em] tabular-nums">
                Mon–Sat · 8:00 AM – 6:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Monumental Recessed Diffused VITREN Wordmark */}
        <div
          aria-hidden="true"
          className="relative mt-8 overflow-hidden select-none sm:mt-10 lg:mt-12"
        >
          <span className="footer-wordmark block w-full text-center font-display text-[clamp(4.4rem,22vw,16.5rem)] leading-[0.84] font-bold tracking-[-0.04em] uppercase">
            VITREN
          </span>
          <div className="footer-wordmark-wash pointer-events-none absolute inset-x-0 bottom-0 h-[55%]" />
        </div>

        {/* Quiet Concept Disclosure Bar */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs leading-relaxed text-ink-light-muted/85 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[78ch]">
            Vitren Coatworks is an illustrative flagship concept designed and
            engineered by Kelvin Ojeamiren (
            <a
              href="https://kelvinweb.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-transition footer-disclosure-link text-ink-light/90 underline decoration-white/25 underline-offset-4"
            >
              kelvinweb.dev
            </a>
            ). Pricing, reviews, and studio details are for demonstration
            purposes.
          </p>
          <p className="shrink-0 font-mono text-[11px] tracking-[0.06em] text-ink-light-muted/75 uppercase tabular-nums">
            © 2026 Vitren Coatworks
          </p>
        </div>
      </div>
    </footer>
  )
}
