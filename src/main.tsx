import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    {import.meta.env.PROD && !location.pathname.startsWith('/demo') && <Analytics />}
  </StrictMode>
)

// Səhifə build zamanı əvvəlcədən HTML-ə çevrilibsə (scripts/prerender.mjs) — hidrasiya, yoxsa adi render
const root = document.getElementById('root')!
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
