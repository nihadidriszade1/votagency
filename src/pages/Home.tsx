import { useState, useRef, useEffect } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageSeo } from '../hooks/usePageSeo'
import { useSiteData } from '../context/SiteDataContext'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import ServicesSection from '../components/sections/ServicesSection'
import ValuesSection from '../components/sections/ValuesSection'
import TeamSection from '../components/sections/TeamSection'
import SmmPortfelSection from '../components/sections/SmmPortfelSection'
import PsychologyComparisonSection from '../components/sections/PsychologyComparisonSection'
import GrowthEstimatorSection from '../components/sections/GrowthEstimatorSection'
import HangingSpider from '../components/ui/HangingSpider'
import { VotMark } from '../components/ui/VotLogo'

const HUB_NODES = [
  {
    k: 'SMM',
    t: 'smm & reels',
    x: '17.5%',
    y: '22.7%',
    cx: 70,
    cy: 50,
    to: '/smm-xidmeti',
    info: 'Instagram & TikTok strategiyası, 4K Reels çəkilişi və aylıq idarəçilik',
  },
  {
    k: 'SEO',
    t: 'google seo',
    x: '17.5%',
    y: '77.3%',
    cx: 70,
    cy: 170,
    to: '/seo-xidmeti',
    info: 'Açar söz strategiyası, texniki SEO və Google axtarışında ilk səhifə',
  },
  {
    k: 'AD',
    t: 'target reklam',
    x: '50%',
    y: '13.6%',
    cx: 200,
    cy: 30,
    to: '/reklam-xidmeti',
    info: 'Meta & Google Ads performans kampaniyaları, retargeting və ROI analizi',
  },
  {
    k: 'WEB',
    t: 'veb-sayt',
    x: '82.5%',
    y: '22.7%',
    cx: 330,
    cy: 50,
    to: '/veb-sayt-hazirlanmasi',
    info: 'Sürətli, mobil-first, SEO hazır korporativ veb-saytlar və onlayn mağazalar',
  },
  {
    k: 'CRM',
    t: 'crm sistemi',
    x: '82.5%',
    y: '77.3%',
    cx: 330,
    cy: 170,
    to: '/crm-sistemi',
    info: 'Satış hunisi, Instagram/WhatsApp müraciətləri və analitika bir paneldə',
  },
  {
    k: 'AI',
    t: 'ai agent',
    x: '50%',
    y: '88.6%',
    cx: 200,
    cy: 195,
    to: '/ai-avtomatlasdirma',
    info: '24/7 Azərbaycanca WhatsApp & Instagram AI çatbotları və iş axını avtomatlaşdırması',
  },
] as const

const PERFORMANCE_BARS = [
  {
    id: 'start',
    label: 'Başlanğıc',
    value: '150k',
    height: 90,
    detail: 'SWOT və SEO auditindən əvvəlki orta aylıq görünmə və trafik səviyyəsi.',
    barClass: 'bg-slate-800',
    valueClass: 'text-slate-400',
    labelClass: 'text-slate-400',
  },
  {
    id: 'effect',
    label: 'Marketinq Effekti',
    value: '450k',
    height: 150,
    detail: 'İlk 60 gündə Reels çəkilişi, target reklam və texniki SEO düzəlişlərinin təsiri.',
    barClass: 'bg-mor/65',
    valueClass: 'text-[#a380f9]',
    labelClass: 'text-slate-300',
  },
  {
    id: 'vot',
    label: 'VOT Strategiyası',
    value: '1.2M',
    height: 240,
    detail: 'SMM + SEO + Target Reklam + CRM avtomatlaşdırmasının tam sinerji pik nöqtəsi.',
    barClass: 'bg-gradient-to-t from-mor to-glow-end shadow-[0_0_25px_rgba(139,92,246,0.35)]',
    valueClass: 'text-glow-end',
    labelClass: 'text-mor',
  },
  {
    id: 'target',
    label: 'Sabit Bazar Payı',
    value: '680k',
    height: 175,
    detail: 'Reklam büdcəsi azaldıqda belə SEO və brend tanınması hesabına qorunan daimi axın.',
    barClass: 'bg-gradient-to-t from-slate-700 to-mor/50',
    valueClass: 'text-slate-200',
    labelClass: 'text-slate-300',
  },
] as const

const SERVICE_OPTIONS: Record<string, string> = {
  smm: 'SMM xidməti & Kontent İdarəçiliyi',
  seo: 'SEO Optimizasiya (Google-da önə çıxmaq)',
  web: 'Veb-sayt & Onlayn Mağaza Hazırlanması',
  video: 'Reels & Tanıtım Videosu Çəkilişi',
  ads: 'Target Reklam (Instagram, Meta, Google Ads)',
  crm: 'CRM Sistemi Qurulması',
  ai: 'AI Avtomatlaşdırma & WhatsApp/IG Bot',
  all: 'Kompleks Rəqəmsal Strategiya (Hamısı)',
}

