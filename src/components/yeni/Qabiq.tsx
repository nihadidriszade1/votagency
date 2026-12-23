import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { REHBER_MENYU, RU_CUT } from '../../data/yollar'
import { saheler, xidmetler, waLink, TELEFON, EMAIL, INSTAGRAM, LINKEDIN, TIKTOK, UNVAN, IS_SAATI } from '../../data/vot'

export const TEL_GOSTER = '070 544 80 01'
export const TEL_URL = `tel:+994${TELEFON.slice(1)}`
import { Fiqur } from './Fiqur'
import '../../yeni.css'

// Yeni dizaynın ortaq qabığı: menyu, footer, sürətli əlaqə düymələri.
// ev = ana səhifədə (keçidlər "#bölmə"), əks halda "/#bölmə".

export function Loqo({ acik = false }: { acik?: boolean }) {
  const herf = acik ? '#FFFFFF' : '#2F3238'
  const alt = acik ? '#B9B3CB' : '#5F6368'
  return (
    <svg width="113" height="47" viewBox="0 0 220 92" role="img" aria-label="VOT Agency">
      <defs>
        <linearGradient id={acik ? 'vy-og2' : 'vy-og'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={acik ? '#7B5CFF' : '#5B2EE5'} /><stop offset="1" stopColor={acik ? '#A77BFF' : '#8A3BE0'} />
        </linearGradient>
      </defs>
      <text x="0" y="62" fontFamily="VLogo, sans-serif" fontWeight="800" fontSize="74" fill={herf} letterSpacing="-2">V</text>
      <circle cx="97" cy="36" r="24" fill="none" stroke={`url(#${acik ? 'vy-og2' : 'vy-og'})`} strokeWidth="13" />
      <circle cx="116" cy="15" r="8" fill="#4FD8E0" />
      {/* O hərfi halqa kimi çəkilib; mətn kimi də oxunsun deyə görünməz hərf */}
      <text x="72" y="62" fontSize="74" fillOpacity="0">O</text>
      <text x="129" y="62" fontFamily="VLogo, sans-serif" fontWeight="800" fontSize="74" fill={herf}>T</text>
      <text x="4" y="88" fontFamily="VLogo, sans-serif" fontWeight="600" fontSize="17" fill={alt} letterSpacing="10.5">AGENCY</text>
    </svg>
  )
}

export function IkonIG() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
}
export function IkonWA() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z" /></svg>
}
export function IkonTel() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
}

const menyu = [
  { href: '#xidmetler', ad: 'Xidmətlər' },
  { href: '#sistemler', ad: 'Sistemlər' },
  { href: '#saheler', ad: 'Sahələr' },
  { href: '#isler', ad: 'SMM işləri' },
  { href: '#komanda', ad: 'Komanda' },
  { href: '#faq', ad: 'Suallar' },
  { href: '#elaqe', ad: 'Əlaqə' },
]


export function YeniNav({ ev = false }: { ev?: boolean }) {
  const [aciq, setAciq] = useState(false)
  const ru = RU_CUT[useLocation().pathname.replace(/(.)\/$/, '$1')] ?? '/ru'
  const k = (h: string) => (ev ? h : `/${h}`)
  return (
    <header className="v-nav">
      <div className="v-wrap">
        <Link to="/" aria-label="VOT Agency, ana səhifə"><Loqo acik /></Link>
        <nav aria-label="Əsas menyu">
          {menyu.map((m) => <a key={m.href} href={k(m.href)}>{m.ad}</a>)}
        </nav>
        <Link className="v-dil" to={ru} lang="ru" hrefLang="ru" aria-label="RU, на русском">RU</Link>
        <a className="v-btn v-btn--p" href={k('#elaqe')}>Demo sifariş et</a>
        <button className="v-menu" aria-expanded={aciq} aria-controls="v-mob" onClick={() => setAciq(!aciq)}>
          {aciq ? 'Bağla' : 'Menyu'}
        </button>
      </div>
      <div className="v-mob" id="v-mob" data-open={aciq}>
        {menyu.map((m) => <a key={m.href} href={k(m.href)} onClick={() => setAciq(false)}>{m.ad}</a>)}
      </div>
    </header>
  )
}

