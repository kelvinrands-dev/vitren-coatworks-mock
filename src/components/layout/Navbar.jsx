import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Process', to: '/#process' },
  { label: 'FAQ', to: '/#faq' },
]

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const routeKey = `${pathname}${hash}`
  const [openForRoute, setOpenForRoute] = useState(null)
  const menuOpen = openForRoute === routeKey

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenForRoute(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const isActive = (to) => {
    if (to.startsWith('/#')) {
      return pathname === '/' && hash === to.slice(1)
    }
    return pathname === to
  }

  return (
    <header className="sticky top-0 z-40 border-b border-obsidian-border bg-obsidian/95 md:bg-obsidian/90 md:backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-baseline gap-2 pr-2"
          aria-label="Vitren Coatworks home"
        >
          <span className="font-display text-lg font-bold tracking-[-0.03em] text-ink-light sm:text-xl">
            VITREN
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.18em] text-stone/75 uppercase sm:inline">
            COATWORKS
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`btn-transition inline-flex min-h-[44px] items-center text-sm font-medium ${
                  active
                    ? 'text-ink-light'
                    : 'text-ink-light-muted hover:text-ink-light'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+14805550194"
            className="btn-transition inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.06em] text-ink-light-muted tabular-nums hover:text-ink-light"
          >
            (480) 555-0194
          </a>
          <Link
            to="/quote"
            className="btn-transition btn-offwhite-hover inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-ink-light px-4 text-sm font-semibold text-obsidian"
          >
            Get a Free Quote
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/quote"
            className="btn-transition btn-offwhite-hover inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-ink-light px-3.5 text-xs font-semibold text-obsidian"
          >
            Free Quote
          </Link>
          <button
            type="button"
            onClick={() =>
              setOpenForRoute((prev) => (prev === routeKey ? null : routeKey))
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-obsidian-border bg-obsidian-surface text-ink-light"
          >
            {menuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-obsidian-border bg-obsidian px-4 pt-3 pb-5 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpenForRoute(null)}
                  className={`flex min-h-[48px] items-center justify-between border-b border-obsidian-border/70 text-base font-medium ${
                    active ? 'text-ink-light' : 'text-ink-light-muted'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-stone/75">→</span>
                </Link>
              )
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-3">
            <a
              href="tel:+14805550194"
              className="flex min-h-[48px] items-center justify-between rounded-[4px] border border-obsidian-border bg-obsidian-surface px-4 font-mono text-sm text-ink-light tabular-nums"
            >
              <span className="text-xs tracking-[0.08em] text-stone/75 uppercase">
                Scottsdale Studio
              </span>
              <span>(480) 555-0194</span>
            </a>
            <Link
              to="/quote"
              onClick={() => setOpenForRoute(null)}
              className="btn-transition btn-offwhite-hover inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] bg-ink-light px-5 text-sm font-semibold text-obsidian"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
