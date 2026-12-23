import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { SeoXidmet } from '../data/seoXidmetler'
import { testimonials as defaultTestimonials, type Testimonial } from '../data/testimonials'
import { homeFaqItems as defaultFaqItems, type FaqItem } from '../data/faq'
import { HOME_SEO } from '../hooks/usePageSeo'

export type LeadStatus = 'new' | 'contacted' | 'proposal' | 'won' | 'archived'

export interface LeadItem {
  id: string
  name: string
  phone: string
  service: string
  message: string
  source: 'contact-form' | 'roi-estimator' | 'service-page' | 'manual'
  estimatedBudget?: string
  status: LeadStatus
  notes: string
  createdAt: string
}

export interface SiteSettings {
  brandName: string
  phoneDisplay: string
  phoneRaw: string // e.g. +994512337847
  whatsappDigits: string // e.g. 994512337847
  email: string
  address: string
  workingHours: string
  instagramUrl: string
  navbarBadge: string
  showNavbarBadge: boolean
  heroEyebrow: string
  heroLead: string
  homeSeoTitle: string
  homeSeoDescription: string
  homeSeoKeywords: string
  metrics: { value: string; label: string; desc: string; width: string }[]
}

export interface AdminCredentials {
  email: string
  password: string
}

export interface SiteStoreData {
  settings: SiteSettings
  seoServices: SeoXidmet[]
  testimonials: Testimonial[]
  faqs: FaqItem[]
  leads: LeadItem[]
  adminAuth: AdminCredentials
}

const STORAGE_KEY = 'vot_agency_cms_v2'

// Xidmət mətnləri ayrıca yüklənir (ana səhifə ağırlaşmasın); boş siyahı = səhifə öz mətnini göstərir
let defaultSeoXidmetler: SeoXidmet[] = []

const DEFAULT_SETTINGS: SiteSettings = {
  brandName: 'VOT Agency',
  phoneDisplay: '070 544 80 01',
  phoneRaw: '+994705448001',
  whatsappDigits: '994705448001',
  email: 'info@votagency.info.az',
  address: 'Fətəli Xan Xoyski prospekti 108, Bakı (Gənclik metrosu yaxınlığı)',
  workingHours: 'B.e – Şənbə, 09:00 – 19:00',
  instagramUrl: 'https://www.instagram.com/votagency_',
  navbarBadge: 'yeni layihələr qəbul olunur',
  showNavbarBadge: true,
  heroEyebrow: 'Bakıda rəqəmsal marketinq, SEO və texnologiya agentliyi',
  heroLead:
    'Bakıda SMM xidməti, SEO optimizasiya, veb-sayt hazırlanması, Reels çəkilişi, target reklam, CRM və AI avtomatlaşdırma — bir komanda, bir plan.',
  homeSeoTitle: HOME_SEO.title,
  homeSeoDescription: HOME_SEO.description,
  homeSeoKeywords: HOME_SEO.keywords,
  metrics: [
    { value: '50+', label: 'Aktiv müştəri', desc: 'Bakı, bölgələr və xarici bazarda', width: '82%' },
    { value: '150+', label: 'Uğurlu kampaniya', desc: 'SWOT analiz və SEO əsaslı böyümə', width: '92%' },
    { value: '8.0x', label: 'Baxış və trafik artımı', desc: 'Reels, Google SEO və target hədəfləmə', width: '78%' },
  ],
}

