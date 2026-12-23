import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'
import { DIL, PRE, yukle } from './dil'

const app = (
  <StrictMode>
    <BrowserRouter basename={PRE || undefined}>
      <App />
    </BrowserRouter>
    {import.meta.env.PROD && !location.pathname.startsWith('/demo') && <Analytics />}
  </StrictMode>
)

// Səhifə build zamanı əvvəlcədən HTML-ə çevrilibsə (scripts/prerender.mjs) — hidrasiya, yoxsa adi render
const root = document.getElementById('root')!
const basla = () => { if (root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app) }
// Tərcümə lüğəti yalnız /en və /ru səhifələrində yüklənir
if (DIL === 'az') basla()
else {
  document.documentElement.lang = DIL
  ;(DIL === 'en' ? import('virtual:dil/en') : import('virtual:dil/ru')).then((m) => { yukle(m.default); basla() })
}
