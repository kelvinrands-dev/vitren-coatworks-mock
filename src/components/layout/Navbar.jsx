import { useEffect, useRef, useState } from 'react'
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
  const drawerRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenForRoute(null)
    }
    const handleScroll = () => setOpenForRoute(null)
    const handleWheel = (event) => {
      if (!drawerRef.current?.contains(event.target)) {
        setOpenForRoute(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleWheel)
    }
  }, [menuOpen])

  const isActive = (to) => {
    if (to.startsWith('/#')) {
      return pathname === '/' && hash === to.slice(1)
    }
    return pathname === to
  }

  return (
    <>
      <header className="sticky top-0 z-40">
        <div className="relative z-50 border-b border-white/10 bg-graphite bg-linear-to-b from-white/[0.055] via-white/[0.015] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_0_rgba(14,16,20,0.18)]">
          <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-8">
            <Link
              to="/"
              onClick={() => setOpenForRoute(null)}
              className="inline-flex min-h-[44px] flex-col justify-center pr-2 leading-none lg:justify-self-start"
              aria-label="Vitren Coatworks home"
            >
              <span className="font-display text-[17px] leading-none font-bold tracking-[0.04em] text-ink-light sm:text-[19px]">
                VITREN
              </span>
              <span className="mt-[3px] font-mono text-[8.5px] leading-none tracking-[0.26em] text-[#9ea4b0] uppercase sm:text-[9px]">
                COATWORKS
              </span>
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 lg:flex lg:justify-self-center"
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

            <div className="hidden items-center gap-5 lg:flex lg:justify-self-end">
              <a
                href="tel:+14805550194"
                className="btn-transition inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.06em] text-ink-light-muted tabular-nums hover:text-ink-light"
              >
                (480) 555-0194
              </a>
              <Link
                to="/quote"
                className="btn-transition btn-racing-hover btn-press inline-flex min-h-[44px] items-center justify-center rounded-lg bg-racing px-4 text-sm font-semibold text-ink-light"
              >
                Get a Free Quote
              </Link>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <Link
                to="/quote"
                onClick={() => setOpenForRoute(null)}
                className="btn-transition btn-racing-hover btn-press inline-flex min-h-[44px] items-center justify-center rounded-lg bg-racing px-3.5 text-xs font-semibold text-ink-light"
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
                className="btn-transition btn-press inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-graphite-deep text-ink-light"
              >
                <span className="relative block h-4 w-[18px]" aria-hidden="true">
                  <span
                    className={`nav-burger-bar absolute top-[7px] left-0 h-[1.75px] w-full rounded-full bg-current ${
                      menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-[5px]'
                    }`}
                  />
                  <span
                    className={`nav-burger-bar absolute top-[7px] left-0 h-[1.75px] w-full rounded-full bg-current ${
                      menuOpen ? 'scale-x-50 opacity-0' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`nav-burger-bar absolute top-[7px] left-0 h-[1.75px] w-full rounded-full bg-current ${
                      menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[5px]'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Overlay mobile dropdown: positioned outside document flow so page content never shifts */}
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          data-open={menuOpen ? 'true' : 'false'}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className="nav-drawer absolute inset-x-0 top-full z-40 border-b border-white/15 bg-graphite-deep bg-linear-to-b from-white/[0.045] via-white/[0.012] to-transparent px-4 pt-2 pb-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_48px_rgba(8,9,12,0.55)] lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((item, index) => {
              const active = isActive(item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpenForRoute(null)}
                  className={`nav-drawer-item nav-drawer-item-${index + 1} flex min-h-[48px] items-center justify-between border-b border-white/10 text-base font-medium ${
                    active ? 'text-ink-light' : 'text-ink-light-muted'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-titanium">→</span>
                </Link>
              )
            })}
          </nav>

          <div className="nav-drawer-item nav-drawer-item-5 mt-4">
            <a
              href="tel:+14805550194"
              className="btn-transition btn-press flex min-h-[48px] items-center justify-between rounded-lg border border-white/10 bg-white/[0.05] px-4 font-mono text-sm text-ink-light tabular-nums"
            >
              <span className="text-xs tracking-[0.08em] text-[#9ea4b0] uppercase">
                Scottsdale Studio
              </span>
              <span>(480) 555-0194</span>
            </a>
          </div>
        </div>
      </header>

      {/* Dimmed outside-click scrim covering webpage area below navbar only */}
      <div
        aria-hidden="true"
        data-open={menuOpen ? 'true' : 'false'}
        onClick={() => setOpenForRoute(null)}
        onTouchMove={() => setOpenForRoute(null)}
        className="nav-scrim fixed inset-x-0 top-[65px] bottom-0 z-30 bg-[#121317]/55 lg:hidden"
      />
    </>
  )
}