const DEFAULT_LEADS: LeadItem[] = !import.meta.env.DEV ? [] : [
  {
    id: 'lead-seed-1',
    name: 'Kamran Məmmədov',
    phone: '+994 50 412 33 19',
    service: 'SEO Optimizasiya (Google-da önə çıxmaq)',
    message: 'Klinikamızın saytı Google-da ön sıralara çıxmasını və ayda 8 Reels çəkilişi istəyirik.',
    source: 'contact-form',
    estimatedBudget: '550 – 1,050 AZN / ay',
    status: 'new',
    notes: 'Pulsuz SWOT & SEO audit hazırlanıb göndəriləcək.',
    createdAt: '2026-12-09T14:20:00.000Z',
  },
  {
    id: 'lead-seed-2',
    name: 'Aygün Nəbiyeva',
    phone: '+994 55 789 40 22',
    service: 'Veb-sayt & Onlayn Mağaza Hazırlanması',
    message: 'Geyim butiki üçün onlayn ödənişli e-ticarət saytı və Instagram CRM inteqrasiyası.',
    source: 'roi-estimator',
    estimatedBudget: '750 – 1,400 AZN',
    status: 'contacted',
    notes: 'WhatsApp-da danışıldı, görüş cümə axşamı 15:00.',
    createdAt: '2026-12-08T11:05:00.000Z',
  },
  {
    id: 'lead-seed-3',
    name: 'Orxan İsmayılov',
    phone: '+994 51 604 88 10',
    service: 'CRM Sistemi Qurulması',
    message: 'Satış komandamız (6 menecer) üçün WhatsApp və Instagram DM birləşdirilmiş CRM + AI bot.',
    source: 'service-page',
    estimatedBudget: '500 – 950 AZN',
    status: 'proposal',
    notes: 'Təklif PDF göndərilib, demo təqdimatı bəyənilib.',
    createdAt: '2026-12-07T09:40:00.000Z',
  },
]

const DEFAULT_STORE: SiteStoreData = {
  settings: DEFAULT_SETTINGS,
  seoServices: defaultSeoXidmetler,
  testimonials: import.meta.env.DEV ? defaultTestimonials : [],
  faqs: defaultFaqItems,
  // Nümunə məlumat və giriş yalnız lokal işləyəndə var; yayımlanan sayta düşmür
  leads: DEFAULT_LEADS,
  adminAuth: import.meta.env.DEV ? { email: 'admin@votagency.az', password: 'vot2026' } : { email: '', password: '' },
}

interface SiteDataContextValue {
  data: SiteStoreData
  whatsappUrl: (text?: string) => string
  telUrl: string
  updateSettings: (patch: Partial<SiteSettings>) => void
  updateSeoService: (slug: string, patch: Partial<SeoXidmet>) => void
  addLead: (lead: Omit<LeadItem, 'id' | 'createdAt' | 'status' | 'notes'>) => LeadItem
  updateLead: (id: string, patch: Partial<LeadItem>) => void
  deleteLead: (id: string) => void
  addTestimonial: (t: Omit<Testimonial, 'id'>) => void
  updateTestimonial: (id: number, patch: Partial<Testimonial>) => void
  deleteTestimonial: (id: number) => void
  addFaq: (faq: FaqItem) => void
  updateFaq: (index: number, faq: FaqItem) => void
  deleteFaq: (index: number) => void
  updateAdminCredentials: (creds: AdminCredentials) => void
  importStore: (raw: SiteStoreData) => void
  resetStore: () => void
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null)

const LEGACY_HOME_TITLES = new Set([
  'VOT Agency — Rəqəmsal Həllər',
  'SMM xidməti, Reels çəkilişi, reklam və CRM | VOT Agency Bakı',
  'SMM xidməti, SEO, veb-sayt, Reels çəkilişi və CRM | VOT Agency Bakı',
])

