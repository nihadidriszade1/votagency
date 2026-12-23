import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useScrollPosition } from '../hooks/useScrollPosition'
import { useSiteData } from '../context/SiteDataContext'
import { seoXidmetler } from '../data/seoXidmetler'
import Button from './ui/Button'
import VotLogo from './ui/VotLogo'

const NAV_ITEMS = [
  { name: 'Ana Səhifə', hash: '#hero' },
  { name: 'Xidmətlər', hash: '#services', hasDropdown: true },
  { name: 'Portfel', hash: '#smm-portfel' },
  { name: 'Haqqımızda', hash: '#about' },
  { name: 'Komanda', hash: '#team' },
  { name: 'Suallar', hash: '#faq' },
  { name: 'Əlaqə', hash: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#hero')
  const { isScrolled } = useScrollPosition(30)
  const location = useLocation()
  const navigate = useNavigate()
  const dropdownRef = useRef<HTMLLIElement>(null)
  const closeTimeoutRef = useRef<number | null>(null)
  const { data } = useSiteData()
  const { settings } = data
  const seoServices = data.seoServices.length ? data.seoServices : seoXidmetler

  const isServiceRoute = seoServices.some((x) => `/${x.slug}` === location.pathname)

  // Close on Escape and outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        setServicesDropdownOpen(false)
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [])

  // Track active section on scroll on Home
  useEffect(() => {
    if (location.pathname !== '/') return

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35
      for (const item of NAV_ITEMS) {
        const element = document.querySelector(item.hash)
        if (element) {
          const top = (element as HTMLElement).offsetTop
          const height = (element as HTMLElement).offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.hash)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  const openDropdown = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current)
    setServicesDropdownOpen(true)
  }

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesDropdownOpen(false)
    }, 150)
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, hash: string) => {
    e.preventDefault()
    setIsOpen(false)
    setServicesDropdownOpen(false)

    if (location.pathname !== '/') {
      navigate(`/${hash}`)
    } else {
      const element = document.querySelector(hash)
      if (element) {
        const yOffset = -80
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
        setActiveSection(hash)
      }
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[1000] border-b transition-all duration-300 ${
        isScrolled
          ? 'glass-effect py-3.5 border-border-rengi/80 shadow-lg shadow-black/30'
          : 'bg-transparent py-5 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, '#hero')}
          aria-label="VOT Agency — Ana səhifə"
          className="text-xl sm:text-2xl text-white transition-transform hover:scale-[1.02] flex items-center group"
        >
          <VotLogo />
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Əsas naviqasiya" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-7 list-none">
            {NAV_ITEMS.map((item) => {
              const isActive =
                location.pathname === '/'
                  ? activeSection === item.hash
                  : Boolean(item.hasDropdown && isServiceRoute)

              if (item.hasDropdown) {
                return (
                  <li
                    key={item.hash}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesDropdownOpen((v) => !v)}
                      className={`relative inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-200 py-1.5 cursor-pointer ${
                        isActive || servicesDropdownOpen ? 'text-white' : 'text-boz hover:text-white'
                      }`}
                    >
                      {item.name}
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesDropdownOpen ? 'rotate-180 text-mor' : ''
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-mor rounded-full shadow-[0_0_10px_rgba(139,92,246,1)]" />
                      )}
                    </button>

                    {/* Glassmorphic Mega Dropdown */}
                    {servicesDropdownOpen && (
                      <div
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[600px] lg:w-[660px] animate-fade-in"
                        role="menu"
                      >
                        <div className="rounded-2xl border border-white/10 bg-[#070d1c]/95 backdrop-blur-xl shadow-2xl shadow-black/60 p-4">
                          <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-white/5">
                            <span className="font-mono text-[11px] uppercase tracking-wider text-mor">
                              Əsas xidmətlərimiz
                            </span>
                            <a
                              href="/#services"
                              onClick={(e) => handleNavClick(e, '#services')}
                              className="font-mono text-[11px] text-boz hover:text-white transition-colors"
                            >
                              10 canlı demo →
                            </a>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5">
                            {seoServices.map((x) => {
                              const current = location.pathname === `/${x.slug}`
                              return (
                                <Link
                                  key={x.slug}
                                  to={`/${x.slug}`}
                                  role="menuitem"
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className={`group rounded-xl px-3.5 py-3 transition-all border ${
                                    current
                                      ? 'bg-mor/15 border-mor/40 text-white'
                                      : 'border-transparent hover:bg-white/[0.04] hover:border-white/10'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-sm font-semibold text-white group-hover:text-mor transition-colors">
                                      {x.ad}
                                    </span>
                                    <span className="text-xs text-boz group-hover:text-white group-hover:translate-x-0.5 transition-all">
                                      →
                                    </span>
                                  </div>
                                  <p className="mt-1 text-xs text-boz line-clamp-1 font-light">
                                    {x.qisaTesvir}
                                  </p>
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                )
              }

              return (
                <li key={item.hash}>
                  <a
                    href={`/${item.hash}`}
                    onClick={(e) => handleNavClick(e, item.hash)}
                    className={`relative text-[13px] font-medium transition-colors duration-200 py-1.5 ${
                      isActive ? 'text-white' : 'text-boz hover:text-white'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-mor rounded-full shadow-[0_0_10px_rgba(139,92,246,1)] animate-fade-in" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Contact CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          {settings.showNavbarBadge && (
            <span className="mono-pill hidden xl:inline-flex">{settings.navbarBadge}</span>
          )}
          <Button
            as="a"
            href="/#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            variant="primary"
            size="sm"
          >
            Pulsuz analiz
          </Button>
        </div>

        {/* Mobile menu Toggle Button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-xl p-2.5 text-boz hover:bg-qara hover:text-white focus:outline-none transition-colors border border-border-rengi/40 bg-qara/25"
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
          >
            <span className="sr-only">Menyunu aç</span>
            {isOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div
          className="md:hidden border-b border-border-rengi/80 bg-tund-qara/98 backdrop-blur-xl absolute top-full left-0 w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-fade-in"
          id="mobile-menu"
        >
          <div className="space-y-1.5 px-6 pb-8 pt-4 flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.hash
              if (item.hasDropdown) {
                return (
                  <div key={item.hash} className="rounded-xl border border-white/5 bg-white/[0.02] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      aria-expanded={mobileServicesOpen}
                      className="w-full flex items-center justify-between px-4 py-3 text-base font-bold text-white"
                    >
                      <span>{item.name}</span>
                      <svg
                        className={`w-4 h-4 text-mor transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    {mobileServicesOpen && (
                      <div className="px-3 pb-3 grid grid-cols-1 gap-1 border-t border-white/5 pt-2">
                        {seoServices.map((x) => (
                          <Link
                            key={x.slug}
                            to={`/${x.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-mor/10 hover:text-white transition-colors"
                          >
                            <span>{x.ad}</span>
                            <span className="text-xs text-mor">→</span>
                          </Link>
                        ))}
                        <a
                          href="/#services"
                          onClick={(e) => handleNavClick(e, '#services')}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-mono text-boz hover:text-white"
                        >
                          <span>Bütün interaktiv demolar</span>
                          <span>10 demo →</span>
                        </a>
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <a
                  key={item.hash}
                  href={`/${item.hash}`}
                  onClick={(e) => handleNavClick(e, item.hash)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold transition-all ${
                    isActive
                      ? 'bg-mor/10 text-white border-l-4 border-mor'
                      : 'text-boz hover:bg-qara/50 hover:text-white'
                  }`}
                >
                  {item.name}
                  {isActive && <span className="w-2 h-2 bg-mor rounded-full" />}
                </a>
              )
            })}
            <div className="pt-5 border-t border-border-rengi/50 mt-4">
              <Button
                as="a"
                href="/#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                variant="primary"
                size="md"
                className="w-full justify-center"
              >
                Pulsuz SWOT Analizi <span className="ml-1">→</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
