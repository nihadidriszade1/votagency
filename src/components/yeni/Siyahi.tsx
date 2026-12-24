import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { DIL, t } from '../../dil'

// A-dan Z-yə bütün xidmətlər: hər sətir öz səhifəsinə aparır
const Q = ['Vizual', 'Sistem və AI', 'Reklam və axtarış'] as const
const S: [string, string, number, string][] = [
  ['Video və Reels', '/video-cekilis', 0, 'Ssenari, çəkiliş, montaj'], ['Tanıtım filmi', '/tanitim-videosu', 0, 'Şirkət və məkan üçün'], ['Loqo və brend', '/loqo-ve-brend-dizayni', 0, 'Tanınan görünüş'], ['UI/UX dizayn', '/ui-ux-dizayn', 0, 'Rahat sayt və tətbiq'],
  ['Veb-sayt', '/veb-sayt-hazirlanmasi', 0, 'Korporativ sayt və landing'], ['Onlayn mağaza', '/onlayn-magaza-hazirlanmasi', 0, 'Kataloq, səbət, ödəniş'], ['QR menyu', '/qr-menyu', 0, 'Kodu oxut, menyu açılsın'], ['Kontent planı', '/kontent-plani', 0, 'Ayın hər günü bəlli'],
  ['AI çatbot', '/ai-avtomatlasdirma', 1, 'Mesajlara gecə də cavab'], ['Zənglərə AI cavabı', '/ai-zeng-cavablandirma', 1, 'Xətt heç vaxt məşğul olmur'], ['Anbar proqramı', '/anbar-proqrami', 1, 'Qalıq hər an görünür'], ['CRM sistemi', '/crm-sistemi', 1, 'Heç bir müraciət itmir'],
  ['ERP sistemi', '/erp-sistemi', 1, 'Bütün şirkət bir ekranda'], ['Fərdi AI proqram', '/ferdi-ai-proqram', 1, 'Yalnız sizin iş üçün'], ['Hesabat paneli', '/demo/analytics-bi', 1, 'Satış rəqəmləri canlı'], ['İnteqrasiya', '/sistem-inteqrasiyasi', 1, 'Proqramlar bir-biri ilə danışır'],
  ['Mühasibatlıq proqramı', '/muhasibatliq-proqrami', 1, 'Gəlir və xərc hər gün'], ['n8n avtomatlaşdırma', '/n8n-avtomatlasdirma', 1, 'Təkrar iş özü görülür'], ['Rezervasiya və növbə', '/rezervasiya-sistemi', 1, 'Müştəri vaxtı özü seçir'],
  ['SMM paketləri', '/smm-xidmeti#paketler', 2, 'Ayda 800 ₼-dan'], ['Şəxsi brend', '/sexsi-brend-paketi', 2, 'Sayları özünüz seçin'], ['Target reklam', '/reklam-xidmeti', 2, 'Instagram, Facebook, Google'], ['SEO optimizasiya', '/seo-xidmeti', 2, 'Google-da tapılmaq'], ['B2A', '/b2a-xidmeti', 2, 'AI köməkçiləri sizi tapsın'],
]
// brauzer və server eyni sıranı versin deyə hərf sırası burada yazılıb (localeCompare fərqlənə bilər)
const HERF = (DIL === 'az' ? 'aäbcçdeəfgğhxıijkqlmnoöprs' : 'abcdefghijklmnopqrs') + 'ştuüvwyzабвгдежзийклмнопрстуфхцчшщъыьэюя'
const kicik = (s: string) => s.replace(/I/g, 'i').replace(/İ/g, 'i').toLowerCase()
const sira = (a: string, b: string) => { const x = kicik(a), y = kicik(b); for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return HERF.indexOf(x[i]) - HERF.indexOf(y[i]); return x.length - y.length }

export function Siyahi() {
  const [q, setQ] = useState(-1)
  const s = useMemo(() => S.map((x) => ({ x, ad: t(x[0]) })).sort((a, b) => sira(a.ad, b.ad)), [])
  let son = ''
  return (
    <div className="l-siy" id="a-z">
      <div className="l-bas"><h3>Bütün xidmətlər, A-dan Z-yə</h3>
        <div role="group" aria-label="Süzgəc"><button aria-pressed={q < 0} onClick={() => setQ(-1)}>Hamısı</button>{Q.map((a, i) => <button key={a} aria-pressed={q === i} onClick={() => setQ(i)}>{a}</button>)}</div></div>
      <ul>{s.filter(({ x }) => q < 0 || x[2] === q).map(({ x, ad }) => { const h = ad[0].toUpperCase(), yeni = h !== son; son = h; const ic = <><i aria-hidden="true" data-xam="1">{yeni ? h : ''}</i><span><b>{x[0]}</b><em>{x[3]}</em></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></>
        return <li key={x[0]}>{x[1].includes('#') ? <a href={x[1]}>{ic}</a> : <Link to={x[1]}>{ic}</Link>}</li> })}</ul>
    </div>
  )
}
