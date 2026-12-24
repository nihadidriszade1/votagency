import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import en from 'virtual:dil/en'
import ru from 'virtual:dil/ru'
import { DIL, PRE, yukle } from './dil'
import App, { type DemoComponentMap } from './App.tsx'

// SSR prerender zamanı demolar sinxron yüklənir ki, hər demo səhifəsi tam HTML-ə çevrilsin
import WebsiteBuilderShowcase from './pages/demos/website-builder/WebsiteBuilderShowcase'
import CRMDemo from './pages/demos/crm/CRMDemo'
import AccountingDemo from './pages/demos/accounting/AccountingDemo'
import MarketingAutomationDemo from './pages/demos/marketing-automation/MarketingAutomationDemo'
import AppointmentsProjectDemo from './pages/demos/appointments-project/AppointmentsProjectDemo'
import ERPDemo from './pages/demos/erp/ERPDemo'
import InventoryResourceDemo from './pages/demos/inventory-resource/InventoryResourceDemo'
import ECommerceDemo from './pages/demos/ecommerce/ECommerceDemo'
import AIAutomationDemo from './pages/demos/ai-automation/AIAutomationDemo'
import AnalyticsBIDemo from './pages/demos/analytics-bi/AnalyticsBIDemo'
import Daxili from './pages/Daxili'
import RuSehife from './pages/RuSehife'
import DemoAlt from './components/yeni/DemoAlt'

export { IZAH_YOLLARI, PAKET_YOLLARI, XIDMET_YOLLARI, REHBER_MENYU, RU_CUT } from './data/yollar'
export { ruSehifeler } from './data/ruSehifeler'
export { seoXidmetler } from './data/seoXidmetler'

if (DIL !== 'az') yukle(DIL === 'en' ? en : ru)
export { t, T, yol } from './dil'
export { HOME_SEO } from './hooks/usePageSeo'

const ssrDemos: DemoComponentMap = {
  Daxili,
  RuSehife,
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
}

// Build zamanı hər səhifəni HTML-ə çevirir (SEO: axtarış botları mətni JavaScript-siz görür)
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter basename={PRE || undefined} location={PRE + (PRE && url === '/' ? '' : url)}>
        <App demos={ssrDemos} />
      </StaticRouter>
    </StrictMode>,
  )
}
export { musteriler, EMAIL } from './data/vot'
export { rehberler } from './data/rehberler'
export { ISLER_SEO } from './data/islerSeo'
export { MESLEHET_SEO } from './data/meslehetSeo'
export { ELAQE_SEO } from './data/elaqeSeo'
export { MEXFILIK_SEO } from './data/mexfilikSeo'
export { smmPaketler, sexsiBrend, qiymetler } from './data/smmPaketler'
export { paketSehifeleri } from './data/paketSehifeleri'
export { izahlar } from './data/izahlar'
export { REY_SEO } from './data/reySeo'
