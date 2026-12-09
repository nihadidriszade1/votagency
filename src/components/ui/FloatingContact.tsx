import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useSiteData } from '../../context/SiteDataContext'

export default function FloatingContact() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { data, telUrl, whatsappUrl } = useSiteData()
  const { settings } = data

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 280)
      setShowTop(window.scrollY > 900)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsOpen(false)
    if (location.pathname !== '/') {
      navigate('/#contact')
      return
    }
    const element = document.getElementById('contact')
    if (element) {
      const yOffset = -80
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-50 animate-fade-in select-none">
      {/* Social Action Circles */}
      <div
        className={`flex flex-col gap-3 transition-all duration-300 ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-4 scale-90 pointer-events-none md:opacity-100 md:translate-y-0 md:scale-100 md:pointer-events-auto'
        }`}
      >
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Yuxarı qayıt"
            aria-label="Səhifənin yuxarısına qayıt"
            className="w-11 h-11 rounded-full glass-effect hover:bg-white/10 hover:border-white/25 flex items-center justify-center text-slate-300 hover:text-white shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer self-end"
          >
            <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        )}

        <a
          href={telUrl}
          title={`Zəng et: ${settings.phoneDisplay}`}
          aria-label={`Zəng et: ${settings.phoneDisplay}`}
          className="w-12 h-12 rounded-full glass-effect hover:bg-mor/15 hover:border-mor/40 flex items-center justify-center text-slate-300 hover:text-white shadow-lg transition-all duration-300 hover:scale-110"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </a>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp-da yazın"
          aria-label="WhatsApp-da yazın"
          className="w-12 h-12 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 hover:bg-[#25D366]/25 hover:border-[#25D366]/60 flex items-center justify-center text-[#25D366] hover:text-[#3bf07c] shadow-lg transition-all duration-300 hover:scale-110"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.739-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.63-1.019-5.101-2.872-6.958C16.612 1.884 14.15 1.879 12 1.879c-5.438 0-9.863 4.414-9.866 9.851-.001 1.77.472 3.5 1.371 5.031l-.995 3.63 3.737-.98c1.514.825 3.01 1.253 4.5 1.253zm11.366-7.734c-.3-.15-1.775-.875-2.05-1.05-.275-.1-.475-.15-.675.15t-.775.975c-.2.225-.4.25-.7.1-.3-.15-1.268-.467-2.417-1.492-.892-.796-1.493-1.78-1.668-2.08-.175-.3-.02-.463.13-.612.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525s-.675-1.625-.925-2.225c-.244-.589-.491-.58-.675-.589H8.5c-.2 0-.525.075-.8.375s-1.05 1.025-1.05 2.5 1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.112 4.525.715.31 1.272.495 1.71.635.717.228 1.37.196 1.885.119.574-.085 1.775-.725 2.025-1.425.25-.7.25-1.3.175-1.425-.075-.1-.275-.2-.575-.35z" />
          </svg>
        </a>

        <a
          href={settings.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram səhifəmiz (@votmediagroup)"
          aria-label="Instagram səhifəmiz (@votmediagroup)"
          className="w-12 h-12 rounded-full glass-effect hover:bg-[#3b82f6]/10 hover:border-[#3b82f6]/40 flex items-center justify-center text-slate-300 hover:text-[#3b82f6] shadow-lg transition-all duration-300 hover:scale-110"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
          </svg>
        </a>
      </div>

      {/* Main Drawer/Floating CTA row */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Əlaqə kanallarını açın"
          aria-expanded={isOpen}
          className="w-12 h-12 rounded-full glass-effect border-mor/30 text-mor md:hidden flex items-center justify-center shadow-lg transition-transform active:scale-95"
        >
          {isOpen ? (
            <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={handleScrollToContact}
          className="bg-gradient-to-r from-mor via-[#9d7cf7] to-glow-end hover:shadow-lg hover:shadow-mor/30 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full flex items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/10 shadow-md cursor-pointer"
        >
          <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span>Pulsuz SWOT</span>
        </button>
      </div>
    </div>
  )
}