export function YeniFooter({ ev = false }: { ev?: boolean }) {
  const k = (h: string) => (ev ? h : `/${h}`)
  return (
    <footer className="v-foot">
      <div className="v-wrap v-fgrid">
        <div>
          <Loqo acik />
          <p className="v-fdesc">A-dan Z-yə rəqəmsal agentlik: AI avtomatlaşdırma, CRM, ERP, anbar, QR menyu, veb-sayt, SMM və reklam bir komandada.</p>
          <p className="v-fslogan">Visual. Optimization. Targeting.</p>
        </div>
        <nav aria-label="Keçidlər">
          <h3>Keçidlər</h3>
          <a href={k('#xidmetler')}>Xidmətlər</a><a href={k('#sistemler')}>Sistemlər və demolar</a><a href={k('#saheler')}>Sahələr</a>
          <a href={k('#isler')}>SMM işləri</a><a href={k('#komanda')}>Komanda</a><a href={k('#faq')}>Suallar (FAQ)</a><a href={k('#elaqe')}>Əlaqə</a>
          <h3 style={{ marginTop: 20 }}>Sahələr</h3>
          {saheler.filter((x) => x.sehife).map((x) => <Link key={x.sehife} to={x.sehife!}>{x.ad}</Link>)}
        </nav>
        <nav aria-label="Xidmətlər">
          <h3>Xidmətlər</h3>
          {xidmetler.map((x) => <Link key={x.ad} to={x.link}>{x.ad}</Link>)}
          <Link to="/erp-sistemi">ERP sistemi</Link>
          <Link to="/anbar-proqrami">Anbar proqramı</Link>
          <Link to="/qr-menyu">QR menyu</Link>
          <Link to="/onlayn-magaza-hazirlanmasi">Onlayn mağaza</Link>
          <Link to="/rezervasiya-sistemi">Rezervasiya sistemi</Link>
          <Link to="/muhasibatliq-proqrami">Mühasibatlıq proqramı</Link>
          <Link to="/reqemsal-agentlik">Bütün xidmətlər</Link>
          <h3 style={{ marginTop: 20 }}>Məsləhətlər</h3>
          <Link to="/gorduyumuz-isler">Gördüyümüz işlər</Link>
          <Link to="/meslehetler">Bütün məsləhətlər</Link>
          {REHBER_MENYU.map((r) => <Link key={r.slug} to={`/${r.slug}`}>{r.ad}</Link>)}
        </nav>
        <div className="v-fcon">
          <h3>Əlaqə</h3>
          <p><span>Zəng və WhatsApp</span><a href={TEL_URL}>{TEL_GOSTER}</a></p>
          <p><span>E-poçt</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><span>Ünvan</span>{UNVAN}</p>
          <p><span>İş saatı</span>{IS_SAATI}</p>
          <p><span>Bizi izləyin</span><b className="v-fhes"><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a><a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a><a href={TIKTOK} target="_blank" rel="noopener">TikTok</a></b></p>
          <div className="v-sosial">
            <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram: votagency_"><IkonIG /></a>
            <a href={waLink('Salam, VOT!')} target="_blank" rel="noopener" aria-label="WhatsApp"><IkonWA /></a>
          </div>
        </div>
      </div>
      <div className="v-wrap v-falt">
        <span>© {new Date().getFullYear()} VOT Agency. Bütün hüquqlar qorunur. Bakı, Azərbaycan.</span>
        <span><Link to="/elaqe">Rəsmi əlaqə</Link> · <Link to="/mexfilik">Məxfilik</Link> · <Link to="/ru" lang="ru" hrefLang="ru">На русском</Link></span>
      </div>
    </footer>
  )
}

export function YeniFloat() {
  return (
    <div className="v-float" aria-label="Sürətli əlaqə">
      <a href={TEL_URL} aria-label={`Zəng edin: ${TEL_GOSTER}`}><IkonTel /></a>
      <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram"><IkonIG /></a>
      <a className="v-float--wa" href={waLink('Salam, VOT!')} target="_blank" rel="noopener" aria-label="WhatsApp-da yazın"><IkonWA /></a>
    </div>
  )
}

// Hər daxili səhifənin öz personajı (ana səhifədəki ustalar və köməkçilər)
const PERS: Record<string, string> = {
  'smm-xidmeti': 'tovuz', 'video-cekilis': 'pisik', 'reklam-xidmeti': 'tulku', 'seo-xidmeti': 'it', 'veb-sayt-hazirlanmasi': 'qunduz', 'tanitim-videosu': 'pisik', 'crm-sistemi': 'crm', 'ai-avtomatlasdirma': 'ai',
  'erp-sistemi': 'erp', 'anbar-proqrami': 'anbar', 'qr-menyu': 'aspaz', 'restoran-ucun-proqram': 'aspaz', 'otel-ucun-proqram': 'otel', 'klinika-ucun-crm': 'hekim', 'tedris-merkezi-ucun-proqram': 'muellim', 'zavod-ucun-erp': 'muhendis',
  'reqemsal-agentlik': 'ahtapot', 'onlayn-magaza-hazirlanmasi': 'magaza', 'rezervasiya-sistemi': 'novbe', 'muhasibatliq-proqrami': 'muhasib', 'meslehetler': 'tutuqusu', 'bakida-smm-agentliyi-nece-secilir': 'tovuz', 'biznese-crm-lazimdirmi': 'crm', 'biznesi-reqemsallasdirmaq': 'sistem', 'crm-erp-anbar-ferqi': 'erp', 'whatsapp-instagram-catbot-nece-qurulur': 'tutuqusu', 'gorduyumuz-isler': 'buqelemun',
}
export function Personaj({ slug }: { slug: string }) {
  return PERS[slug] ? <div className="v-pers" data-fiqur aria-hidden="true"><Fiqur n={PERS[slug]} /></div> : null
}
