import { useState } from 'react'
import { Link } from 'react-router'
import { services } from '../../data/services'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

type CategoryKey = 'all' | 'web' | 'growth' | 'ai' | 'ops'

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'Hamısı' },
  { key: 'web', label: 'Veb & E-ticarət' },
  { key: 'growth', label: 'CRM & Marketinq' },
  { key: 'ai', label: 'AI & Analitika' },
  { key: 'ops', label: 'ERP & İdarəetmə' },
]

const SLUG_CATEGORY: Record<string, CategoryKey> = {
  'website-builder': 'web',
  ecommerce: 'web',
  crm: 'growth',
  'marketing-automation': 'growth',
  'ai-automation': 'ai',
  'analytics-bi': 'ai',
  accounting: 'ops',
  'appointments-project': 'ops',
  erp: 'ops',
  'inventory-resource': 'ops',
}

const getServiceIcon = (slug: string) => {
  switch (slug) {
    case 'website-builder':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    case 'crm':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    case 'accounting':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 11h.01M12 7h.01M9 10h.01M15 7h.01M15 10h.01M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    case 'marketing-automation':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      )
    case 'appointments-project':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    case 'erp':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    case 'inventory-resource':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    case 'ecommerce':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    case 'ai-automation':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    case 'analytics-bi':
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    default:
      return (
        <svg className="w-7 h-7 text-mor" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
  }
}

export default function ServicesSection() {
  const [sectionRef, isRevealed] = useScrollReveal<HTMLElement>()
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all')

  const filteredServices =
    activeCategory === 'all'
      ? services
      : services.filter((s) => SLUG_CATEGORY[s.slug] === activeCategory)

  return (
    <section
      id="services"
      ref={sectionRef}
      className={`py-24 md:py-32 px-6 border-t border-border-rengi/30 relative transition-all duration-1000 ${
        isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            badge="Canlı İnteraktiv Demolar"
            title="Rəqəmsal Biznes"
            highlightedText="Həllərimiz"
            description="Şirkətinizin rəqəmsal ekosistemini gücləndirəcək, biznes proseslərinizi avtomatlaşdıracaq 10 kompleks proqram təminatı — hər birini canlı sınayın."
            className="mb-0"
          />

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Xidmət kateqoriyaları">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.key
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-mor text-white border-mor shadow-[0_0_20px_-4px_rgba(139,92,246,0.7)]'
                      : 'bg-white/[0.03] text-boz border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group glass-card p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-qara via-[#060b18] to-tund-qara hover:border-mor/40 hover:shadow-[0_8px_30px_rgba(139,92,246,0.12)] hover:-translate-y-1.5 flex flex-col justify-between min-h-[320px] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-2xl bg-mor/10 border border-mor/15 group-hover:bg-mor/15 group-hover:border-mor/30 transition-all">
                    {getServiceIcon(service.slug)}
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-white/[0.03] border border-mor/25 text-mor">
                    {String(service.id).padStart(2, '0')}/10
                  </span>
                </div>

                <h3 className="text-white text-xl font-semibold font-heading mb-3 group-hover:text-mor transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-400 text-sm font-light leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>

              <div className="border-t border-white/5 pt-5 mt-auto">
                <Link to={`/demo/${service.slug}`} className="block w-full">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-center gap-2 group-hover:border-mor/50 group-hover:bg-mor/10 transition-all"
                  >
                    Canlı Demo-ya Bax
                    <svg className="w-4 h-4 fill-current group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