function loadFromStorage(): SiteStoreData | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<SiteStoreData>
    const mergedSettings = { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) }
    if (LEGACY_HOME_TITLES.has(mergedSettings.homeSeoTitle)) {
      mergedSettings.homeSeoTitle = DEFAULT_SETTINGS.homeSeoTitle
    }
    return {
      settings: mergedSettings,
      seoServices: Array.isArray(parsed.seoServices) && parsed.seoServices.length > 0 ? parsed.seoServices : defaultSeoXidmetler,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : defaultTestimonials,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaultFaqItems,
      leads: Array.isArray(parsed.leads) ? parsed.leads : DEFAULT_LEADS,
      adminAuth: parsed.adminAuth?.email && parsed.adminAuth?.password ? parsed.adminAuth : DEFAULT_STORE.adminAuth,
    }
  } catch {
    return null
  }
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  // Always initialize with DEFAULT_STORE on initial render so SSR HTML matches client hydration 100%
  const [data, setData] = useState<SiteStoreData>(DEFAULT_STORE)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    // Yayımlanan saytda mətn həmişə kodun özündən gəlir: brauzerdə qalmış köhnə nüsxə (və müraciətlər) silinir
    if (!import.meta.env.DEV) {
      try { window.localStorage.removeItem(STORAGE_KEY) } catch { /* yaddaş bağlıdır */ }
      return
    }
    import('../data/seoXidmetler').then((x) => {
      defaultSeoXidmetler = x.seoXidmetler
      setData(loadFromStorage() ?? { ...DEFAULT_STORE, seoServices: x.seoXidmetler })
      setHydrated(true)
    })
  }, [])

  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Storage full or disabled
    }
  }, [data, hydrated])

  const whatsappUrl = useCallback(
    (text?: string) => {
      const digits = data.settings.whatsappDigits.replace(/\D/g, '') || '994705448001'
      return text ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : `https://wa.me/${digits}`
    },
    [data.settings.whatsappDigits],
  )

  const telUrl = `tel:${data.settings.phoneRaw.replace(/\s+/g, '')}`

  const updateSettings = useCallback((patch: Partial<SiteSettings>) => {
    setData((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
  }, [])

  const updateSeoService = useCallback((slug: string, patch: Partial<SeoXidmet>) => {
    setData((prev) => ({
      ...prev,
      seoServices: prev.seoServices.map((s) => (s.slug === slug ? { ...s, ...patch } : s)),
    }))
  }, [])

  const addLead = useCallback((lead: Omit<LeadItem, 'id' | 'createdAt' | 'status' | 'notes'>) => {
    const created: LeadItem = {
      ...lead,
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      status: 'new',
      notes: '',
      createdAt: new Date().toISOString(),
    }
    if (import.meta.env.DEV) setData((prev) => ({ ...prev, leads: [created, ...prev.leads] }))
    return created
  }, [])

  const updateLead = useCallback((id: string, patch: Partial<LeadItem>) => {
    setData((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }))
  }, [])

  const deleteLead = useCallback((id: string) => {
    setData((prev) => ({ ...prev, leads: prev.leads.filter((l) => l.id !== id) }))
  }, [])

  const addTestimonial = useCallback((t: Omit<Testimonial, 'id'>) => {
    setData((prev) => ({
      ...prev,
      testimonials: [...prev.testimonials, { ...t, id: Date.now() }],
    }))
  }, [])

  const updateTestimonial = useCallback((id: number, patch: Partial<Testimonial>) => {
    setData((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }))
  }, [])

  const deleteTestimonial = useCallback((id: number) => {
    setData((prev) => ({ ...prev, testimonials: prev.testimonials.filter((t) => t.id !== id) }))
  }, [])

  const addFaq = useCallback((faq: FaqItem) => {
    setData((prev) => ({ ...prev, faqs: [...prev.faqs, faq] }))
  }, [])

  const updateFaq = useCallback((index: number, faq: FaqItem) => {
    setData((prev) => ({
      ...prev,
      faqs: prev.faqs.map((f, i) => (i === index ? faq : f)),
    }))
  }, [])

  const deleteFaq = useCallback((index: number) => {
    setData((prev) => ({ ...prev, faqs: prev.faqs.filter((_, i) => i !== index) }))
  }, [])

  const updateAdminCredentials = useCallback((creds: AdminCredentials) => {
    setData((prev) => ({ ...prev, adminAuth: creds }))
  }, [])

  const importStore = useCallback((raw: SiteStoreData) => {
    setData({
      settings: { ...DEFAULT_SETTINGS, ...(raw.settings ?? {}) },
      seoServices: Array.isArray(raw.seoServices) && raw.seoServices.length > 0 ? raw.seoServices : defaultSeoXidmetler,
      testimonials: Array.isArray(raw.testimonials) ? raw.testimonials : defaultTestimonials,
      faqs: Array.isArray(raw.faqs) ? raw.faqs : defaultFaqItems,
      leads: Array.isArray(raw.leads) ? raw.leads : DEFAULT_LEADS,
      adminAuth: raw.adminAuth?.email && raw.adminAuth?.password ? raw.adminAuth : DEFAULT_STORE.adminAuth,
    })
  }, [])

  const resetStore = useCallback(() => {
    setData({ ...DEFAULT_STORE, seoServices: defaultSeoXidmetler })
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  return (
    <SiteDataContext.Provider
      value={{
        data,
        whatsappUrl,
        telUrl,
        updateSettings,
        updateSeoService,
        addLead,
        updateLead,
        deleteLead,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addFaq,
        updateFaq,
        deleteFaq,
        updateAdminCredentials,
        importStore,
        resetStore,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSiteData() {
  const ctx = useContext(SiteDataContext)
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider')
  }
  return ctx
}
