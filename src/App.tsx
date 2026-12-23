import { Suspense, lazy, useEffect } from 'react'
import type { ComponentType } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import { SiteDataProvider } from './context/SiteDataContext'
import Home from './pages/SeherHome'
import { XIDMET_YOLLARI, REHBER_MENYU, RU_CUT } from './data/yollar'
import { DIL } from './dil'
import { useKartIsigi } from './hooks/useKartIsigi'

export interface DemoComponentMap {
  Daxili: ComponentType
  RuSehife: ComponentType
  KohneUst: ComponentType
  KohneAlt: ComponentType
  DemoAlt: ComponentType<{ slug: string }>
  WebsiteBuilderShowcase: ComponentType
  CRMDemo: ComponentType
  AccountingDemo: ComponentType
  MarketingAutomationDemo: ComponentType
  AppointmentsProjectDemo: ComponentType
  ERPDemo: ComponentType
  InventoryResourceDemo: ComponentType
  ECommerceDemo: ComponentType
  AIAutomationDemo: ComponentType
  AnalyticsBIDemo: ComponentType
}

// Client build-də 10 demo və Admin Panel yalnız açıldıqda yüklənir → Ana səhifə və SEO səhifələrində maksimum LCP/PageSpeed.
// Panel yalnız lokal işləyəndə açılır: parolu brauzerdə yoxlanır, ona görə yayımlanan sayta düşmür.
const AdminPanel = import.meta.env.DEV ? lazy(() => import('./pages/admin/AdminPanel')) : null

const clientDemos: DemoComponentMap = {
  Daxili: lazy(() => import('./pages/Daxili')),
  RuSehife: lazy(() => import('./pages/RuSehife')),
  KohneUst: lazy(() => import('./pages/KohneQabiq').then((m) => ({ default: m.KohneUst }))),
  KohneAlt: lazy(() => import('./pages/KohneQabiq').then((m) => ({ default: m.KohneAlt }))),
  DemoAlt: lazy(() => import('./components/yeni/DemoAlt')),
  WebsiteBuilderShowcase: lazy(() => import('./pages/demos/website-builder/WebsiteBuilderShowcase')),
  CRMDemo: lazy(() => import('./pages/demos/crm/CRMDemo')),
  AccountingDemo: lazy(() => import('./pages/demos/accounting/AccountingDemo')),
  MarketingAutomationDemo: lazy(() => import('./pages/demos/marketing-automation/MarketingAutomationDemo')),
  AppointmentsProjectDemo: lazy(() => import('./pages/demos/appointments-project/AppointmentsProjectDemo')),
  ERPDemo: lazy(() => import('./pages/demos/erp/ERPDemo')),
  InventoryResourceDemo: lazy(() => import('./pages/demos/inventory-resource/InventoryResourceDemo')),
  ECommerceDemo: lazy(() => import('./pages/demos/ecommerce/ECommerceDemo')),
  AIAutomationDemo: lazy(() => import('./pages/demos/ai-automation/AIAutomationDemo')),
  AnalyticsBIDemo: lazy(() => import('./pages/demos/analytics-bi/AnalyticsBIDemo')),
}

function RouteFallback() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 pt-28">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="w-8 h-8 rounded-full border-2 border-mor border-t-transparent animate-spin" aria-hidden="true" />
        <span className="font-mono text-xs text-boz">yüklənir...</span>
      </div>
    </div>
  )
}

// Yeni dizaynlı səhifələr: köhnə menyu və fon yalnız 404-də (və lokal paneldə) qalıb
// Rusca xüsusi ünvanlar (/ru/crm-sistema…); "/ru" hissəsini yönləndirici özü götürür
const RU_YOL = DIL === 'ru' ? Object.values(RU_CUT).map((x) => x.slice(3)).filter(Boolean) : []
const YENI_DIZAYN = new Set(['/', '/gorduyumuz-isler', '/mexfilik', '/elaqe', '/meslehetler', ...XIDMET_YOLLARI.map((x) => `/${x}`), ...REHBER_MENYU.map((x) => `/${x.slug}`), ...RU_YOL])
const GEIST = 'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&family=Playfair+Display:ital,wght@1,400;1,500&display=swap'

