import { useState, useEffect, useMemo } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { Link } from 'react-router'
import {
  LayoutDashboard,
  Inbox,
  Settings,
  Search,
  MessageSquareQuote,
  HelpCircle,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  CheckCircle2,
  Phone,
  MessageCircle,
  Menu,
  X,
  Sparkles,
  TrendingUp,
  Globe,
} from 'lucide-react'
import VotLogo from '../../components/ui/VotLogo'
import { useSiteData, type LeadStatus, type SiteStoreData } from '../../context/SiteDataContext'
import { SITE_URL } from '../../hooks/usePageSeo'

type AdminTab = 'overview' | 'leads' | 'settings' | 'seo' | 'testimonials' | 'faq' | 'system'

const SESSION_KEY = 'vot_admin_authenticated_v1'

const STATUS_META: Record<LeadStatus, { label: string; badge: string; bar: string }> = {
  new: { label: 'Yeni', badge: 'bg-mor/20 text-[#c4b5fd] border-mor/40', bar: 'bg-mor' },
  contacted: { label: 'Əlaqə saxlanıldı', badge: 'bg-sky-500/15 text-sky-300 border-sky-500/35', bar: 'bg-sky-400' },
  proposal: { label: 'Təklif göndərildi', badge: 'bg-amber-500/15 text-amber-300 border-amber-500/35', bar: 'bg-amber-400' },
  won: { label: 'Qazanıldı', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35', bar: 'bg-emerald-400' },
  archived: { label: 'Arxiv', badge: 'bg-slate-500/15 text-slate-400 border-slate-500/30', bar: 'bg-slate-500' },
}

const SOURCE_LABEL: Record<string, string> = {
  'contact-form': 'Əlaqə Formu',
  'roi-estimator': 'Böyümə Hesablayıcısı',
  'service-page': 'Xidmət Səhifəsi',
  manual: 'Əl ilə əlavə',
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString('az-AZ', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

export default function AdminPanel() {
  const {
    data,
    updateSettings,
    updateSeoService,
    addLead,
    updateLead,
    deleteLead,
    addTestimonial,
    deleteTestimonial,
    addFaq,
    updateFaq,
    deleteFaq,
    updateAdminCredentials,
    importStore,
    resetStore,
  } = useSiteData()

  // Auth state
  const [isAuthed, setIsAuthed] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  })
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  // UI state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // Leads filter + new lead form
  const [leadFilter, setLeadFilter] = useState<LeadStatus | 'all'>('all')
  const [leadQuery, setLeadQuery] = useState('')
  const [showNewLeadForm, setShowNewLeadForm] = useState(false)
  const [newLead, setNewLead] = useState({ name: '', phone: '', service: 'SMM xidməti', message: '', estimatedBudget: '' })

  // SEO target selection ('home' or service slug)
  const [seoTarget, setSeoTarget] = useState<string>('home')

  // Testimonials new form
  const [newTesti, setNewTesti] = useState({
    name: '',
    role: '',
    company: '',
    text: '',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
  })

  // FAQ new form
  const [newFaq, setNewFaq] = useState({ kateqoriya: 'Ümumi', sual: '', cavab: '' })

  // Security form
  const [secEmail, setSecEmail] = useState(data.adminAuth.email)
  const [secPass, setSecPass] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  // Ensure /admin is strictly noindex, nofollow
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Admin Panel | VOT Agency'
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    const prevRobots = robots?.getAttribute('content') ?? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    if (robots) robots.setAttribute('content', 'noindex, nofollow')
    return () => {
      document.title = prevTitle
      if (robots) robots.setAttribute('content', prevRobots)
    }
  }, [])

  const notify = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2600)
  }

  // Computed KPIs & dynamic SEO health score
  const stats = useMemo(() => {
    const totalLeads = data.leads.length
    const newLeads = data.leads.filter((l) => l.status === 'new').length
    const wonLeads = data.leads.filter((l) => l.status === 'won').length
    const conversion = totalLeads > 0 ? Math.round(((wonLeads + data.leads.filter((l) => l.status === 'proposal').length) / totalLeads) * 100) : 0

    let seoPoints = 0
    if (data.settings.homeSeoTitle.length >= 30 && data.settings.homeSeoTitle.length <= 68) seoPoints += 20
    else seoPoints += 12
    if (data.settings.homeSeoDescription.length >= 110 && data.settings.homeSeoDescription.length <= 165) seoPoints += 20
    else seoPoints += 12
    if (data.settings.homeSeoKeywords.split(',').filter(Boolean).length >= 8) seoPoints += 15
    if (data.seoServices.length >= 8) seoPoints += 20
    if (data.faqs.length >= 5) seoPoints += 15
    if (data.settings.phoneRaw && data.settings.email && data.settings.address) seoPoints += 10

    return { totalLeads, newLeads, wonLeads, conversion, seoScore: Math.min(100, seoPoints) }
  }, [data])

  const filteredLeads = useMemo(() => {
    return data.leads.filter((l) => {
      if (leadFilter !== 'all' && l.status !== leadFilter) return false
      if (!leadQuery.trim()) return true
      const q = leadQuery.toLowerCase()
      return (
        l.name.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.service.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q)
      )
    })
  }, [data.leads, leadFilter, leadQuery])

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    if (loginEmail.trim().toLowerCase() === data.adminAuth.email.toLowerCase() && loginPassword === data.adminAuth.password) {
      setIsAuthed(true)
      setLoginError('')
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } else {
      setLoginError('E-poçt və ya şifrə yanlışdır.')
    }
  }

  const handleLogout = () => {
    setIsAuthed(false)
    window.sessionStorage.removeItem(SESSION_KEY)
  }

  const handleExportCsv = () => {
    const header = ['Ad Soyad', 'Telefon', 'Xidmət', 'Status', 'Mənbə', 'Büdcə', 'Qeyd', 'Tarix']
    const rows = data.leads.map((l) => [
      l.name,
      l.phone,
      l.service,
      STATUS_META[l.status].label,
      SOURCE_LABEL[l.source] ?? l.source,
      l.estimatedBudget ?? '',
      l.message.replace(/\n/g, ' '),
      l.createdAt,
    ])
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `vot-agency-muracietler-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    notify('Müraciətlər CSV olaraq yükləndi')
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `vot-agency-cms-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    notify('Tam CMS backup yükləndi')
  }

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteStoreData
        importStore(parsed)
        notify('Backup uğurla bərpa olundu')
      } catch {
        notify('JSON faylı oxunmadı — formatı yoxlayın')
      }
    }
    reader.readAsText(file)
  }

  const handleAddLead = (e: FormEvent) => {
    e.preventDefault()
    if (!newLead.name.trim() || !newLead.phone.trim()) return
    addLead({
      name: newLead.name.trim(),
      phone: newLead.phone.trim(),
      service: newLead.service,
      message: newLead.message.trim(),
      estimatedBudget: newLead.estimatedBudget.trim() || undefined,
      source: 'manual',
    })
    setNewLead({ name: '', phone: '', service: 'SMM xidməti', message: '', estimatedBudget: '' })
    setShowNewLeadForm(false)
    notify('Yeni müraciət əlavə edildi')
  }

  const handleAddTestimonial = (e: FormEvent) => {
    e.preventDefault()
    if (!newTesti.name.trim() || !newTesti.text.trim()) return
    addTestimonial({
      name: newTesti.name.trim(),
      role: newTesti.role.trim() || 'Müştəri',
      company: newTesti.company.trim() || 'Tərəfdaş',
      text: newTesti.text.trim(),
      avatar: newTesti.avatar.trim() || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    })
    setNewTesti({
      name: '',
      role: '',
      company: '',
      text: '',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    })
    notify('Müştəri rəyi əlavə edildi')
  }

  const handleAddFaq = (e: FormEvent) => {
    e.preventDefault()
    if (!newFaq.sual.trim() || !newFaq.cavab.trim()) return
    addFaq({
      kateqoriya: newFaq.kateqoriya.trim() || 'Ümumi',
      sual: newFaq.sual.trim(),
      cavab: newFaq.cavab.trim(),
    })
    setNewFaq({ kateqoriya: 'Ümumi', sual: '', cavab: '' })
    notify('Yeni FAQ əlavə edildi')
  }

  // ── LOGIN SCREEN ──
  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 right-0 w-[45vw] h-[45vh] bg-mor/20 blur-[130px] rounded-full" />
        <div className="pointer-events-none absolute -bottom-32 left-0 w-[40vw] h-[40vh] bg-mavi/15 blur-[130px] rounded-full" />

        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#090f1e]/90 backdrop-blur-xl p-8 sm:p-10 shadow-2xl relative z-10">
          <div className="flex items-center justify-between mb-8">
            <VotLogo size="sm" />
            <span className="font-mono text-[11px] text-mor bg-mor/10 border border-mor/25 px-2.5 py-1 rounded-full">
              admin · cms
            </span>
          </div>

          <h1 className="text-2xl font-semibold text-white">İdarəetmə Panelinə Giriş</h1>
          <p className="mt-2 text-sm text-boz">
            Müraciətləri (CRM), SEO açar sözlərini, əlaqə nömrələrini və sayt məzmununu bir mərkəzdən idarə edin.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Admin E-poçt
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@votagency.az"
                className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3.5 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Şifrə
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3.5 text-sm text-white outline-none"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-xl px-3.5 py-2.5">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-mor to-glow-end py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(139,92,246,0.75)] hover:brightness-110 transition-all cursor-pointer"
            >
              Daxil ol →
            </button>
          </form>

          {/* Helpful default access box */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4 flex items-center justify-between gap-3">
            <div className="text-xs text-slate-400">
              <div className="font-mono text-slate-300">İlkin giriş: {data.adminAuth.email}</div>
              <div className="font-mono text-slate-400 mt-0.5">Şifrə: {data.adminAuth.password}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setLoginEmail(data.adminAuth.email)
                setLoginPassword(data.adminAuth.password)
              }}
              className="shrink-0 rounded-full border border-mor/40 bg-mor/10 px-3 py-1.5 font-mono text-[11px] text-mor hover:bg-mor hover:text-white transition-colors cursor-pointer"
            >
              Doldur
            </button>
          </div>

          <div className="mt-6 text-center">
            <Link to="/" className="text-xs text-boz hover:text-white transition-colors">
              ← Ana səhifəyə qayıt
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Selected SEO target data
  const selectedService = seoTarget === 'home' ? null : data.seoServices.find((s) => s.slug === seoTarget) ?? null
  const activeSeoTitle = selectedService ? selectedService.title : data.settings.homeSeoTitle
  const activeSeoDesc = selectedService ? selectedService.description : data.settings.homeSeoDescription
  const activeSeoUrl = selectedService ? `${SITE_URL}/${selectedService.slug}` : `${SITE_URL}/`

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'overview', label: 'İdarəetmə Paneli', icon: LayoutDashboard },
    { id: 'leads', label: 'Müraciətlər (CRM)', icon: Inbox, badge: stats.newLeads },
    { id: 'settings', label: 'Əlaqə & Sayt', icon: Settings },
    { id: 'seo', label: 'SEO & Açar Sözlər', icon: Search },
    { id: 'testimonials', label: 'Müştəri Rəyləri', icon: MessageSquareQuote },
    { id: 'faq', label: 'Suallar (FAQ)', icon: HelpCircle },
    { id: 'system', label: 'Təhlükəsizlik & Backup', icon: ShieldCheck },
  ]

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 flex">
      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[2000] flex items-center gap-2.5 rounded-2xl border border-emerald-500/35 bg-[#090f1e]/95 px-5 py-3.5 text-sm font-medium text-emerald-300 shadow-2xl backdrop-blur-xl animate-fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-68 shrink-0 border-r border-white/[0.07] bg-[#060b18]/90 backdrop-blur-xl sticky top-0 h-screen">
        <div className="p-6 border-b border-white/[0.07]">
          <Link to="/" className="inline-flex items-center group">
            <VotLogo size="sm" />
          </Link>
          <p className="mt-2 font-mono text-[11px] text-slate-400">VOT CMS · Admin Suite v2</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-mor/15 text-white border border-mor/35 shadow-[0_0_24px_-10px_rgba(139,92,246,0.7)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-mor' : ''}`} />
                  <span>{item.label}</span>
                </span>
                {item.badge ? (
                  <span className="rounded-full bg-mor px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/[0.07] space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-mor/40 hover:bg-mor/10 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Saytı Canlı Gör
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Çıxış
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[1500] lg:hidden flex">
          <div className="w-72 bg-[#060b18] border-r border-white/10 p-5 flex flex-col h-full">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <VotLogo size="sm" />
              <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Menyunu bağla" className="p-2 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      active ? 'bg-mor/20 text-white border border-mor/40' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge ? (
                      <span className="rounded-full bg-mor px-2 py-0.5 font-mono text-[10px] font-bold text-white">{item.badge}</span>
                    ) : null}
                  </button>
                )
              })}
            </nav>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-xs text-rose-400"
            >
              <LogOut className="w-3.5 h-3.5" /> Çıxış
            </button>
          </div>
          <div className="flex-1 bg-black/70 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#030712]/85 backdrop-blur-xl px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Admin menyusu"
              className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/[0.03] text-slate-300"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-white">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                Bütün dəyişikliklər canlı saytda dərhal tətbiq olunur
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportJson}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Backup
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-mor/15 border border-mor/35 px-3.5 py-2 text-xs font-semibold text-white hover:bg-mor transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sayta bax</span>
            </Link>
          </div>
        </header>

        {/* Body */}
        <main className="p-5 sm:p-8 max-w-7xl w-full mx-auto space-y-8">
          {/* ── 1. OVERVIEW TAB ── */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: 'Ümumi Müraciətlər', value: String(stats.totalLeads), sub: `${stats.newLeads} yeni cavab gözləyir`, accent: 'text-white' },
                  { label: 'SEO Sağlamlıq Skoru', value: `${stats.seoScore}/100`, sub: 'Schema + Prerender + 8 SEO səhifə', accent: 'text-emerald-400' },
                  { label: 'Satış Huni Dönüşümü', value: `${stats.conversion}%`, sub: 'Təklif və qazanılmış nisbəti', accent: 'text-mor' },
                  { label: 'Aktiv Əlaqə Nömrəsi', value: data.settings.phoneDisplay, sub: 'WhatsApp & Zəng aktivdir', accent: 'text-sky-400' },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/80 p-5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{kpi.label}</span>
                    <div className={`mt-2 text-2xl font-semibold tracking-tight ${kpi.accent}`}>{kpi.value}</div>
                    <p className="mt-1.5 text-xs text-slate-400">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Recent Leads */}
                <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#090f1e]/80 p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-base font-semibold text-white">Son Müraciətlər</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('leads')}
                      className="text-xs font-mono text-mor hover:text-white cursor-pointer"
                    >
                      hamısına bax →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {data.leads.slice(0, 4).map((l) => (
                      <div key={l.id} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm text-white">{l.name}</span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${STATUS_META[l.status].badge}`}>
                              {STATUS_META[l.status].label}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1 truncate">{l.service} · {l.phone}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={`https://wa.me/${l.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Salam ${l.name}! VOT Agency-dən yazırıq. "${l.service}" müraciətinizlə bağlı əlaqə saxlayırıq.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#25D366]/15 border border-[#25D366]/35 px-3 py-1.5 text-xs font-semibold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                    {data.leads.length === 0 && (
                      <p className="text-sm text-slate-400 text-center py-6">Hələ müraciət yoxdur.</p>
                    )}
                  </div>
                </div>

                {/* Pipeline Breakdown */}
                <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#090f1e]/80 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="text-base font-semibold text-white">Müraciət Hunisi</h2>
                      <TrendingUp className="w-4 h-4 text-mor" />
                    </div>
                    <div className="space-y-4">
                      {(['new', 'contacted', 'proposal', 'won'] as LeadStatus[]).map((st) => {
                        const count = data.leads.filter((l) => l.status === st).length
                        const pct = stats.totalLeads ? Math.round((count / stats.totalLeads) * 100) : 0
                        return (
                          <div key={st}>
                            <div className="flex justify-between text-xs mb-1.5">
                              <span className="text-slate-300">{STATUS_META[st].label}</span>
                              <span className="font-mono text-slate-400">{count} ({pct}%)</span>
                            </div>
                            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                              <div className={`h-full rounded-full ${STATUS_META[st].bar}`} style={{ width: `${Math.max(pct, count > 0 ? 8 : 0)}%` }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('seo')}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left hover:border-mor/40 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-mor mb-1.5" />
                      <div className="text-xs font-semibold text-white">SEO Redaktə et</div>
                      <div className="text-[11px] text-slate-400">8 səhifə + SERP</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('settings')}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left hover:border-mor/40 transition-colors cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-sky-400 mb-1.5" />
                      <div className="text-xs font-semibold text-white">Əlaqə & Hero</div>
                      <div className="text-[11px] text-slate-400">Canlı yeniləmə</div>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ── 2. LEADS CRM TAB ── */}
          {activeTab === 'leads' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {(['all', 'new', 'contacted', 'proposal', 'won', 'archived'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setLeadFilter(st)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                        leadFilter === st
                          ? 'bg-mor text-white border-mor'
                          : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white'
                      }`}
                    >
                      {st === 'all' ? `Hamısı (${data.leads.length})` : `${STATUS_META[st].label} (${data.leads.filter((l) => l.status === st).length})`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-200 hover:border-white/25 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewLeadForm((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-mor to-glow-end px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Yeni müraciət
                  </button>
                </div>
              </div>

              <input
                type="search"
                value={leadQuery}
                onChange={(e) => setLeadQuery(e.target.value)}
                placeholder="Ad, telefon, xidmət və ya qeydə görə axtar..."
                className="w-full rounded-xl bg-[#090f1e] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
              />

              {showNewLeadForm && (
                <form onSubmit={handleAddLead} className="rounded-2xl border border-mor/35 bg-[#090f1e] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Müştəri adı *"
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                  />
                  <input
                    required
                    placeholder="Telefon (+994...) *"
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                  />
                  <input
                    placeholder="Xidmət (məs. SEO, SMM, Veb-sayt)"
                    value={newLead.service}
                    onChange={(e) => setNewLead({ ...newLead, service: e.target.value })}
                    className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                  />
                  <input
                    placeholder="Təxmini büdcə (istəyə bağlı)"
                    value={newLead.estimatedBudget}
                    onChange={(e) => setNewLead({ ...newLead, estimatedBudget: e.target.value })}
                    className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                  />
                  <textarea
                    rows={2}
                    placeholder="Müraciət təfərrüatı..."
                    value={newLead.message}
                    onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                    className="sm:col-span-2 rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none resize-none"
                  />
                  <div className="sm:col-span-2 flex justify-end gap-2">
                    <button type="button" onClick={() => setShowNewLeadForm(false)} className="rounded-full px-4 py-2 text-xs text-slate-400 hover:text-white cursor-pointer">
                      Ləğv et
                    </button>
                    <button type="submit" className="rounded-full bg-mor px-5 py-2 text-xs font-semibold text-white cursor-pointer">
                      Yadda saxla
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {filteredLeads.map((l) => (
                  <div key={l.id} className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-5 sm:p-6 space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold text-white">{l.name}</h3>
                          <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${STATUS_META[l.status].badge}`}>
                            {STATUS_META[l.status].label}
                          </span>
                          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.04] text-slate-400 border border-white/10">
                            {SOURCE_LABEL[l.source] ?? l.source}
                          </span>
                          {l.estimatedBudget && (
                            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                              {l.estimatedBudget}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-mor font-medium mt-1.5">{l.service}</p>
                        {l.message && <p className="text-sm text-slate-300 mt-2 leading-relaxed">{l.message}</p>}
                        <p className="text-xs font-mono text-slate-500 mt-2">
                          {l.phone} · {formatDate(l.createdAt)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <select
                          aria-label="Müraciət statusu"
                          value={l.status}
                          onChange={(e) => {
                            updateLead(l.id, { status: e.target.value as LeadStatus })
                            notify('Status yeniləndi')
                          }}
                          className="rounded-xl bg-[#030712] border border-white/15 px-3 py-2 text-xs text-white outline-none cursor-pointer"
                        >
                          {Object.entries(STATUS_META).map(([k, v]) => (
                            <option key={k} value={k}>
                              {v.label}
                            </option>
                          ))}
                        </select>

                        <a
                          href={`tel:${l.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-200 hover:border-mor/40"
                        >
                          <Phone className="w-3.5 h-3.5" /> Zəng
                        </a>

                        <a
                          href={`https://wa.me/${l.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Salam ${l.name}! VOT Agency-dən yazırıq. "${l.service}" müraciətinizlə bağlı məlumat vermək istəyirik.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/35 px-3 py-2 text-xs font-semibold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            deleteLead(l.id)
                            notify('Müraciət silindi')
                          }}
                          aria-label="Müraciəti sil"
                          className="p-2 rounded-xl border border-white/10 text-slate-400 hover:text-rose-400 hover:border-rose-500/35 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/[0.06]">
                      <input
                        type="text"
                        value={l.notes}
                        onChange={(e) => updateLead(l.id, { notes: e.target.value })}
                        placeholder="Menecer daxili qeydi yazın (avtomatik yadda saxlanılır)..."
                        className="w-full rounded-xl bg-[#030712]/70 border border-white/[0.07] focus:border-mor px-3.5 py-2 text-xs text-slate-200 outline-none"
                      />
                    </div>
                  </div>
                ))}

                {filteredLeads.length === 0 && (
                  <div className="rounded-2xl border border-white/[0.07] bg-[#090f1e]/50 p-10 text-center text-sm text-slate-400">
                    Seçilmiş filtrə uyğun müraciət tapılmadı.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── 3. SITE & CONTACT SETTINGS TAB ── */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6 space-y-4">
                <h2 className="text-base font-semibold text-white">Əlaqə Məlumatları (Bütün Saytda Canlı)</h2>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Görünən Telefon Nömrəsi</label>
                  <input
                    value={data.settings.phoneDisplay}
                    onChange={(e) => {
                      const display = e.target.value
                      const digits = display.replace(/\D/g, '')
                      updateSettings({
                        phoneDisplay: display,
                        phoneRaw: digits ? `+${digits}` : display,
                        whatsappDigits: digits || data.settings.whatsappDigits,
                      })
                    }}
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                  />
                  <p className="mt-1 text-[11px] font-mono text-slate-500">
                    tel:{data.settings.phoneRaw} · wa.me/{data.settings.whatsappDigits}
                  </p>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">E-poçt ünvanı</label>
                  <input
                    value={data.settings.email}
                    onChange={(e) => updateSettings({ email: e.target.value })}
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Ofis Ünvanı</label>
                  <input
                    value={data.settings.address}
                    onChange={(e) => updateSettings({ address: e.target.value })}
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">İş saatları</label>
                    <input
                      value={data.settings.workingHours}
                      onChange={(e) => updateSettings({ workingHours: e.target.value })}
                      className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Instagram URL</label>
                    <input
                      value={data.settings.instagramUrl}
                      onChange={(e) => updateSettings({ instagramUrl: e.target.value })}
                      className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6 space-y-4">
                <h2 className="text-base font-semibold text-white">Hero & Navbar Mətni</h2>

                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#030712] px-4 py-3">
                  <div>
                    <div className="text-sm font-medium text-white">Navbar canlı status nişanı</div>
                    <div className="text-xs text-slate-400">"{data.settings.navbarBadge}"</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={data.settings.showNavbarBadge}
                    onChange={(e) => updateSettings({ showNavbarBadge: e.target.checked })}
                    className="w-5 h-5 accent-mor cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Navbar Status Mətni</label>
                  <input
                    value={data.settings.navbarBadge}
                    onChange={(e) => updateSettings({ navbarBadge: e.target.value })}
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Hero Üst Nişanı (Eyebrow)</label>
                  <input
                    value={data.settings.heroEyebrow}
                    onChange={(e) => updateSettings({ heroEyebrow: e.target.value })}
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Hero Alt Təsvir</label>
                  <textarea
                    rows={3}
                    value={data.settings.heroLead}
                    onChange={(e) => updateSettings({ heroLead: e.target.value })}
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none resize-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => notify('Bütün əlaqə və hero dəyişiklikləri canlı tətbiq olundu')}
                  className="rounded-full bg-mor px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Dəyişiklikləri təsdiqlə
                </button>
              </div>
            </div>
          )}

          {/* ── 4. SEO & SERP PREVIEW TAB ── */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSeoTarget('home')}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium border cursor-pointer ${
                    seoTarget === 'home' ? 'bg-mor text-white border-mor' : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
                  }`}
                >
                  Ana Səhifə (/)
                </button>
                {data.seoServices.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => setSeoTarget(s.slug)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium border cursor-pointer ${
                      seoTarget === s.slug ? 'bg-mor text-white border-mor' : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
                    }`}
                  >
                    {s.ad}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Editor */}
                <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6 space-y-5">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label className="text-slate-300 font-medium">SEO Title (Google Başlığı)</label>
                      <span className={`font-mono ${activeSeoTitle.length <= 65 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {activeSeoTitle.length} / 60 simvol
                      </span>
                    </div>
                    <input
                      value={activeSeoTitle}
                      onChange={(e) => {
                        if (selectedService) updateSeoService(selectedService.slug, { title: e.target.value })
                        else updateSettings({ homeSeoTitle: e.target.value })
                      }}
                      className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label className="text-slate-300 font-medium">Meta Description (Google Açıqlaması)</label>
                      <span className={`font-mono ${activeSeoDesc.length <= 160 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {activeSeoDesc.length} / 155 simvol
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={activeSeoDesc}
                      onChange={(e) => {
                        if (selectedService) updateSeoService(selectedService.slug, { description: e.target.value })
                        else updateSettings({ homeSeoDescription: e.target.value })
                      }}
                      className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none resize-none"
                    />
                  </div>

                  {selectedService ? (
                    <>
                      <div>
                        <label className="block text-xs text-slate-300 font-medium mb-1.5">H1 Başlıq</label>
                        <input
                          value={selectedService.h1}
                          onChange={(e) => updateSeoService(selectedService.slug, { h1: e.target.value })}
                          className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-300 font-medium mb-1.5">Açar sözlər (vergüllə ayırın)</label>
                        <input
                          value={selectedService.acarSozler.join(', ')}
                          onChange={(e) =>
                            updateSeoService(selectedService.slug, {
                              acarSozler: e.target.value
                                .split(',')
                                .map((k) => k.trim())
                                .filter(Boolean),
                            })
                          }
                          className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                        />
                      </div>
                    </>
                  ) : (
                    <div>
                      <label className="block text-xs text-slate-300 font-medium mb-1.5">Ana Səhifə Açar Sözləri (vergüllə)</label>
                      <textarea
                        rows={3}
                        value={data.settings.homeSeoKeywords}
                        onChange={(e) => updateSettings({ homeSeoKeywords: e.target.value })}
                        className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none resize-none"
                      />
                    </div>
                  )}
                </div>

                {/* Live Google SERP Preview */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-mor">
                      Canlı Google Axtarış Önizləməsi (SERP)
                    </span>
                    <div className="mt-4 rounded-2xl bg-[#111827] border border-white/10 p-5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="w-5 h-5 rounded-full bg-mor/30 text-white flex items-center justify-center font-bold text-[10px]">V</span>
                        <span className="truncate">{activeSeoUrl}</span>
                      </div>
                      <div className="text-[#8ab4f8] text-lg font-medium leading-snug hover:underline cursor-pointer">
                        {activeSeoTitle}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                        {activeSeoDesc}
                      </p>
                    </div>
                    <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                      Məsləhət: Başlıqda əsas açar sözü (`SMM xidməti`, `SEO Bakı`, `Veb-sayt hazırlanması`) ilk 35 simvolda yerləşdirin və açıqlamada pulsuz SWOT/SEO analizi kimi CTA istifadə edin.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── 5. TESTIMONIALS TAB ── */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <form onSubmit={handleAddTestimonial} className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <h2 className="sm:col-span-3 text-base font-semibold text-white">Yeni Müştəri Rəyi Əlavə Et</h2>
                <input
                  required
                  placeholder="Ad Soyad *"
                  value={newTesti.name}
                  onChange={(e) => setNewTesti({ ...newTesti, name: e.target.value })}
                  className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                />
                <input
                  placeholder="Vəzifə (məs. Təsisçi)"
                  value={newTesti.role}
                  onChange={(e) => setNewTesti({ ...newTesti, role: e.target.value })}
                  className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                />
                <input
                  placeholder="Şirkət adı"
                  value={newTesti.company}
                  onChange={(e) => setNewTesti({ ...newTesti, company: e.target.value })}
                  className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Müştəri rəyi mətni *"
                  value={newTesti.text}
                  onChange={(e) => setNewTesti({ ...newTesti, text: e.target.value })}
                  className="sm:col-span-3 rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none resize-none"
                />
                <div className="sm:col-span-3 flex justify-end">
                  <button type="submit" className="inline-flex items-center gap-1.5 rounded-full bg-mor px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Rəy əlavə et
                  </button>
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.testimonials.map((t) => (
                  <div key={t.id} className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-5 flex flex-col justify-between gap-4">
                    <p className="text-sm text-slate-300 italic leading-relaxed">"{t.text}"</p>
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <div>
                        <div className="text-sm font-semibold text-white">{t.name}</div>
                        <div className="text-xs text-slate-400">{t.role}, {t.company}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteTestimonial(t.id)
                          notify('Rəy silindi')
                        }}
                        aria-label="Rəyi sil"
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── 6. FAQ TAB ── */}
          {activeTab === 'faq' && (
            <div className="space-y-6">
              <form onSubmit={handleAddFaq} className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <h2 className="sm:col-span-3 text-base font-semibold text-white">Yeni FAQ Sualı (Google FAQPage Schema-ya Avtomatik Düşür)</h2>
                <input
                  placeholder="Kateqoriya (məs. SEO & Google)"
                  value={newFaq.kateqoriya}
                  onChange={(e) => setNewFaq({ ...newFaq, kateqoriya: e.target.value })}
                  className="rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                />
                <input
                  required
                  placeholder="Sual *"
                  value={newFaq.sual}
                  onChange={(e) => setNewFaq({ ...newFaq, sual: e.target.value })}
                  className="sm:col-span-2 rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Cavab *"
                  value={newFaq.cavab}
                  onChange={(e) => setNewFaq({ ...newFaq, cavab: e.target.value })}
                  className="sm:col-span-3 rounded-xl bg-[#030712] border border-white/10 px-4 py-3 text-sm text-white outline-none resize-none"
                />
                <div className="sm:col-span-3 flex justify-end">
                  <button type="submit" className="inline-flex items-center gap-1.5 rounded-full bg-mor px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Sual əlavə et
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {data.faqs.map((f, idx) => (
                  <div key={`${f.sual}-${idx}`} className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <input
                        value={f.sual}
                        onChange={(e) => updateFaq(idx, { ...f, sual: e.target.value })}
                        className="flex-1 rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-3.5 py-2 text-sm font-semibold text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          deleteFaq(idx)
                          notify('FAQ silindi')
                        }}
                        aria-label="Sualı sil"
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={f.cavab}
                      onChange={(e) => updateFaq(idx, { ...f, cavab: e.target.value })}
                      className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-3.5 py-2 text-xs text-slate-300 outline-none resize-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── 7. SECURITY & BACKUP TAB ── */}
          {activeTab === 'system' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  updateAdminCredentials({
                    email: secEmail.trim() || data.adminAuth.email,
                    password: secPass.trim() || data.adminAuth.password,
                  })
                  setSecPass('')
                  notify('Admin giriş məlumatları yeniləndi')
                }}
                className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6 space-y-4"
              >
                <h2 className="text-base font-semibold text-white">Admin Giriş Təhlükəsizliyi</h2>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Admin E-poçt</label>
                  <input
                    type="email"
                    required
                    value={secEmail}
                    onChange={(e) => setSecEmail(e.target.value)}
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Yeni Şifrə (boş qalsa dəyişməz)</label>
                  <input
                    type="password"
                    value={secPass}
                    onChange={(e) => setSecPass(e.target.value)}
                    placeholder="Yeni güclü şifrə..."
                    className="w-full rounded-xl bg-[#030712] border border-white/10 focus:border-mor px-4 py-3 text-sm text-white outline-none"
                  />
                </div>
                <button type="submit" className="rounded-full bg-mor px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
                  Giriş məlumatlarını yenilə
                </button>
              </form>

              <div className="rounded-2xl border border-white/[0.08] bg-[#090f1e]/85 p-6 space-y-5">
                <h2 className="text-base font-semibold text-white">Məlumat Backup & Bərpa</h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Bütün müraciətləri, SEO tənzimləmələrini, rəyləri və FAQ-ları JSON faylı kimi saxlayın və ya başqa cihazda yükləyin.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/15 px-4 py-2.5 text-xs font-semibold text-white hover:border-mor/50 cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> JSON Backup Yüklə
                  </button>

                  <label className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/15 px-4 py-2.5 text-xs font-semibold text-white hover:border-mor/50 cursor-pointer">
                    <Upload className="w-4 h-4" /> JSON Bərpa Et
                    <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
                  </label>
                </div>

                <div className="pt-4 border-t border-white/10">
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-2 text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Zavod tənzimləmələrinə qaytar
                    </button>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-rose-300">Əminsiniz? Bütün dəyişikliklər sıfırlanacaq.</span>
                      <button
                        type="button"
                        onClick={() => {
                          resetStore()
                          setConfirmReset(false)
                          notify('İlkin tənzimləmələr bərpa edildi')
                        }}
                        className="rounded-full bg-rose-500 px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                      >
                        Bəli, sıfırla
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="text-xs text-slate-400 hover:text-white cursor-pointer"
                      >
                        Ləğv et
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
