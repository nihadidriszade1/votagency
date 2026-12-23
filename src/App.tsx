import { Suspense, lazy } from 'react'
import type { ComponentType } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import { SiteDataProvider } from './context/SiteDataContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/SeherHome'
import NotFound from './pages/NotFound'
import XidmetSehifesi from './pages/XidmetSehifesi'
import RehberSehifesi from './pages/RehberSehifesi'
import IslerSehifesi from './pages/IslerSehifesi'
import MeslehetlerSehifesi from './pages/MeslehetlerSehifesi'
import DemoAlt from './components/yeni/DemoAlt'
import ElaqeSehifesi from './pages/ElaqeSehifesi'
import MexfilikSehifesi from './pages/MexfilikSehifesi'
import { seoXidmetler } from './data/seoXidmetler'
import { rehberler } from './data/rehberler'
import FloatingContact from './components/ui/FloatingContact'
import AuroraBackground from './components/ui/AuroraBackground'
import WhaleBackground from './components/ui/WhaleBackground'
import SpiderWeb from './components/ui/SpiderWeb'
import { useKartIsigi } from './hooks/useKartIsigi'

export interface DemoComponentMap {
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
const AdminPanel = import.meta.env.DEV ? lazy(() => import('./pages/admin/AdminPanel')) : NotFound

const clientDemos: DemoComponentMap = {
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

function AppShell({ demos }: { demos: DemoComponentMap }) {
  const location = useLocation()
  const isCrmDemo = location.pathname.startsWith('/demo') || location.pathname === '/' || [...seoXidmetler, ...rehberler, { slug: 'gorduyumuz-isler' }, { slug: 'mexfilik' }, { slug: 'elaqe' }, { slug: 'meslehetler' }].some((x) => location.pathname === `/${x.slug}`)
  const isAdminRoute = location.pathname.startsWith('/admin')
  const hidePublicChrome = isCrmDemo || isAdminRoute

  useKartIsigi()

  const {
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
      {!hidePublicChrome && <AuroraBackground />}
      {!hidePublicChrome && <SpiderWeb />}
      {!hidePublicChrome && <WhaleBackground />}
      {!hidePublicChrome && <div id="scroll-progress-bar" aria-hidden="true" />}

      {!isAdminRoute && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] bg-mor text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-mor/20 border border-white/10"
        >
          Əsas məzmuna keç
        </a>
      )}

      {!hidePublicChrome && <Navbar />}

      <main id="main-content" className="flex-grow w-full relative z-10">
        {location.pathname === '/demo/crm' && <h1 className="sr-only">CRM sistemi: canlı demo</h1>}
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Admin Panel (noindex, lazy-loaded) */}
            <Route path="/admin" element={<AdminPanel />} />

            {/* Axtarış üçün xidmət səhifələri (SEO) */}
            {seoXidmetler.map((x) => (
              <Route key={x.slug} path={`/${x.slug}`} element={<XidmetSehifesi x={x} />} />
            ))}

            {/* Suallara cavab səhifələri və görülən işlər */}
            {rehberler.map((r) => (
              <Route key={r.slug} path={`/${r.slug}`} element={<RehberSehifesi r={r} />} />
            ))}
            <Route path="/gorduyumuz-isler" element={<IslerSehifesi />} />
            <Route path="/meslehetler" element={<MeslehetlerSehifesi />} />
            <Route path="/elaqe" element={<ElaqeSehifesi />} />
            <Route path="/mexfilik" element={<MexfilikSehifesi />} />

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

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        {location.pathname.startsWith('/demo/') && <DemoAlt slug={location.pathname.slice(6).replace(/\/$/, '')} />}
      </main>

      {!hidePublicChrome && <Footer />}
      {!hidePublicChrome && <FloatingContact />}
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