export default function Home() {
  const { data, whatsappUrl, telUrl, addLead } = useSiteData()
  const { settings, seoServices, testimonials, faqs } = data

  usePageSeo({
    title: settings.homeSeoTitle,
    description: settings.homeSeoDescription,
    keywords: settings.homeSeoKeywords,
    path: '/',
  })

  const location = useLocation()

  // Interactive Hero Hub state
  const [activeHubIdx, setActiveHubIdx] = useState(0)

  // Interactive Performance chart state
  const [chartVisible, setChartVisible] = useState(false)
  const [activeBarId, setActiveBarId] = useState<string>('vot')
  const chartSectionRef = useRef<HTMLElement>(null)

  // Interactive FAQ state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)

  // Form state
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [leadSource, setLeadSource] = useState<'contact-form' | 'roi-estimator'>('contact-form')
  const [estimatedBudget, setEstimatedBudget] = useState<string | undefined>(undefined)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'seo',
    message: '',
  })

  // Scroll reveal references (SSR-safe)
  const [aboutRef, aboutReveal] = useScrollReveal<HTMLElement>()
  const [processRef, processReveal] = useScrollReveal<HTMLDivElement>()
  const [testimonialsRef, testimonialsReveal] = useScrollReveal<HTMLElement>()
  const [performanceRef, performanceReveal] = useScrollReveal<HTMLDivElement>()
  const [faqRef, faqReveal] = useScrollReveal<HTMLElement>()
  const [contactRef, contactReveal] = useScrollReveal<HTMLElement>()

  // Cross-route hash scrolling
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const timer = window.setTimeout(() => {
      const element = document.getElementById(id)
      if (element) {
        const yOffset = -80
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }, 60)
    return () => window.clearTimeout(timer)
  }, [location.hash])

  // Chart intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setChartVisible(true)
        }
      },
      { threshold: 0.15 },
    )

    const currentChartRef = chartSectionRef.current
    if (currentChartRef) {
      observer.observe(currentChartRef)
    }

    return () => {
      if (currentChartRef) {
        observer.unobserve(currentChartRef)
      }
    }
  }, [])

  const scrollToId = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -80
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault()
    scrollToId(id)
  }

  const handleApplyEstimatorPlan = ({
    serviceKey,
    summary,
    estimatedBudget: budget,
  }: {
    serviceKey: string
    summary: string
    estimatedBudget: string
  }) => {
    setFormSubmitted(false)
    setLeadSource('roi-estimator')
    setEstimatedBudget(budget)
    setFormData((prev) => ({
      ...prev,
      service: SERVICE_OPTIONS[serviceKey] ? serviceKey : 'all',
      message: summary,
    }))
    scrollToId('contact')
  }

  const buildInquiryText = () => {
    const serviceLabel = SERVICE_OPTIONS[formData.service] ?? formData.service
    return [
      'Salam VOT Agency! Saytdan pulsuz SWOT / SEO analizi müraciəti:',
      `• Ad Soyad: ${formData.name.trim()}`,
      `• Telefon: ${formData.phone.trim()}`,
      `• Xidmət: ${serviceLabel}`,
      estimatedBudget ? `• Təxmini büdcə: ${estimatedBudget}` : null,
      formData.message.trim() ? `• Qeyd: ${formData.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault()
    const serviceLabel = SERVICE_OPTIONS[formData.service] ?? formData.service
    addLead({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      service: serviceLabel,
      message: formData.message.trim(),
      source: leadSource,
      estimatedBudget,
    })
    setFormSubmitted(true)
    setCopiedSummary(false)
  }

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryText())
      setCopiedSummary(true)
      window.setTimeout(() => setCopiedSummary(false), 2500)
    } catch {
      // Clipboard unavailable
    }
  }

  const activeHubNode = HUB_NODES[activeHubIdx]
  const activeBar = PERFORMANCE_BARS.find((b) => b.id === activeBarId) ?? PERFORMANCE_BARS[2]

  const clientPartners = [
    'Monc Group',
    'Samor.az',
    'Saner Plaza',
    'Lumera Boutique',
    'Nexus Mind',
    'Karagöz Cafe',
    'Formachi Business',
    'Baloğlan Şadlıq Sarayı',
    'Talant Tədris Mərkəzi',
    'KOLYA',
  ]

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.sual,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.cavab,
      },
    })),
  }

  return (
    <div className="relative overflow-hidden w-full">
      {/* 1. Hero — Instant LCP visibility + Behavioral Social Proof + Interactive VOT Hub */}
      <section
        id="hero"
        className="min-h-screen flex flex-col justify-between relative px-6 pt-32 pb-12 lg:pt-36 lg:pb-16"
      >
        <HangingSpider className="right-[8%] sm:right-[12%] lg:left-[42%] lg:right-auto [--sap:120px] lg:[--sap:230px]" />
        <div className="max-w-7xl w-full mx-auto flex flex-col flex-grow z-10 gap-12 lg:gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full flex-grow">
            {/* Sol: başlıq və düymələr */}
            <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
              <p className="mono-pill">{settings.heroEyebrow}</p>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.8rem] font-semibold tracking-[-0.04em] leading-[0.99] text-white">
                Rəqəmsal <span className="vurgu font-normal">dərinliyə</span> səyahət.
                <span className="block mt-4 text-base sm:text-lg lg:text-[1.15rem] font-normal tracking-normal text-slate-300 leading-relaxed max-w-xl">
                  {settings.heroLead}
                </span>
              </h1>

              <div className="flex flex-col sm:flex-row gap-3 mt-1 w-full sm:w-auto">
                <Button as="a" href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} variant="primary" size="lg">
                  Pulsuz SWOT & SEO analizi
                </Button>
                <Button as="a" href="#estimator" onClick={(e) => handleScrollTo(e, 'estimator')} variant="outline" size="lg">
                  30 san. Plan & Qiymət Hesabla
                </Button>
              </div>

              {/* Social proof + Risk-reversal micro-strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2" aria-hidden="true">
                    {['MG', 'SP', 'LB', 'TM'].map((init) => (
                      <span
                        key={init}
                        className="w-7 h-7 rounded-full border border-[#030712] bg-gradient-to-br from-mor/70 to-mavi/60 text-[10px] font-mono font-bold text-white flex items-center justify-center"
                      >
                        {init}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-slate-300">
                    <strong className="text-white">50+ brend</strong> · ★ 4.9/5
                  </span>
                </div>
                <span className="text-slate-600 hidden sm:inline">|</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> 24 saatda pulsuz audit
                </span>
              </div>
            </div>

            {/* Sağ: İnteraktiv VOT Hub — bir mərkəz, bütün kanallar */}
            <div className="lg:col-span-6 w-full">
              <div className="glass-card rounded-3xl p-6 sm:p-7 hover:translate-y-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-white text-lg font-semibold">Bir mərkəz, bütün kanallar</h2>
                    <p className="text-boz text-sm mt-1 max-w-sm leading-relaxed">
                      İstənilən kanala toxunun — Instagram, Google SEO, reklam, veb-sayt, CRM və AI bir strategiyada birləşir.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-mor whitespace-nowrap bg-mor/10 border border-mor/25 px-2.5 py-1 rounded-full">
                    vot · hub
                  </span>
                </div>

                <div className="relative mt-6 h-56 sm:h-64">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
                    {HUB_NODES.map((n, i) => {
                      const isSelected = i === activeHubIdx
                      return (
                        <g key={n.k}>
                          <line
                            x1="200"
                            y1="110"
                            x2={n.cx}
                            y2={n.cy}
                            stroke={isSelected ? 'rgba(139,92,246,0.75)' : 'rgba(255,255,255,0.10)'}
                            strokeWidth={isSelected ? '1.8' : '1'}
                          />
                          <circle r={isSelected ? '3' : '2.2'} fill={isSelected ? '#38bdf8' : '#8b5cf6'}>
                            <animateMotion
                              dur={`${2.2 + i * 0.3}s`}
                              repeatCount="indefinite"
                              path={`M200 110 L${n.cx} ${n.cy}`}
                            />
                          </circle>
                        </g>
                      )
                    })}
                  </svg>

                  {HUB_NODES.map((n, i) => {
                    const isSelected = i === activeHubIdx
                    return (
                      <button
                        key={n.k}
                        type="button"
                        onMouseEnter={() => setActiveHubIdx(i)}
                        onFocus={() => setActiveHubIdx(i)}
                        onClick={() => setActiveHubIdx(i)}
                        aria-pressed={isSelected}
                        aria-label={`${n.k} — ${n.t}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none"
                        style={{ left: n.x, top: n.y }}
                      >
                        <span
                          className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono text-[10px] font-semibold transition-all duration-300 ${
                            isSelected
                              ? 'border-mor bg-mor/25 text-white scale-110 shadow-[0_0_24px_rgba(139,92,246,0.75)]'
                              : 'border-white/15 bg-black/90 text-neutral-300 group-hover:border-mor/60 group-hover:text-white'
                          }`}
                        >
                          {n.k}
                        </span>
                        <span
                          className={`font-mono text-[10px] transition-colors ${
                            isSelected ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
                          }`}
                        >
                          {n.t}
                        </span>
                      </button>
                    )
                  })}

                  <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-2xl bg-gradient-to-br from-[#191534] via-[#10132a] to-[#080b18] border border-mor/45 flex items-center justify-center shadow-[0_0_55px_-6px_rgba(139,92,246,0.8)]">
                    <VotMark className="w-11 h-11" />
                  </div>
                </div>

                {/* Interactive detail footer */}
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <span className="font-mono text-mor font-semibold mr-2">{activeHubNode.k}:</span>
                    {activeHubNode.info}
                  </p>
                  <Link
                    to={activeHubNode.to}
                    className="shrink-0 inline-flex items-center gap-1.5 font-mono text-xs text-white bg-white/[0.06] hover:bg-mor/25 border border-white/10 hover:border-mor/50 rounded-full px-3.5 py-1.5 transition-all"
                  >
                    səhifəyə bax →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Göstəricilər */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {settings.metrics.map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-5 hover:translate-y-0">
                <div className="flex items-baseline justify-between">
                  <span className="text-white text-3xl font-semibold tracking-tight">{s.value}</span>
                  <span className="font-mono text-[11px] text-boz">{s.label.toLowerCase()}</span>
                </div>
                <div className="mt-4 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-mor to-glow-end shadow-[0_0_12px_rgba(139,92,246,0.7)]"
                    style={{ width: s.width }}
                  />
                </div>
                <p className="text-boz text-xs mt-3">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Əsas xidmətlər — 8 SEO xidmət səhifəsinə balanslı 4x2 daxili keçidlər */}
      <section id="esas-xidmetler" aria-labelledby="esas-xidmetler-basliq" className="relative px-6 pt-12 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="mono-pill mb-4">əsas istiqamətlər · bakı</span>
              <h2 id="esas-xidmetler-basliq" className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Nə ilə <span className="vurgu font-normal">məşğuluq</span>
              </h2>
            </div>
            <p className="text-boz max-w-md text-sm sm:text-base leading-relaxed">
              Hər xidmətin öz detallı səhifəsi var — nələrin daxil olduğuna, real işlərimizə, prosesə və tez-tez verilən suallara baxın.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none">
            {seoServices.map((x, idx) => (
              <li key={x.slug}>
                <Link
                  to={`/${x.slug}`}
                  className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 border border-white/[0.07] hover:border-mor/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-mor bg-mor/10 border border-mor/20 px-2.5 py-0.5 rounded-full">
                        {x.acarSozler[0]}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white group-hover:text-mor transition-colors leading-snug">
                      {x.ad}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-boz font-light leading-relaxed">
                      {x.qisaTesvir}
                    </p>
                  </div>
                  <span className="mt-5 pt-3 border-t border-white/5 inline-flex items-center justify-between font-mono text-[11px] text-boz group-hover:text-white transition-colors">
                    <span>ətraflı bax</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Behavioral Psychology: Loss Aversion Comparison */}
      <PsychologyComparisonSection />

      <ServicesSection />

      <SmmPortfelSection />

      {/* 2. About Section */}
      <section
        id="about"
        ref={aboutRef}
        className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-border-rengi/30"
      >
        <div
          className={`transition-all duration-1000 ${
            aboutReveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <SectionHeading
            badge="Bizim Strateji Gücümüz"
            title="Biznesi Necə"
            highlightedText="Böyüdürük?"
            description="VOT Agency olaraq biznesinizi rəqəmsal memarlıq prinsipləri ilə gələcəyə daşıyırıq. Hər layihəyə SWOT analiz və mərhələli yol xəritəsi (Roadmap) ilə yanaşırıq."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 text-boz text-base md:text-lg leading-relaxed flex flex-col gap-6 font-light">
              <p>
                VOT Agency yalnız sosial media idarəçiliyi deyil, həm də biznesinizin ümumi rəqəmsal ekosistemini quran komandadır. Tərkibimizdə peşəkar marketoloqlar, SEO və performans mütəxəssisləri, dizaynerlər, videoqraflar və proqram mühəndisləri birləşir.
              </p>
              <p>
                Hər bir müştərimiz üçün rəqib araşdırması həyata keçirir, zəif və güclü tərəfləri müəyyən edərək{' '}
                <strong className="text-white font-semibold">fərdi SWOT analiz</strong> hazırlayırıq. Bunun əsasında satışlarınızı, Google görünürlüğünüzü və brend tanınmasını artıracaq mərhələli{' '}
                <strong className="text-white font-semibold">Roadmap (Fəaliyyət Planı)</strong> qurulur.
              </p>

              <div className="border border-border-rengi/80 rounded-2xl bg-qara/30 p-6 mt-2">
                <h3 className="text-white font-bold text-base mb-4">Kompleks Xidmət Portfeli:</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-slate-300 list-none">
                  {[
                    { label: 'SMM & Kontent İdarəçiliyi', to: '/smm-xidmeti' },
                    { label: 'SEO Optimizasiya (Google)', to: '/seo-xidmeti' },
                    { label: 'Veb-sayt & E-ticarət', to: '/veb-sayt-hazirlanmasi' },
                    { label: 'Target Reklam & Google Ads', to: '/reklam-xidmeti' },
                    { label: 'CRM & Satış Hunisi', to: '/crm-sistemi' },
                    { label: 'AI Çatbot & Avtomatlaşdırma', to: '/ai-avtomatlasdirma' },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="flex items-center gap-2 hover:text-mor transition-colors">
                        <span className="w-1.5 h-1.5 bg-mor rounded-full inline-block shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div ref={processRef} className="lg:col-span-6 relative pl-4 sm:pl-8">
              <h3 className="text-white text-xl font-bold font-heading mb-8">Bizim İş Prosesimiz:</h3>
              <div className="absolute left-4 sm:left-8 top-16 bottom-4 w-0.5 bg-border-rengi" />

              <div className="flex flex-col gap-8">
                {[
                  {
                    step: '1',
                    title: 'SWOT & SEO Analiz',
                    desc: 'Bazarınızı, açar sözlərinizi, hədəf kütlənizi və rəqiblərinizi dərindən araşdırırıq.',
                    delay: 'delay-100',
                  },
                  {
                    step: '2',
                    title: 'Rəqəmsal Strategiya (Roadmap)',
                    desc: 'Böyümə mərhələlərini və aylıq KPI-ları təyin edən detallı strateji fəaliyyət planı qururuq.',
                    delay: 'delay-200',
                  },
                  {
                    step: '3',
                    title: 'SMM, Reklam, Veb-sayt & SEO',
                    desc: 'Hədəflənmiş Meta/Google Ads kampaniyaları, 4K Reels çəkilişləri və Google-da önə çıxan SEO sistemi qururuq.',
                    delay: 'delay-300',
                  },
                  {
                    step: '4',
                    title: 'CRM və AI Sistem İnteqrasiyası',
                    desc: 'Gələn müraciətləri itirməmək üçün satış hunisini CRM və 24/7 AI botları ilə avtomatlaşdırırıq.',
                    delay: 'delay-400',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className={`flex gap-6 relative transition-all duration-700 ${item.delay} ${
                      processReveal ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-mor border-4 border-tund-qara z-10 flex items-center justify-center text-white text-xs font-semibold shadow-[0_0_15px_rgba(139,92,246,0.5)] shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-base">{item.title}</h4>
                      <p className="text-boz text-sm font-light mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Client Logos Marquee */}
          <div className="mt-24 border-t border-b border-border-rengi/30 py-8 overflow-hidden relative" aria-label="Tərəfdaş brendlər">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-tund-qara to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-tund-qara to-transparent z-10 pointer-events-none" />

            <div className="flex animate-marquee whitespace-nowrap gap-12">
              {clientPartners.map((client, idx) => (
                <span key={`c1-${idx}`} className="text-xl sm:text-2xl font-semibold text-slate-500 hover:text-white transition-colors duration-200 select-none">
                  {client}
                </span>
              ))}
              {clientPartners.map((client, idx) => (
                <span key={`c2-${idx}`} aria-hidden="true" className="text-xl sm:text-2xl font-semibold text-slate-500 hover:text-white transition-colors duration-200 select-none">
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ValuesSection />

      <TeamSection />

      {/* 4. Testimonials Section */}
      <section
        id="testimonials"
        ref={testimonialsRef}
        className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto"
      >
        <div
          className={`transition-all duration-1000 ${
            testimonialsReveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <SectionHeading
            badge="Müştəri Rəyləri"
            title="Müştərilərimiz Bizim"
            highlightedText="Haqqımızda Nə Deyir?"
            description="Biznesini rəqəmsal marketinq, veb-sayt və CRM strategiyalarımızla böyütmüş tərəfdaşlarımızın real rəyləri."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <article
                key={t.id}
                className="glass-card p-8 rounded-3xl border border-white/5 hover:border-mor/40 hover:shadow-xl hover:shadow-mor/5 hover:-translate-y-1.5 flex flex-col justify-between transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <svg className="w-9 h-9 text-mor/25 group-hover:text-mor/50 transition-colors" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6 17h3l2-4V7H5v7h3zm8 0h3l2-4V7h-6v7h3z" />
                    </svg>
                    <div className="flex gap-0.5 text-amber-400" aria-label="5 ulduzdan 5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed italic mb-8">
                    "{t.text}"
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t border-border-rengi/50 pt-6">
                  <img
                    src={t.avatar}
                    alt={`${t.name} — ${t.company}`}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 rounded-full object-cover border-2 border-mor/40 shrink-0"
                  />
                  <div>
                    <h3 className="text-white font-bold text-sm sm:text-base">{t.name}</h3>
                    <span className="text-boz text-xs font-medium">
                      {t.role}, <span className="text-mor">{t.company}</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Performance Section */}
      <section
        id="performance"
        ref={chartSectionRef}
        className="py-24 md:py-32 bg-qara/10 border-t border-b border-border-rengi/30 px-6"
      >
        <div
          ref={performanceRef}
          className={`max-w-7xl mx-auto transition-all duration-1000 ${
            performanceReveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <SectionHeading
            badge="Rəqəmsal Performans"
            title="Dəqiq Strategiya ilə"
            highlightedText="Daha Yüksək Nəticə"
            description="VOT Agency-nin SWOT analizi, SEO və performans marketinq strategiyasından sonra müştərilərimizin əldə etdiyi ölçülə bilən böyümə."
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
            <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 hover:translate-y-0">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-slate-400">aylıq görünmə və trafik dinamikası</span>
                <span className="font-mono text-[11px] text-mor bg-mor/10 px-2.5 py-1 rounded-full">
                  sütuna toxunun
                </span>
              </div>

              <div className="flex items-end justify-between h-[300px] border-b-2 border-border-rengi/40 pb-4 px-2 sm:px-6 gap-3">
                {PERFORMANCE_BARS.map((bar, idx) => {
                  const isActive = bar.id === activeBar.id
                  return (
                    <button
                      key={bar.id}
                      type="button"
                      onMouseEnter={() => setActiveBarId(bar.id)}
                      onFocus={() => setActiveBarId(bar.id)}
                      onClick={() => setActiveBarId(bar.id)}
                      aria-pressed={isActive}
                      className="flex flex-col items-center flex-1 cursor-pointer group focus:outline-none"
                    >
                      <span
                        className={`text-xs sm:text-sm font-semibold mb-2 transition-transform ${
                          isActive ? 'scale-110 text-white' : bar.valueClass
                        }`}
                      >
                        {bar.value}
                      </span>
                      <div
                        style={{
                          height: chartVisible ? `${bar.height}px` : '0px',
                          transitionDelay: `${idx * 120}ms`,
                        }}
                        className={`w-full rounded-t-xl transition-all duration-700 ease-out ${bar.barClass} ${
                          isActive ? 'ring-2 ring-white/40 brightness-115' : 'opacity-80 group-hover:opacity-100'
                        }`}
                      />
                      <span
                        className={`font-bold text-[10px] sm:text-xs mt-3 text-center leading-tight ${
                          isActive ? 'text-white' : bar.labelClass
                        }`}
                      >
                        {bar.label}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-mor bg-mor/15 px-2.5 py-1 rounded-lg shrink-0">
                  {activeBar.value}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white">{activeBar.label}:</strong> {activeBar.detail}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5 text-left">
              <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-mor/40 hover:shadow-lg hover:shadow-mor/5 hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-white text-base font-bold mb-1">Ortalama CTR Artımı</h3>
                <div className="text-2xl font-semibold text-slate-100 flex flex-wrap items-center gap-2">
                  <span>+4.2%</span>
                  <span className="text-emerald-400 text-xs font-semibold">▲ Sənaye Ortalamasından Yuxarı</span>
                </div>
                <p className="text-slate-400 text-xs font-light mt-1">Hədəflənmiş reklam və SEO başlıqlarında kliklənmə nisbəti.</p>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-mor/40 hover:shadow-lg hover:shadow-mor/5 hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-white text-base font-bold mb-1">Konversiya (Satış) Yüksəlişi</h3>
                <div className="text-2xl font-semibold text-slate-100 flex flex-wrap items-center gap-2">
                  <span>+125%</span>
                  <span className="text-emerald-400 text-xs font-semibold">▲ Tam Hədəfli Cəlb</span>
                </div>
                <p className="text-slate-400 text-xs font-light mt-1">SWOT Analiz, sürətli sayt və CRM inteqrasiyasından sonrakı satış artımı.</p>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-mor/40 hover:shadow-lg hover:shadow-mor/5 hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-white text-base font-bold mb-1">Lead Cəlbetmə Xərci (CPL)</h3>
                <div className="text-2xl font-semibold text-slate-100 flex flex-wrap items-center gap-2">
                  <span>-30%</span>
                  <span className="text-emerald-400 text-xs font-semibold">▼ Optimizasiya Effekti</span>
                </div>
                <p className="text-slate-400 text-xs font-light mt-1">Düzgün auditoriya seçimi və orqanik SEO trafiki hesabına büdcə qənaəti.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 30-Second Growth & Budget Estimator (IKEA Effect + Pre-fills Contact Form) */}
      <GrowthEstimatorSection onApplyPlan={handleApplyEstimatorPlan} />

      {/* 6. Homepage FAQ Section */}
      <section
        id="faq"
        ref={faqRef}
        aria-labelledby="home-faq-heading"
        className="py-24 md:py-32 px-6 max-w-5xl mx-auto"
      >
        <div
          className={`transition-all duration-1000 ${
            faqReveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <SectionHeading
            badge="Tez-tez verilən suallar"
            title="Ən Çox Soruşulan"
            highlightedText="Suallar"
            description="SMM xidməti, SEO optimizasiya, veb-sayt hazırlanması, CRM və AI avtomatlaşdırma haqqında biznes sahiblərinin ən çox verdiyi suallar."
            align="center"
          />

          <div className="flex flex-col gap-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={`${item.sual}-${idx}`}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-mor/40 bg-qara/80 shadow-[0_8px_30px_-15px_rgba(139,92,246,0.35)]'
                      : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3.5">
                      <span className="font-mono text-[11px] text-mor bg-mor/10 border border-mor/20 px-2.5 py-0.5 rounded-full w-fit shrink-0">
                        {item.kateqoriya}
                      </span>
                      <h3 className="text-white text-sm sm:text-base font-semibold leading-snug">
                        {item.sual}
                      </h3>
                    </div>
                    <span
                      className={`font-mono text-lg text-mor shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-[15px] text-slate-300 font-light leading-relaxed border-t border-white/5">
                      <p className="pt-4">{item.cavab}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </section>

      {/* 7. Contact Section (Connected live to Admin Panel Leads CRM) */}
      <section
        id="contact"
        ref={contactRef}
        className="py-24 md:py-32 px-6 border-t border-border-rengi/30"
      >
        <div
          className={`max-w-7xl mx-auto transition-all duration-1000 ${
            contactReveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Info Column */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-qara border border-border-rengi/60 rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-mor/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <span className="text-xs uppercase tracking-widest text-mor font-semibold bg-mor/10 px-3.5 py-1.5 rounded-full inline-block mb-6">
                  Bizimlə Əlaqə
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-white leading-tight mb-4">
                  Yeni Uğur Hekayənizi <br />
                  <span className="vurgu font-normal">birlikdə yazaq</span>
                </h2>
                <p className="text-boz text-sm sm:text-base font-light leading-relaxed mb-10">
                  Biznesinizin ehtiyaclarını müəyyən etmək üçün pulsuz SWOT və SEO analiz formunu doldurun və ya birbaşa WhatsApp-da yazın.
                </p>

                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-mor/10 flex items-center justify-center text-mor shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-boz text-xs block">Zəng edin:</span>
                      <a href={telUrl} className="text-white hover:text-mor font-bold text-sm sm:text-base select-all">
                        {settings.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-mor/10 flex items-center justify-center text-mor shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-boz text-xs block">E-poçt yazın:</span>
                      <a href={`mailto:${settings.email}`} className="text-white hover:text-mor font-bold text-sm sm:text-base select-all">
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-mor/10 flex items-center justify-center text-mor shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-boz text-xs block">Ünvan:</span>
                      <span className="text-white font-bold text-sm sm:text-base">{settings.address}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <Button
                  as="a"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full justify-center bg-none bg-[#25D366] hover:bg-[#1ebd54] shadow-[#25D366]/10"
                >
                  <svg className="w-5 h-5 fill-current mr-2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.739-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.63-1.019-5.101-2.872-6.958C16.612 1.884 14.15 1.879 12 1.879c-5.438 0-9.863 4.414-9.866 9.851-.001 1.77.472 3.5 1.371 5.031l-.995 3.63 3.737-.98c1.514.825 3.01 1.253 4.5 1.253zm11.366-7.734c-.3-.15-1.775-.875-2.05-1.05-.275-.1-.475-.15-.675.15t-.775.975c-.2.225-.4.25-.7.1-.3-.15-1.268-.467-2.417-1.492-.892-.796-1.493-1.78-1.668-2.08-.175-.3-.02-.463.13-.612.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525s-.675-1.625-.925-2.225c-.244-.589-.491-.58-.675-.589H8.5c-.2 0-.525.075-.8.375s-1.05 1.025-1.05 2.5 1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.112 4.525.715.31 1.272.495 1.71.635.717.228 1.37.196 1.885.119.574-.085 1.775-.725 2.025-1.425.25-.7.25-1.3.175-1.425-.075-.1-.275-.2-.575-.35z" />
                  </svg>
                  WhatsApp-da Yazın
                </Button>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 bg-qara border border-border-rengi/60 rounded-[2.5rem] p-8 sm:p-12 relative">
              {formSubmitted ? (
                <div className="w-full h-full flex flex-col items-center justify-center text-center py-8 animate-scale-up">
                  <div className="w-18 h-18 bg-emerald-500/15 text-emerald-400 border-2 border-emerald-500/40 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-2">Müraciətiniz Qeydə Alındı!</h3>
                  <p className="text-boz text-sm max-w-md leading-relaxed">
                    Müraciətiniz sistemə yazıldı. Ən sürətli geri dönüş üçün hazır mətni bir kliklə WhatsApp və ya e-poçtla da göndərə bilərsiniz.
                  </p>

                  <pre className="mt-6 w-full max-w-md text-left whitespace-pre-wrap rounded-2xl bg-[#030712] border border-white/10 p-4 text-xs text-slate-300 font-mono leading-relaxed">
                    {buildInquiryText()}
                  </pre>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-md">
                    <Button
                      as="a"
                      href={whatsappUrl(buildInquiryText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="flex-1 justify-center bg-none bg-[#25D366] hover:bg-[#1ebd54]"
                    >
                      WhatsApp ilə göndər
                    </Button>
                    <Button
                      as="a"
                      href={`mailto:${settings.email}?subject=${encodeURIComponent('VOT Agency — Pulsuz SWOT & SEO Analiz Müraciəti')}&body=${encodeURIComponent(buildInquiryText())}`}
                      variant="outline"
                      className="flex-1 justify-center"
                    >
                      E-poçt ilə göndər
                    </Button>
                  </div>

                  <div className="mt-4 flex items-center gap-4 text-xs">
                    <button type="button" onClick={handleCopySummary} className="text-mor hover:text-white font-semibold cursor-pointer">
                      {copiedSummary ? '✓ Kopyalandı' : 'Mətni kopyala'}
                    </button>
                    <span className="text-slate-600">·</span>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false)
                        setEstimatedBudget(undefined)
                        setLeadSource('contact-form')
                        setFormData({ name: '', phone: '', service: 'seo', message: '' })
                      }}
                      className="text-boz hover:text-white cursor-pointer"
                    >
                      Yeni müraciət yaz
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-white text-xl font-bold font-heading">Pulsuz SWOT & SEO Analiz Müraciəti</h3>
                    <span className="font-mono text-[11px] text-emerald-400">● ödənişsiz · 24 saatda cavab</span>
                  </div>

                  {estimatedBudget && (
                    <div className="rounded-xl bg-mor/10 border border-mor/30 px-4 py-2.5 flex items-center justify-between gap-2 text-xs text-slate-200">
                      <span>Planlayıcıdan seçilmiş büdcə aralığı: <strong className="text-white">{estimatedBudget}</strong></span>
                      <button
                        type="button"
                        onClick={() => setEstimatedBudget(undefined)}
                        className="text-boz hover:text-white cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="form-name" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                        Adınız & Soyadınız *
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Məs. Elnur Əliyev"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#030712] border border-border-rengi hover:border-slate-700 focus:border-mor p-4 rounded-xl text-white text-sm font-medium outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="form-phone" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                        Əlaqə Nömrəsi *
                      </label>
                      <input
                        id="form-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder={`Məs. ${settings.phoneDisplay}`}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#030712] border border-border-rengi hover:border-slate-700 focus:border-mor p-4 rounded-xl text-white text-sm font-medium outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="form-service" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                      İstədiyiniz Xidmət *
                    </label>
                    <select
                      id="form-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-[#030712] border border-border-rengi hover:border-slate-700 focus:border-mor p-4 rounded-xl text-white text-sm font-medium outline-none transition-all cursor-pointer"
                    >
                      {Object.entries(SERVICE_OPTIONS).map(([val, label]) => (
                        <option key={val} value={val}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="form-message" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                      Biznesiniz / Saytınız Haqqında Qısa Məlumat
                    </label>
                    <textarea
                      id="form-message"
                      rows={4}
                      placeholder="Məs. Sayt ünvanınız, Instagram səhifəniz və ya əsas hədəfləriniz..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#030712] border border-border-rengi hover:border-slate-700 focus:border-mor p-4 rounded-xl text-white text-sm font-medium outline-none transition-all resize-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full py-4 text-center cursor-pointer justify-center">
                    Pulsuz Analiz Müraciətini Göndər →
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