function AppShell({ demos }: { demos: DemoComponentMap }) {
  const location = useLocation()
  const yol = location.pathname.replace(/(.)\/$/, '$1')
  const isCrmDemo = yol.startsWith('/demo') || YENI_DIZAYN.has(yol)
  const isAdminRoute = location.pathname.startsWith('/admin')
  const hidePublicChrome = isCrmDemo || isAdminRoute

  useKartIsigi()

  // Geist yalnız demolara və 404-ə lazımdır; ana səhifə onu yükləmir
  const geist = !YENI_DIZAYN.has(yol)
  useEffect(() => {
    if (!geist || document.querySelector('link[data-geist]')) return
    const l = document.createElement('link')
    l.rel = 'stylesheet'; l.href = GEIST; l.dataset.geist = '1'
    document.head.appendChild(l)
  }, [geist])

  const {
    Daxili,
    RuSehife,
    KohneUst,
    KohneAlt,
    DemoAlt,
    WebsiteBuilderShowcase,
    CRMDemo,
    AccountingDemo,
    MarketingAutomationDemo,
    AppointmentsProjectDemo,
    ERPDemo,
    InventoryResourceDemo,
    ECommerceDemo,
    AIAutomationDemo,
    AnalyticsBIDemo,
  } = demos

  return (
    <div className="flex flex-col min-h-screen bg-tund-qara relative overflow-x-hidden">
      {!isAdminRoute && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] bg-mor text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-mor/20 border border-white/10"
        >
          Əsas məzmuna keç
        </a>
      )}

      {!hidePublicChrome && <Suspense fallback={null}><KohneUst /></Suspense>}

      <main id="main-content" className="flex-grow w-full relative z-10">
        {location.pathname === '/demo/crm' && <h1 className="sr-only">CRM sistemi: canlı demo</h1>}
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Admin Panel (noindex, lazy-loaded) */}
            {AdminPanel && <Route path="/admin" element={<AdminPanel />} />}

            {/* Service Demo Routes */}
            <Route path="/demo/website-builder" element={<WebsiteBuilderShowcase />} />
            <Route path="/demo/crm" element={<CRMDemo />} />
            <Route path="/demo/accounting" element={<AccountingDemo />} />
            <Route path="/demo/marketing-automation" element={<MarketingAutomationDemo />} />
            <Route path="/demo/appointments-project" element={<AppointmentsProjectDemo />} />
            <Route path="/demo/erp" element={<ERPDemo />} />
            <Route path="/demo/inventory-resource" element={<InventoryResourceDemo />} />
            <Route path="/demo/ecommerce" element={<ECommerceDemo />} />
            <Route path="/demo/ai-automation" element={<AIAutomationDemo />} />
            <Route path="/demo/analytics-bi" element={<AnalyticsBIDemo />} />

            {/* Rusca səhifələr; qalan hər şey (xidmət, məsləhət, əlaqə, 404) Daxili-dədir */}
            {RU_YOL.map((r) => <Route key={r} path={r} element={<RuSehife />} />)}
            <Route path="*" element={<Daxili />} />
          </Routes>
        </Suspense>
        {yol.startsWith('/demo/') && <Suspense fallback={null}><DemoAlt slug={yol.slice(6)} /></Suspense>}
      </main>

      {!hidePublicChrome && <Suspense fallback={null}><KohneAlt /></Suspense>}
    </div>
  )
}

export default function App({ demos = clientDemos }: { demos?: DemoComponentMap }) {
  return (
    <SiteDataProvider>
      <AppShell demos={demos} />
    </SiteDataProvider>
  )
}
