import { Link, useLocation, useNavigate } from 'react-router'
import VotLogo from './ui/VotLogo'
import { useSiteData } from '../context/SiteDataContext'
import { seoXidmetler } from '../data/seoXidmetler'

export default function Footer() {
  const location = useLocation()
  const navigate = useNavigate()
  const { data, telUrl, whatsappUrl } = useSiteData()
  const { settings } = data
  const seoServices = data.seoServices.length ? data.seoServices : seoXidmetler

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate(`/#${id}`)
      return
    }
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -80
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-qara/60 text-boz border-t border-border-rengi/50 transition-all duration-300 py-16 px-6 sm:px-12 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
        {/* Column 1: Logo and tag */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <Link to="/" onClick={(e) => handleScrollTo(e, 'hero')} className="inline-flex items-center text-xl w-fit group">
            <VotLogo size="sm" />
          </Link>
          <p className="text-sm font-light leading-relaxed max-w-sm">
            Bakıda SMM xidməti, SEO optimizasiya, veb-sayt hazırlanması, Reels çəkilişi, target reklam, CRM və AI avtomatlaşdırma sahəsində kompleks rəqəmsal agentlik.
          </p>
          <span className="text-xs uppercase tracking-widest text-mor font-bold">
            Visual. Optimization. Targeting.
          </span>
        </div>

        {/* Column 2: Quick Links */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <p className="text-white font-bold text-sm uppercase tracking-wider">Keçidlər</p>
          <ul className="flex flex-col gap-2.5 text-sm font-medium list-none">
            <li>
              <a href="/#hero" onClick={(e) => handleScrollTo(e, 'hero')} className="hover:text-white transition-colors">Ana Səhifə</a>
            </li>
            <li>
              <a href="/#services" onClick={(e) => handleScrollTo(e, 'services')} className="hover:text-white transition-colors">Demolar</a>
            </li>
            <li>
              <a href="/#smm-portfel" onClick={(e) => handleScrollTo(e, 'smm-portfel')} className="hover:text-white transition-colors">Portfel</a>
            </li>
            <li>
              <a href="/#estimator" onClick={(e) => handleScrollTo(e, 'estimator')} className="hover:text-white transition-colors">Qiymət Hesabla</a>
            </li>
            <li>
              <a href="/#about" onClick={(e) => handleScrollTo(e, 'about')} className="hover:text-white transition-colors">Haqqımızda</a>
            </li>
            <li>
              <a href="/#faq" onClick={(e) => handleScrollTo(e, 'faq')} className="hover:text-white transition-colors">Suallar (FAQ)</a>
            </li>
            <li>
              <a href="/#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="hover:text-white transition-colors">Əlaqə</a>
            </li>
          </ul>
        </div>

        {/* Column 3: SEO Service Pages */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <p className="text-white font-bold text-sm uppercase tracking-wider">Xidmətlər</p>
          <ul className="grid grid-cols-1 gap-2.5 text-sm font-light list-none">
            {seoServices.map((x) => (
              <li key={x.slug}>
                <Link to={`/${x.slug}`} className="hover:text-white transition-colors">
                  {x.ad}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Address coordinates */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <p className="text-white font-bold text-sm uppercase tracking-wider">Əlaqə Məlumatı</p>
          <ul className="flex flex-col gap-3 text-sm font-light list-none">
            <li className="flex items-center gap-2">
              <span className="text-slate-400 font-semibold">Zəng:</span>
              <a href={telUrl} className="hover:text-mor font-semibold text-white transition-colors">
                {settings.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-slate-400 font-semibold">E-poçt:</span>
              <a href={`mailto:${settings.email}`} className="hover:text-mor font-semibold text-white transition-colors">
                {settings.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-slate-400 font-semibold">Ünvan:</span>
              <address className="not-italic text-slate-300">{settings.address}</address>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-slate-400 font-semibold">İş saatı:</span>
              <span className="text-slate-300">{settings.workingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright details, Social anchors & discreet Admin link */}
      <div className="max-w-7xl mx-auto border-t border-border-rengi/30 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold">
        <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} <span className="text-white font-bold">{settings.brandName}</span>. Bütün hüquqlar qorunur · Bakı, Azərbaycan.
          </p>
          <Link
            to="/admin"
            className="text-slate-500 hover:text-mor font-mono text-[11px] transition-colors"
            title="Admin Panel"
          >
            · admin
          </Link>
        </div>

        <div className="flex gap-3 items-center">
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VOT Agency Instagram səhifəsi"
            className="w-9 h-9 rounded-full border border-border-rengi hover:border-mor hover:text-mor flex items-center justify-center transition-all bg-qara"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VOT Agency WhatsApp əlaqəsi"
            className="w-9 h-9 rounded-full border border-border-rengi hover:border-[#25D366] hover:text-[#25D366] flex items-center justify-center transition-all bg-qara"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.739-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.63-1.019-5.101-2.872-6.958C16.612 1.884 14.15 1.879 12 1.879c-5.438 0-9.863 4.414-9.866 9.851-.001 1.77.472 3.5 1.371 5.031l-.995 3.63 3.737-.98c1.514.825 3.01 1.253 4.5 1.253zm11.366-7.734c-.3-.15-1.775-.875-2.05-1.05-.275-.1-.475-.15-.675.15t-.775.975c-.2.225-.4.25-.7.1-.3-.15-1.268-.467-2.417-1.492-.892-.796-1.493-1.78-1.668-2.08-.175-.3-.02-.463.13-.612.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525s-.675-1.625-.925-2.225c-.244-.589-.491-.58-.675-.589H8.5c-.2 0-.525.075-.8.375s-1.05 1.025-1.05 2.5 1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.112 4.525.715.31 1.272.495 1.71.635.717.228 1.37.196 1.885.119.574-.085 1.775-.725 2.025-1.425.25-.7.25-1.3.175-1.425-.075-.1-.275-.2-.575-.35z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
