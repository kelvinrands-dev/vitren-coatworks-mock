import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useActiveSection } from '../../hooks/useActiveSection'

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Process', to: '/#process' },
  { label: 'FAQ', to: '/#faq' },
]

const TOP_ENTER_Y = 12
const TOP_LEAVE_Y = 36
const TIP_INITIAL_DELAY_MS = 380
const TIP_REENTER_DELAY_MS = 150
const TIP_VISIBLE_MS = 5000

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const routeKey = `${pathname}${hash}`
  const [openForRoute, setOpenForRoute] = useState(null)
  const [tipRoute, setTipRoute] = useState(null)
  const menuOpen = openForRoute === routeKey
  const drawerRef = useRef(null)
  const tipTimersRef = useRef({ show: null, hide: null })
  const wasAtTopRef = useRef(true)
  const isQuoteRoute = pathname === '/quote'

  const activeSection = useActiveSection(['process', 'faq'], {
    enabled: pathname === '/',
  })

  const showHomeTip = pathname !== '/' && tipRoute === pathname && !menuOpen

  const clearTipTimers = useCallback(() => {
    if (tipTimersRef.current.show !== null) {
      window.clearTimeout(tipTimersRef.current.show)
      tipTimersRef.current.show = null
    }
    if (tipTimersRef.current.hide !== null) {
      window.clearTimeout(tipTimersRef.current.hide)
      tipTimersRef.current.hide = null
    }
  }, [])

  const dismissHomeTip = useCallback(() => {
    clearTipTimers()
    setTipRoute(null)
  }, [clearTipTimers])

  useEffect(() => {
    if (pathname === '/') return undefined

    const scheduleTip = (delayMs) => {
      clearTipTimers()
      tipTimersRef.current.show = window.setTimeout(() => {
        tipTimersRef.current.show = null
        setTipRoute(pathname)
        tipTimersRef.current.hide = window.setTimeout(() => {
          tipTimersRef.current.hide = null
          setTipRoute((prev) => (prev === pathname ? null : prev))
        }, TIP_VISIBLE_MS)
      }, delayMs)
    }

    const atTop = window.scrollY <= TOP_ENTER_Y
    wasAtTopRef.current = atTop
    if (atTop) {
      scheduleTip(TIP_INITIAL_DELAY_MS)
    }

    const handleScroll = () => {
      if (window.scrollY > TOP_LEAVE_Y) {
        wasAtTopRef.current = false
        clearTipTimers()
        setTipRoute(null)
      } else if (window.scrollY <= TOP_ENTER_Y && !wasAtTopRef.current) {
        wasAtTopRef.current = true
        scheduleTip(TIP_REENTER_DELAY_MS)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      clearTipTimers()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [pathname, clearTipTimers])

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
      const targetId = to.slice(2)
      return (
        pathname === '/' &&
        (activeSection === targetId || (!activeSection && hash === to.slice(1)))
      )
    }
    return pathname === to
  }

  const handleNavClick = (event, to) => {
    setOpenForRoute(null)
    if (to.startsWith('/#') && pathname === '/') {
      const targetId = to.slice(2)
      const target = document.getElementById(targetId)
      if (target) {
        event.preventDefault()
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        })
        if (hash !== to.slice(1)) {
          window.history.pushState(null, '', to)
        }
      }
    }
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-racing focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-ink-light focus:shadow-lg"
        >
          Skip to main content
        </a>
        <div className="relative z-50 border-b border-white/10 bg-graphite bg-linear-to-b from-white/[0.055] via-white/[0.015] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_0_rgba(14,16,20,0.18)]">
          <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-8">
            <div className="relative lg:justify-self-start">
              <Link
                to="/"
                onClick={() => {
                  setOpenForRoute(null)
                  dismissHomeTip()
                }}
                className="inline-flex min-h-[44px] flex-col justify-center pr-2 leading-none"
                aria-label="Vitren Coatworks home"
              >
                <span className="font-display text-[17px] leading-none font-bold tracking-[0.04em] text-ink-light sm:text-[19px]">
                  VITREN
                </span>
                <span className="mt-[3px] font-mono text-[8.5px] leading-none tracking-[0.26em] text-[#9ea4b0] uppercase sm:text-[9px]">
                  COATWORKS
                </span>
              </Link>

              <Link
                to="/"
                data-visible={showHomeTip ? 'true' : 'false'}
                aria-hidden={!showHomeTip}
                tabIndex={showHomeTip ? 0 : -1}
                onClick={() => {
                  setOpenForRoute(null)
                  dismissHomeTip()
                }}
                className="nav-home-tip absolute top-full left-0 z-50 mt-2.5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-graphite-deep px-2.5 py-1.5 whitespace-nowrap shadow-[0_12px_28px_rgba(8,9,12,0.5)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-4 h-2 w-2 rotate-45 border-t border-l border-white/15 bg-graphite-deep"
                />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-racing-signal"
                />
                <span className="font-mono text-[10.5px] font-medium tracking-[0.04em] text-ink-light">
                  <span className="lg:hidden">Tap logo for Home</span>
                  <span className="hidden lg:inline">Click logo for Home</span>
                </span>
              </Link>
            </div>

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
                    onClick={(event) => handleNavClick(event, item.to)}
                    aria-current={
                      !item.to.startsWith('/#') && active ? 'page' : undefined
                    }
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
              {!isQuoteRoute && (
                <Link
                  to="/quote"
                  className="btn-transition btn-racing-hover btn-press inline-flex min-h-[44px] items-center justify-center rounded-lg bg-racing px-4 text-sm font-semibold text-ink-light"
                >
                  Get a Free Quote
                </Link>
              )}
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              {isQuoteRoute ? (
                <a
                  href="tel:+14805550194"
                  onClick={() => setOpenForRoute(null)}
                  className="btn-transition btn-press inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-graphite-deep px-3 font-mono text-[11px] font-medium text-ink-light"
                >
                  Call Studio
                </a>
              ) : (
                <Link
                  to="/quote"
                  onClick={() => setOpenForRoute(null)}
                  className="btn-transition btn-racing-hover btn-press inline-flex min-h-[44px] items-center justify-center rounded-lg bg-racing px-3.5 text-xs font-semibold text-ink-light"
                >
                  Free Quote
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  dismissHomeTip()
                  setOpenForRoute((prev) =>
                    prev === routeKey ? null : routeKey,
                  )
                }}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={
                  menuOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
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
                  onClick={(event) => handleNavClick(event, item.to)}
                  aria-current={
                    !item.to.startsWith('/#') && active ? 'page' : undefined
                  }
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

      <div aria-hidden="true" className="h-[65px] shrink-0" />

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
