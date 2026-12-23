import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouse, ReactNode } from 'react'
import { Link } from 'react-router'
import '../seher.css'
import { MuracietFormu } from '../components/yeni/MuracietFormu'
import { Karusel } from '../components/yeni/Karusel'
import { Fiqur } from '../components/yeni/Fiqur'
import { seherQur } from '../lib/seherGL'
import { Menyu } from '../components/yeni/Menyu'
import { YeniFooter, YeniFloat, TEL_GOSTER, TEL_URL } from '../components/yeni/Qabiq'
import { numuneler } from '../data/numuneler'
import { DIL, ld, t as ter } from '../dil'
import { SOZ } from '../data/beledciSoz'
import { usePageSeo } from '../hooks/usePageSeo'
import { useSiteData } from '../context/SiteDataContext'
import {
  sistemler, aiHeller, saheler, evezEdir, musteriler, elaveMusteriler, saytlar,
  reyler, komanda, proses, xidmetler, kateqoriyalar, waLink, EMAIL, UNVAN,
} from '../data/vot'

// Ana səhifənin "VOT şəhəri" prototipi. Bütün məlumat data/vot.ts-dən gəlir; burada yalnız düzülüş və yer adları var.
const S = (n: string) => `/seher/${n}.webp`
const SB = ['crm', 'erp', 'anbar', 'muhasib', 'novbe', 'catbot', 'magaza', 'marketinq', 'analitika', 'sayt']
const HB = ['muhendis', 'hekim', 'otel', 'aspaz', 'muellim', 'seher']
const xid = (e: string) => xidmetler.find((x) => x.etiket === e)!
// Formu istənilən yerdən açır; JavaScript yoxdursa link səhifənin sonundakı forma aparır
const demoAc = (e: ReactMouse) => { const d = document.querySelector<HTMLDialogElement>('#s-demo'); if (d?.showModal) { e.preventDefault(); d.showModal(); d.querySelector<HTMLInputElement>('input[autocomplete=name]')?.focus() } }

const rayonlar = [
  { h: 'V', ad: 'Vizual', izah: 'Çəkirik, montaj edirik, dizayn qururuq.', yer: '#xidmetler', x: 0.255, y: 0.46 },
  { h: 'O', ad: 'Optimizasiya', izah: 'İşinizi CRM, ERP və AI ilə sistemə salırıq.', yer: '#optimizasiya', x: 0.52, y: 0.43 },
  { h: 'T', ad: 'Targetinq', izah: 'Doğru müştərini tapıb gətiririk.', yer: '#targetinq', x: 0.76, y: 0.45 },
]
const nisanlar = [
  { r: 0, x: 0.2, y: 0.36, ad: 'Video və Reels', to: '/video-cekilis' },
  { r: 0, x: 0.292, y: 0.3, ad: 'SMM', to: '/smm-xidmeti' },
  { r: 0, x: 0.35, y: 0.49, ad: 'Tanıtım videosu', to: '/tanitim-videosu' },
  { r: 1, x: 0.437, y: 0.238, ad: 'ERP', to: '/erp-sistemi' },
  { r: 1, x: 0.565, y: 0.41, ad: 'AI çatbot', to: '/ai-avtomatlasdirma' },
  { r: 1, x: 0.5135, y: 0.25, ad: 'CRM', to: '/crm-sistemi' },
  { r: 1, x: 0.5628, y: 0.266, ad: 'Dashboard', to: '/demo/analytics-bi' },
  { r: 2, x: 0.66, y: 0.44, ad: 'Target reklam', to: '/reklam-xidmeti' },
  { r: 2, x: 0.755, y: 0.3, ad: 'SEO', to: '/seo-xidmeti' },
  { r: 2, x: 0.795, y: 0.43, ad: 'Analitika', to: '/demo/analytics-bi' },
]

// Canlı səhnə brauzer boşalanda qurulur ki, səhifə açılanda telefon donmasın
const bosda = (f: () => void) => { if ('requestIdleCallback' in window) requestIdleCallback(f, { timeout: 1500 }); else setTimeout(f, 200) }
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const yum = (t: number) => t * t * (3 - 2 * t)
const ara = (p: number, a: number, b: number) => yum(clamp((p - a) / (b - a)))

function Seher({ gunduz = false, usaq }: { gunduz?: boolean; usaq?: ReactNode }) {
  return (
    <>
      <picture><source media="(max-width: 760px)" type="image/avif" srcSet="/seher/gece-m.avif" /><source media="(max-width: 760px)" srcSet={S('gece-m')} /><source type="image/avif" srcSet="/seher/gece.avif" /><img className="s-ada-g" src={S('gece')} alt="VOT şəhəri: bənövşəyi Vizual, firuzəyi Optimizasiya və narıncı Targetinq rayonları" width="3000" height="1688" fetchPriority={gunduz ? 'auto' : 'high'} loading={gunduz ? 'lazy' : 'eager'} /></picture>
      {gunduz && <picture><source media="(max-width: 760px)" srcSet={S('gunduz-m')} /><img className="s-ada-d" src={S('gunduz')} alt="" width="3000" height="1688" loading="lazy" /></picture>}
      {usaq}
    </>
  )
}

/* Giriş: işıq yolla axıb şəhəri oyadır; kamera V, O, T rayonlarını gəzir, sonda şəhər VOT yazır */
const DURAQ = [0.27, 0.51, 0.73, 0.97]
function Giris() {
  const kok = useRef<HTMLElement>(null)
  const dunya = useRef<HTMLDivElement>(null)
  const tuval = useRef<HTMLCanvasElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const get = (i: number) => { const el = kok.current!; window.scrollTo({ top: el.offsetTop + DURAQ[i] * (el.offsetHeight - window.innerHeight), behavior: 'smooth' }) }
  useEffect(() => {
    const el = kok.current!, d = dunya.current!, cv = tuval.current!, v = film.current!
    const sakit = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mob0 = document.documentElement.clientWidth < 760
    let raf = 0, oldu = false, gorunur = true, sehne: Awaited<ReturnType<typeof seherQur>> = null
    let pc = -1, son = 0, bas = 0, agir = 0, dpr = Math.min(window.devicePixelRatio || 1, 2)
    const enAz = Math.min(window.devicePixelRatio || 1, 1.5) // keyfiyyət heç vaxt bundan aşağı düşmür
    const si = { x: 0, y: 0, hx: 0, hy: 0, px: 0, py: 0, var: 0, k: 0 }, hov = [0, 0, 0]
    let uz = -1, kam = { ox: 0, oy: 0, W: 1, H: 1 }
    const rayon = (x: number, y: number) => { const wx = (x - kam.ox) / kam.W, wy = (y - kam.oy) / kam.H; return wx > 0.08 && wx < 0.92 && wy > 0.26 && wy < 0.8 ? (wx < 0.39 ? 0 : wx < 0.63 ? 1 : 2) : -1 }
    const ciz = (now: number) => {
      raf = 0
      const xam = (now - son) / 1000 || 0.016, dt = Math.min(0.05, xam); son = now
      const vw = document.documentElement.clientWidth, vh = cv.clientHeight || window.innerHeight, mob = vw < 760
      const r = el.getBoundingClientRect(), hedef = clamp(-r.top / (el.offsetHeight - vh))
      pc = pc < 0 || sakit ? hedef : pc + (hedef - pc) * (1 - Math.exp(-dt * 7))
      if (Math.abs(hedef - pc) < 0.0002) pc = hedef
      const p = pc, W = mob ? vw * 1.75 : Math.min(vw * 1.04, vh * 1.78), H = W * 0.5627, z = mob ? 1.95 : 1.75
      const sf = mob ? 0.62 : 0.88
      const k = [
        { x: 0.5, y: 0.47, s: 1, sx: 0.5, sy: mob ? 0.8 : vh < 740 ? 0.9 : 0.8 },
        { x: 0.25, y: 0.46, s: z, sx: mob ? 0.5 : 0.66, sy: mob ? 0.72 : 0.72 },
        { x: 0.5, y: 0.45, s: z, sx: mob ? 0.5 : 0.68, sy: mob ? 0.72 : 0.73 },
        { x: 0.765, y: 0.46, s: z, sx: mob ? 0.5 : 0.35, sy: mob ? 0.72 : 0.72 },
        { x: 0.5, y: 0.47, s: sf, sx: 0.5, sy: mob ? 0.56 : 0.62 },
      ]
      const t = ara(p, 0.03, 0.22) + ara(p, 0.33, 0.46) + ara(p, 0.56, 0.68) + ara(p, 0.79, 0.93)
      const i = Math.min(3, Math.floor(t)), f = t - i, a = k[i], b = k[i + 1]
      const m = (n: 'x' | 'y' | 'sx' | 'sy') => a[n] + (b[n] - a[n]) * f
      const gir = sakit ? 1 : clamp((now - bas) / 3200), guc = sehne ? (sakit ? 2 : yum(gir) * 1.25 + clamp((now - bas - 3200) / 900) * 0.4) : 0
      const s = Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * f) * (i === 1 || i === 2 ? 1 - 0.17 * Math.sin(Math.PI * f) : 1) * (1 + 0.1 * Math.pow(1 - gir, 3))
      kam = { ox: m('sx') * vw - m('x') * W * s, oy: m('sy') * vh - m('y') * H * s, W: W * s, H: H * s }
      d.style.width = `${W * z}px`
      d.style.transform = `translate3d(${kam.ox}px, ${kam.oy}px, 0) scale(${s / z})`
      el.style.setProperty('--ters', String(z / s))
      el.style.setProperty('--giris', String(1 - ara(p, 0.01, 0.09)))
      const g = [ara(p, 0.13, 0.21) * (1 - ara(p, 0.33, 0.39)), ara(p, 0.4, 0.46) * (1 - ara(p, 0.56, 0.62)), ara(p, 0.62, 0.68) * (1 - ara(p, 0.79, 0.85))]
      const fin = ara(p, 0.83, 0.94)
      g.forEach((q, n) => el.style.setProperty(`--r${n}`, String(q)))
      el.style.setProperty('--son', String(fin)); el.style.setProperty('--xett', String(clamp((p - 0.03) / 0.7)))
      el.dataset.r = p < 0.08 ? '-1' : fin > 0.5 ? '3' : String(g.findIndex((q) => q > 0.5))
      if (p >= 0.08 && uz >= 0) { uz = -1; el.dataset.uz = '-1' }
      if (sehne) {
        const y = 1 - Math.exp(-dt * 5), tt = now / 1000
        const mx = si.var ? si.x : mob ? Math.sin(tt * 0.5) * 0.7 : 0, my = si.var ? si.y : mob ? Math.cos(tt * 0.4) * 0.5 : 0
        si.hx += (mx - si.hx) * y; si.hy += (my - si.hy) * y; si.k += ((si.var && !mob ? 1 : 0) - si.k) * y
        hov.forEach((q, n) => { hov[n] = q + ((n === uz && p < 0.08 ? 1 : 0) - q) * y })
        const lift = [ara(p, 0.1, 0.24) * (1 - ara(p, 0.34, 0.42)), ara(p, 0.38, 0.48) * (1 - ara(p, 0.57, 0.65)), ara(p, 0.6, 0.7) * (1 - ara(p, 0.8, 0.86))]
        const fx = Math.max(0.02, 1 / s)
        sehne.ciz({ ...kam, s: lift as [number, number, number], h: hov as [number, number, number], f: fin, g: 1 - ara(p, 0.01, 0.09), par: [(-si.hx * 0.016 + (m('x') - 0.5) * 0.024) * fx, (-si.hy * 0.012) * fx], bax: [si.hx, si.hy], sican: [si.px, si.py, si.k], guc, t: sakit ? 4 : tt }, dpr)
        if (!el.dataset.gl) el.dataset.gl = '1'
        // yalnız həqiqətən zəif cihazda (ardıcıl 20 kadr/san-dən az) bir pillə azalt; 30 kadrlıq enerji qənaəti sayılmır
        if (xam > 0.05 && xam < 0.4) { if (++agir > 90 && dpr > enAz) { dpr = Math.max(enAz, dpr * 0.85); agir = 0 } } else agir = Math.max(0, agir - 2)
      }
      if (gorunur && !oldu && !(sakit && pc === hedef)) raf = requestAnimationFrame(ciz)
    }
    const iste = () => { if (!raf && !oldu) raf = requestAnimationFrame(ciz) }
    const sican = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const r = cv.getBoundingClientRect(); si.px = e.clientX - r.left; si.py = e.clientY - r.top
      si.x = (si.px / r.width) * 2 - 1; si.y = (si.py / r.height) * 2 - 1; si.var = 1
      const yuxari = (e.target as HTMLElement).closest('a,button')
      uz = pc < 0.08 && !yuxari ? rayon(si.px, si.py) : -1
      el.dataset.uz = String(uz)
      el.style.setProperty('--ix', `${si.px}px`); el.style.setProperty('--iy', `${si.py}px`)
    }
    const cix = () => { si.var = 0; uz = -1; el.dataset.uz = '-1' }
    const bas_ = (e: MouseEvent) => { if (pc > 0.08 || (e.target as HTMLElement).closest('a,button')) return; const r = cv.getBoundingClientRect(), n = rayon(e.clientX - r.left, e.clientY - r.top); if (n >= 0) get(n) }
    const io = new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur) { iste(); if (!sakit && v.src) v.play().catch(() => {}) } else v.pause() })
    io.observe(el); iste()
    const itdi = (e: Event) => { e.preventDefault(); sehne = null; delete el.dataset.gl }
    cv.addEventListener('webglcontextlost', itdi)
    const sebeke = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string; downlink?: number } }).connection
    const zeif = !!sebeke && (sebeke.saveData || /2g|3g/.test(sebeke.effectiveType ?? '') || (sebeke.downlink ?? 10) < 1.5)
    const basla = () => seherQur(cv, mob0, v, () => oldu).then((x) => { if (oldu) { x?.sil(); return } sehne = x; if (x) { bas = performance.now(); if (!zeif && !sakit) { v.src = '/seher/ekranlar.mp4'; if (gorunur) v.play().catch(() => {}) } } iste() }).catch(() => {})
    const hazirda = () => { if (!oldu && !sebeke?.saveData) bosda(basla) }
    if (document.readyState === 'complete') hazirda(); else window.addEventListener('load', hazirda, { once: true })
    window.addEventListener('scroll', iste, { passive: true }); window.addEventListener('resize', iste)
    el.addEventListener('pointermove', sican); el.addEventListener('pointerleave', cix); el.addEventListener('click', bas_)
    return () => { oldu = true; cancelAnimationFrame(raf); io.disconnect(); cv.removeEventListener('webglcontextlost', itdi); window.removeEventListener('scroll', iste); window.removeEventListener('resize', iste); el.removeEventListener('pointermove', sican); el.removeEventListener('pointerleave', cix); el.removeEventListener('click', bas_) }
  }, [])
  return (
    <section className="s-giris" ref={kok} data-r="-1" data-uz="-1">
      <div className="s-sehne">
        <canvas className="s-tuval" ref={tuval} aria-hidden="true" />
        <video ref={film} className="s-film" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <div className="s-dunya" ref={dunya}>
          <Seher usaq={nisanlar.map((n, i) => <Link key={n.ad} to={n.to} className={`s-nisan s-c${n.r}`} data-r={n.r} data-ad={n.ad} style={{ left: `${n.x * 100}%`, top: `${n.y * 100}%`, transitionDelay: `${(i % 3) * 90}ms` }}><span>{n.ad}</span></Link>)} />
        </div>
        <div className="s-bas">
          <h1><small>Bakıda A-dan Z-yə rəqəmsal agentlik</small> Siz yatanda <em>biznesiniz işləsin.</em></h1>
          <Saat />
          <p>AI avtomatlaşdırma, CRM, ERP, QR menyu, veb-sayt və SMM. Hamısını bir komanda qurur, öyrədir və dəstək verir.</p>
          <div className="s-cta">
            <a className="s-btn s-btn--p" href="#elaqe" onClick={demoAc}>Pulsuz demo sifariş et</a>
            <a className="s-btn" href={waLink('Salam, VOT! Sistemləriniz haqqında məlumat almaq istəyirəm.')} target="_blank" rel="noopener">WhatsApp-da yazın</a>
          </div>
        </div>
        {rayonlar.map((r, i) => (
          <div className={`s-rayon s-c${i}`} data-i={i} key={r.h} style={{ '--q': `var(--r${i}, 0)` } as CSSProperties}>
            <h2>{r.ad}</h2>
            <p>{r.izah}</p>
            <a href={r.yer}>Rayona gir</a>
          </div>
        ))}
        <div className="s-son"><h2>Biznesinizi bir sistemdən idarə edin.</h2></div>
        <div className="s-imlec" aria-hidden="true">{rayonlar.map((r, i) => <span key={r.h} className={`s-c${i}`} data-i={i}>{r.ad}</span>)}</div>
        <nav className="s-metro" aria-label="Rayonlar">
          <i aria-hidden="true" />
          {rayonlar.map((r, i) => <button key={r.h} className={`s-c${i}`} data-i={i} aria-label={`${r.ad} rayonuna keç`} onClick={() => get(i)}>{r.h}</button>)}
          <a href="#xidmetler">Turu keç</a>
        </nav>
      </div>
    </section>
  )
}

// Gecə şəhərində nə baş verir: saat irəliləyir, iş gedir
const GECE = [['03:00', 'AI çatbot müştəriyə cavab verir'], ['04:20', 'Onlayn mağaza sifariş qəbul edir'], ['05:45', 'Reklam yeni müştəri axtarır'], ['07:00', 'Hesabat artıq hazırdır. Sabahınız xeyir']]
function Saat() {
  const [n, setN] = useState(0)
  useEffect(() => { const t = setInterval(() => setN((x) => (x + 1) % GECE.length), 2800); return () => clearInterval(t) }, [])
  return <div className="s-saat">{GECE.map(([s, m], i) => <span key={s} data-on={i === n} aria-hidden={i !== n}><time>{s}</time>{m}</span>)}</div>
}

function Yol({ i }: { i: number }) {
  return <div className={`s-yol s-c${i}`} aria-hidden="true"><b>{rayonlar[i].h}</b><i /></div>
}

/* Bütün xidmətlər: hər işin öz ustası var */
type Usta = { f: string; ad: string; soz: string; izah: string; link?: [string, string][]; o: string; r: string }
const USTA: Usta[] = [
  { f: 'qunduz', ad: 'Sayt', soz: 'Taxta-taxta yığır, bir mismar da artıq vurmur.', izah: xid('Sayt').izah, link: [[xid('Sayt').link, xid('Sayt').ad]], o: 'a', r: 'n' },
  { f: 'ai', ad: 'AI sistemlər', soz: 'Düşünən işi ona verin.', izah: xid('AI').izah, link: [[xid('AI').link, xid('AI').ad]], o: 'b', r: 'v' },
  { f: 'tutuqusu', ad: 'Bot', soz: 'Gecə saat 3-də də danışır.', izah: 'WhatsApp, Instagram və saytda müştəriyə 7/24 cavab verən çatbot.', link: [['/demo/ai-automation', 'Botla danışın']], o: 'c', r: 'k' },
  { f: 'ahtapot', ad: 'Rəqəmsal sistemlər', soz: 'Səkkiz qolu var, səkkiz işi bir yerdən görür.', izah: xid('CRM').izah, link: [[xid('CRM').link, 'CRM sistemi'], ['/erp-sistemi', 'ERP sistemi']], o: 'd', r: 'o' },
  { f: 'tovuz', ad: 'SMM', soz: 'Özünü göstərməyi bilir. Sizi də göstərər.', izah: xid('SMM').izah, link: [[xid('SMM').link, xid('SMM').ad]], o: 'e', r: 'k' },
  { f: 'pisik', ad: 'Video', soz: 'Doqquz canının hamısı çəkilişdədir.', izah: `${xid('Reels').izah} ${xid('Tanıtım').izah}`, link: [[xid('Reels').link, 'Video və Reels'], [xid('Tanıtım').link, 'Tanıtım videosu']], o: 'f', r: 'v' },
  { f: 'tulku', ad: 'Target reklam', soz: 'Hamıya yox, lazım olana atır.', izah: xid('Reklam').izah, link: [[xid('Reklam').link, xid('Reklam').ad]], o: 'g', r: 'o' },
  { f: 'it', ad: 'SEO', soz: 'Müştərinin izini Google-da tapır.', izah: xid('SEO').izah, link: [[xid('SEO').link, xid('SEO').ad]], o: 'h', r: 'v' },
  { f: 'buqelemun', ad: 'Dizayn', soz: 'Brendinizin rənginə girir.', izah: 'Loqo, brend üslubu, sosial media vizualları, sayt və tətbiq dizaynı.', o: 'i', r: 'k' },
  { f: 'b2a', ad: 'B2A', soz: 'Sizin AI müştərinin AI-si ilə danışır.', izah: 'Biznesinizi AI köməkçilərinin tapıb sifariş verə biləcəyi hala gətiririk.', o: 'j', r: 'n' },
]
type Elifba = [string, [string, string][]][]
const E_AZ: Elifba = [
  ['A', [['AI agentlər', '/ai-avtomatlasdirma'], ['Anbar', '/anbar-proqrami']]], ['B', [['Bot', '/demo/ai-automation'], ['B2A', '']]], ['C', [['CRM', '/crm-sistemi']]], ['Ç', [['Çəkiliş', '/video-cekilis']]],
  ['D', [['Dizayn', ''], ['Dashboard', '/demo/analytics-bi']]], ['E', [['ERP', '/erp-sistemi'], ['E-ticarət', '/demo/ecommerce']]], ['F', [['Fərdi AI proqram', '#sistemler']]], ['G', [['Google reklamı', '/reklam-xidmeti']]],
  ['H', [['Hesabat paneli', '/demo/analytics-bi']]], ['İ', [['İnteqrasiya', '#sistemler']]], ['K', [['Kontent planı', '/smm-xidmeti']]], ['L', [['Landing', '/veb-sayt-hazirlanmasi'], ['Loqo', '']]],
  ['M', [['Mühasibatlıq', '/demo/accounting'], ['Montaj', '/video-cekilis']]], ['N', [['Növbə sistemi', '/demo/appointments-project'], ['n8n', '/ai-avtomatlasdirma']]], ['O', [['Onlayn mağaza', '/demo/ecommerce']]], ['Q', [['QR menyu', '/qr-menyu']]],
  ['R', [['Reels', '/video-cekilis'], ['Rezervasiya', '/demo/appointments-project']]], ['S', [['SMM', '/smm-xidmeti'], ['SEO', '/seo-xidmeti'], ['Ssenari', '/video-cekilis']]], ['T', [['Target', '/reklam-xidmeti'], ['Tanıtım filmi', '/tanitim-videosu']]], ['U', [['UI/UX', '']]], ['V', [['Veb-sayt', '/veb-sayt-hazirlanmasi']]], ['Z', [['Zənglərə AI cavabı', '#sistemler']]],
]
const E_EN: Elifba = [
  ['A', [['AI agents', '/ai-avtomatlasdirma'], ['Accounting', '/muhasibatliq-proqrami']]], ['B', [['Bot', '/ai-avtomatlasdirma'], ['Booking', '/rezervasiya-sistemi'], ['B2A', '']]], ['C', [['CRM', '/crm-sistemi'], ['Custom AI', '#sistemler'], ['Content plan', '/smm-xidmeti']]],
  ['D', [['Design', ''], ['Dashboard', '/demo/analytics-bi']]], ['E', [['ERP', '/erp-sistemi'], ['E-commerce', '/onlayn-magaza-hazirlanmasi'], ['Editing', '/video-cekilis']]], ['F', [['Filming', '/video-cekilis']]], ['G', [['Google Ads', '/reklam-xidmeti']]],
  ['I', [['Integration', '#sistemler']]], ['L', [['Landing page', '/veb-sayt-hazirlanmasi'], ['Logo', '']]], ['M', [['Marketing', '/smm-xidmeti']]], ['N', [['n8n', '/ai-avtomatlasdirma']]], ['O', [['Online store', '/onlayn-magaza-hazirlanmasi']]],
  ['P', [['Promo film', '/tanitim-videosu'], ['Phone AI', '#sistemler']]], ['Q', [['QR menu', '/qr-menyu'], ['Queue system', '/rezervasiya-sistemi']]], ['R', [['Reels', '/video-cekilis'], ['Reports', '/demo/analytics-bi']]], ['S', [['SMM', '/smm-xidmeti'], ['SEO', '/seo-xidmeti'], ['Script', '/video-cekilis']]],
  ['T', [['Targeting', '/reklam-xidmeti']]], ['U', [['UI/UX', '']]], ['V', [['Video', '/video-cekilis']]], ['W', [['Website', '/veb-sayt-hazirlanmasi'], ['Warehouse', '/anbar-proqrami']]],
]
const E_RU: Elifba = [
  ['А', [['Автоматизация', '/ai-avtomatlasdirma'], ['Аналитика', '/demo/analytics-bi']]], ['Б', [['Бот', '/ai-avtomatlasdirma'], ['Бронирование', '/rezervasiya-sistemi'], ['Бухгалтерия', '/muhasibatliq-proqrami']]], ['В', [['Видео', '/video-cekilis'], ['Веб-сайт', '/veb-sayt-hazirlanmasi']]],
  ['Д', [['Дизайн', ''], ['Дашборд', '/demo/analytics-bi']]], ['З', [['Звонки с AI', '#sistemler']]], ['И', [['Интернет-магазин', '/onlayn-magaza-hazirlanmasi'], ['Интеграция', '#sistemler']]], ['К', [['Контент-план', '/smm-xidmeti'], ['Клиенты и CRM', '/crm-sistemi']]],
  ['Л', [['Лендинг', '/veb-sayt-hazirlanmasi'], ['Логотип', '']]], ['М', [['Монтаж', '/video-cekilis'], ['Меню по QR', '/qr-menyu']]], ['О', [['Отчёты', '/demo/analytics-bi'], ['Очередь', '/rezervasiya-sistemi']]], ['П', [['Промо-фильм', '/tanitim-videosu'], ['Продвижение SEO', '/seo-xidmeti']]],
  ['Р', [['Reels', '/video-cekilis'], ['Реклама в Google', '/reklam-xidmeti']]], ['С', [['SMM', '/smm-xidmeti'], ['Склад', '/anbar-proqrami'], ['Съёмка', '/video-cekilis'], ['Сценарий', '/video-cekilis']]], ['Т', [['Таргет', '/reklam-xidmeti']]], ['У', [['Учёт и ERP', '/erp-sistemi']]], ['Ч', [['Чат-бот', '/ai-avtomatlasdirma']]], ['Э', [['E-commerce', '/onlayn-magaza-hazirlanmasi']]],
]
const ELIFBA = DIL === 'en' ? E_EN : DIL === 'ru' ? E_RU : E_AZ
const sorusLink = (ad: string) => waLink(`Salam, VOT! ${ad} haqqında məlumat almaq istəyirəm.`)
function Kecid({ to, ad, children }: { to: string; ad: string; children: ReactNode }) {
  return !to ? <a href={sorusLink(ad)} target="_blank" rel="noopener">{children}</a> : to.startsWith('#') ? <a href={to}>{children}</a> : <Link to={to}>{children}</Link>
}
function Ustalar() {
  return (
    <>
      <div className="s-bolme-bas"><h2>A-dan Z-yə hər rəqəmsal iş bizdədir.</h2><div><p>Hər işin öz ustası var. Sizə hansı lazımdır?</p></div></div>
      <div className="s-usta">
        {USTA.map((u, i) => (
          <article key={u.ad} data-o={u.o} data-r={u.r} data-fiqur data-gel style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
            <div className="s-usta-m"><h3>{u.ad}</h3><p className="s-soz">{u.soz}</p><p className="s-izah">{u.izah}</p>
              <div>{(u.link ?? [['', 'WhatsApp-da soruşun']] as [string, string][]).map(([to, ad]) => <Kecid key={ad} to={to} ad={u.ad}>{ad} <i aria-hidden="true">→</i></Kecid>)}</div></div>
            <Fiqur n={u.f} />
          </article>
        ))}
      </div>
      <div className="s-elifba"><h3 className="v-sr-only">Xidmətlərin əlifbası</h3>
        <ul>{ELIFBA.map(([h, s], i) => <li key={h} className={`s-c${i % 3}`}><b aria-hidden="true">{h}</b><span>{s.map(([ad, to]) => <Kecid key={ad} to={to} ad={ad}>{ad}</Kecid>)}</span></li>)}</ul>
      </div>
    </>
  )
}

/* Video işləri: lunapark karuseli */
function Kino() {
  return (
    <div className="s-kino" id="isler">
      <div className="s-bolme-bas">
        <h2>SMM və video: çəkirik, montaj edirik, reklama veririk.</h2>
        <div>
          <p>Ssenari, çəkiliş və montaj öz komandamızdadır. Karuseli fırladın, səsli izləmək üçün videoya toxunun.</p>
          <a className="s-kecid" href={waLink('Salam, VOT! SMM və çəkiliş paketləri haqqında məlumat istəyirəm.')} target="_blank" rel="noopener">SMM paketlərini soruşun</a>
        </div>
      </div>
      <Karusel />
    </div>
  )
}

/* İş masası: 10 sistemin canlı demosu səhifədən çıxmadan açılır */
function Sistemler() {
  const [n, setN] = useState(0)
  const [isle, setIsle] = useState(false)
  const [en, setEn] = useState(800)
  const ekr = useRef<HTMLDivElement>(null)
  useEffect(() => { const o = new ResizeObserver(([e]) => setEn(e.contentRect.width)); o.observe(ekr.current!); return () => o.disconnect() }, [])
  const x0 = sistemler[n], sec = (i: number) => { setN(i); setIsle(false) }
  return (
    <div className="s-sist" id="sistemler">
      <div className="s-bolme-bas">
        <h2>Rəqəmsal biznes həllərimiz</h2>
        <div><p>10 sistem, hər birinin canlı demosu var. Girin, düymələri basın, özünüz yoxlayın: heç nə pozulmur.</p>{DIL !== 'az' && <p className="s-demodil">{DIL === 'en' ? 'The demo screens are in Azerbaijani.' : 'Экраны демо на азербайджанском языке.'}</p>}</div>
      </div>
      <div className="s-masa">
        <div className="s-masa-m">
          {sistemler.map((x, i) => (
            <article key={x.ad} hidden={i !== n}>
              <span className="s-qisa">{x.qisa}</span>
              <h3>{x.ad}</h3>
              <p>{x.nedir}</p>
              <ul>{x.bacarir.map((b) => <li key={b}>{b}</li>)}</ul>
              <p className="s-kime"><b>Kimə uyğundur</b> {x.kime}</p>
              <Link className="s-btn s-btn--o" to={x.demo}>Canlı demoya bax</Link>
            </article>
          ))}
        </div>
        <div className="s-komp" data-fiqur>
          <div className="s-pen">
            <div className="s-pen-b"><i /><i /><i /><span>{x0.ad}</span>{isle && <button onClick={() => setIsle(false)}>Bağla</button>}</div>
            <div className="s-pen-e" ref={ekr}>
              {isle
                ? <iframe key={x0.demo} src={x0.demo} title={`${x0.ad} canlı demo`} style={{ width: 1280, height: 800, transform: `scale(${en / 1280})` }} />
                : <button key={x0.demo} onClick={() => setIsle(true)} aria-label={`${x0.ad} demosunu burada işə sal`}><img src={x0.sekil} alt="" loading="lazy" /><span className="s-btn s-btn--p">Burada işə sal</span></button>}
            </div>
          </div>
          <div className="s-komp-r" key={SB[n]}><Fiqur n={SB[n]} /></div>
        </div>
      </div>
      <div className="s-dok">
        {kateqoriyalar.filter((k) => k.k !== 'hamisi').map((k) => (
          <div key={k.k} role="group" aria-label={k.ad} style={{ flexGrow: sistemler.filter((x) => x.k === k.k).length }}><p>{k.ad}</p>
            <div>{sistemler.map((x, i) => ({ x, i })).filter(({ x }) => x.k === k.k).map(({ x, i }) => <button key={x.ad} aria-pressed={i === n} onClick={() => sec(i)}><Fiqur n={SB[i]} /><span>{x.ad.replace('avtomatlaşdırma', 'avtomat\u00adlaşdırma')}</span></button>)}</div></div>
        ))}
      </div>
      <div className="s-ferdi">
        <div><h3>Fərdi AI həlləri</h3><p>Hazır demosu olmayan, biznesinizə görə sıfırdan qurulanlar.</p></div>
        <ul>{aiHeller.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
    </div>
  )
}

function Saytlar() {
  return (
    <div className="s-saytlar" id="saytlar">
      <div className="s-bolme-bas"><h2>Yığdığımız saytlar</h2><div><p>Açın, gəzin, öz gözünüzlə baxın.</p><Link className="s-kecid" to="/gorduyumuz-isler">Bütün işlər</Link></div></div>
      <ul>
        {saytlar.map((s, i) => {
          const ic = <><span className="s-br"><i /><i /><i /></span><img src={s.sekil} alt={`${s.ad} saytının görünüşü`} loading="lazy" width="960" height="600" /></>
          return <li key={s.ad} data-gel style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
            {s.url ? <a href={s.url} target="_blank" rel="noopener">{ic}<b>{s.ad}<em aria-hidden="true">↗</em></b></a> : <div>{ic}<b>{s.ad}</b></div>}
            <p>{s.ne}</p>
          </li>
        })}
      </ul>
    </div>
  )
}

/* Gecə 03:00: eyni otaq, iki həyat. Xətti sürüşdürəndə fərq görünür */
function Evez() {
  const [f, setF] = useState(50)
  const kok = useRef<HTMLDivElement>(null)
  const toxundu = useRef(false)
  useEffect(() => {
    // ilk görünəndə xətt özü bir dəfə gəzir ki, sürüşdüyü bilinsin
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      o.disconnect(); const t0 = performance.now()
      const k = (n: number) => { if (toxundu.current) return; const t = Math.min(1, (n - t0) / 3200); setF(t < 0.35 ? 50 + 38 * yum(t / 0.35) : 88 - 60 * yum((t - 0.35) / 0.65)); if (t < 1) raf = requestAnimationFrame(k) }
      raf = requestAnimationFrame(k)
    }, { threshold: 0.6 })
    o.observe(kok.current!)
    return () => { o.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  const R = (n: string, alt: string) => <picture><source media="(max-width: 760px)" srcSet={S(`${n}-m`)} /><img src={S(n)} alt={alt} width="1920" height="1080" loading="lazy" draggable={false} /></picture>
  return (
    <section className="s-gece3" aria-labelledby="s-g3">
      <div className="s-en">
        <div className="s-bolme-bas"><h2 id="s-g3">Gecə saat 03:00. Sizdə hansıdır?</h2><div><p>Xətti sağa-sola sürüşdürün.</p></div></div>
        <div className="s-muq" ref={kok} style={{ '--f': `${f}%` } as CSSProperties}>
          {R('sonra', 'VOT ilə: sahibkar kresloda rahat yatır, işi robot görür')}
          <div className="s-muq-e">{R('evvel', 'Əvvəl: sahibkar gecə saat üçdə kağızların içində işləyir')}</div>
          <span className="s-muq-y" data-y="e" style={{ opacity: f > 16 ? 1 : 0 }}>İndi</span><span className="s-muq-y" data-y="s" style={{ opacity: f < 84 ? 1 : 0 }}>VOT ilə</span>
          <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5l-6 7 6 7M15 5l6 7-6 7" /></svg></i>
          <input type="range" min="0" max="100" value={f} aria-label="Əvvəl və VOT ilə müqayisəsi" onPointerDown={() => { toxundu.current = true }} onChange={(e) => { toxundu.current = true; setF(+e.target.value) }} />
        </div>
        <h3 className="v-sr-only">Nəyi əvəz edir?</h3>
        <ul>{evezEdir.map((r) => <li key={r.kohne}><span>{r.kohne}</span><b>{r.yeni}</b></li>)}</ul>
      </div>
    </section>
  )
}

/* Nə istədilər, nə aldılar: yalnız real işlərdən faktlar */
function Hekayeler() {
  const sec = ['Talant Tədris Mərkəzi', 'Baloğlan Şadlıq Sarayı', 'Decoria'].map((a) => numuneler.find((n) => n.ad === a)!)
  return (
    <div className="s-hek">
      <div className="s-bolme-bas"><h2>Nə istədilər, nə aldılar.</h2><div><p>Real müştərilər, təhvil verilmiş işlər.</p><Link className="s-kecid" to="/gorduyumuz-isler">Bütün işlər</Link></div></div>
      <div className="s-hek-s">{sec.map((n, i) => <article key={n.ad} className={`s-c${i}`} data-gel><h3>{n.ad}</h3><dl><dt>İstədilər</dt><dd>{n.tapsiriq}</dd><dt>Aldılar</dt><dd><b>{n.tehvil}</b></dd></dl></article>)}</div>
      {reyler.length > 0 && <div className="s-rey">{reyler.map((r) => <figure key={r.ad}><blockquote>{r.rey}</blockquote><figcaption><b>{r.ad}</b> {r.sirket}</figcaption></figure>)}</div>}
    </div>
  )
}

/* Sahə seçilir: problem, həll və ona uyğun köməkçi komandası bir yerdə */
const UYGUN: Record<string, string> = { ERP: 'ERP', Anbar: 'Anbar', 'Növbə təhvili': 'Rezerv və növbə', Analitika: 'Analitika paneli', 'AI çatbot': 'AI çatbot', 'Görüş və növbə': 'Rezerv və növbə', CRM: 'CRM', Rezervasiya: 'Rezerv və növbə', 'Sifariş': 'Onlayn mağaza', Prisma: 'CRM', 'Davamiyyət': 'Rezerv və növbə', 'İmtahan': 'Analitika paneli', SMM: 'SMM xidməti', Platforma: 'Veb-sayt' }
const KOMEK = [...sistemler.map((s, i) => ({ ad: s.ad, b: SB[i] })), { ad: 'SMM xidməti', b: 'tovuz' }, { ad: 'Video və Reels çəkilişi', b: 'pisik' }, { ad: 'Target reklam', b: 'tulku' }, { ad: 'SEO optimizasiya', b: 'it' }]
const YER = [[50, 62], [20, 50], [80, 50], [50, 27], [20, 86], [80, 86], [50, 96]]
const teklif = (i: number) => [...new Set(saheler[i].sistemler.map((x) => UYGUN[x]))]
function Saheler() {
  const [n, setN] = useState(3)
  const [sl, setSl] = useState(0)
  const [gor, setGor] = useState<'komanda' | 'numune'>('komanda')
  const [sec, setSec] = useState<string[]>(() => teklif(3))
  const s = saheler[n], m = s.media, sll = m?.slaydlar ?? []
  const deyis = (ad: string) => { setGor('komanda'); setSec((x) => x.includes(ad) ? x.filter((y) => y !== ad) : x.length < 6 ? [...x, ad] : x) }
  return (
    <div className="s-sahe" id="saheler">
      <div className="s-bolme-bas">
        <h2>Sahənizə uyğun hazır yol.</h2>
        <div><p>Restorandan zavoda qədər: hər sahənin öz problemi, öz sistemi var.</p></div>
      </div>
      <div className="s-sahe-ev" role="tablist" aria-label="Sahələr">
        {saheler.map((x, i) => <button role="tab" key={x.ad} id={`s-t${i}`} aria-selected={i === n} aria-controls="s-sahe" onClick={() => { setN(i); setSl(0); setSec(teklif(i)) }}><Fiqur n={HB[i]} /><span>{x.ad}</span></button>)}
      </div>
      <div className="s-sahe-p" role="tabpanel" id="s-sahe" aria-labelledby={`s-t${n}`}>
        <div>
          <h3>{s.ad}</h3>
          <dl><dt>Problem</dt><dd>{s.problem}</dd><dt>Nə qururuq</dt><dd>{s.hell}</dd></dl>
          <ul className="s-cip">{s.sistemler.map((c) => <li key={c}>{c}</li>)}</ul>
          {s.sehife && <Link className="s-kecid" to={s.sehife}>{s.ad}: sistem haqqında ətraflı</Link>}
          <p className="s-yig">Komandanızı özünüz yığın (ən çox 6):</p>
          <div className="s-komek" role="group" aria-label="Köməkçilər">{KOMEK.map((t) => <button key={t.ad} aria-pressed={sec.includes(t.ad)} disabled={!sec.includes(t.ad) && sec.length >= 6} onClick={() => deyis(t.ad)}>{t.ad}</button>)}</div>
          <a className="s-btn s-btn--p" href={waLink(`Salam, VOT! Öz komandamı yığdım.\nSahəm: ${s.ad}\nSeçdiklərim: ${sec.join(', ') || 'hələ bilmirəm'}`)} target="_blank" rel="noopener">Bu komandanı istəyirəm</a>
        </div>
        <div>
          <div className="s-filtr s-gor" role="group" aria-label="Görünüş"><button aria-pressed={gor === 'komanda'} onClick={() => setGor('komanda')}>Sizin komandanız</button><button aria-pressed={gor === 'numune'} onClick={() => setGor('numune')}>Real nümunə</button></div>
          {gor === 'komanda'
            ? <div className="s-meydan">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{sec.map((ad, i) => <line key={ad} x1={YER[0][0]} y1={YER[0][1] - 6} x2={YER[i + 1][0]} y2={YER[i + 1][1] - 8} />)}</svg>
                <div key={`m${n}`} className="s-tik s-tik--m" style={{ left: `${YER[0][0]}%`, top: `${YER[0][1]}%`, zIndex: 60 }}><Fiqur n={HB[n]} alt={s.ad} /></div>
                {sec.map((ad, i) => <div key={ad} className="s-tik" data-y={i} style={{ left: `${YER[i + 1][0]}%`, top: `${YER[i + 1][1]}%`, zIndex: YER[i + 1][1], animationDelay: `${i * 110}ms` }}><Fiqur n={KOMEK.find((t) => t.ad === ad)!.b} alt="" /><em>{ad}</em></div>)}
              </div>
            : <div className="s-sahe-media">
                {m && <figure>
                  {m.tip === 'slayd' ? <img src={sll[sl]} alt={`${m.izah}, slayd ${sl + 1}`} loading="lazy" /> : m.tip === 'video' ? <video key={m.src} src={m.src} poster={m.poster} controls playsInline preload="none" /> : <img src={m.src} alt={m.izah} loading="lazy" />}
                  <figcaption>{m.izah}
                    {sll.length > 0 && <span className="s-slayd"><button aria-label="Əvvəlki slayd" onClick={() => setSl((sl - 1 + sll.length) % sll.length)}>‹</button><span aria-live="polite">{sl + 1} / {sll.length}</span><button aria-label="Növbəti slayd" onClick={() => setSl((sl + 1) % sll.length)}>›</button></span>}
                  </figcaption>
                </figure>}
                {s.video && <figure className="s-elave"><video key={s.video.src} src={s.video.src} poster={s.video.poster} controls playsInline preload="none" /><figcaption>{s.video.izah}</figcaption></figure>}
              </div>}
        </div>
      </div>
    </div>
  )
}

/* Komanda: hamı VOT damının altında, nəsil ağacı kimi */
function Komanda() {
  const bas = komanda.filter((u) => FOTO[u.ad]), qalan = komanda.filter((u) => !FOTO[u.ad])
  return (
    <section className="s-komanda" id="komanda">
      <div className="s-en">
        <div className="s-dam">
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M905 92V28h64v96z" fill="#2A2450" /><path d="M600 0 1200 166v34H0v-34z" fill="#17152A" /><path d="M600 0 1200 166v14L600 15 0 180v-14z" fill="#7B55F0" /></svg>
          <h2>Bir damın altında bir komanda.</h2>
        </div>
        <div className="s-evim">
          <p className="s-alt">Sistemi quran, çəkən və satan komanda. Proqramçı, marketoloq, kameraman və aparıcı bir masa arxasında işləyir.</p>
          <div className="s-nesil" data-s="1">{bas.map((u) => <article key={u.ad}><img src={FOTO[u.ad]} alt={u.ad} width="760" height="950" loading="lazy" /><h3>{u.ad}</h3><p className="rol">{u.vezife}</p><p>{u.sahe}</p></article>)}</div>
          <div className="s-govde" aria-hidden="true" />
          <div className="s-nesil" data-s="2">{qalan.map((u, i) => <article key={u.ad} className={`s-c${i % 3}`}><span aria-hidden="true">{inisial(u.ad)}</span><div><h3>{u.ad}</h3><p className="rol">{u.vezife}</p><p>{u.sahe}</p></div></article>)}</div>
        </div>
      </div>
    </section>
  )
}

/* Yeni 1: AI bələdçi. Prototipdə cavablar saytın öz məlumatından tapılır (server yoxdur). */
type Cavab = { kim: 'bot' | 'sen'; metn: string; to?: string; ad?: string }
const sade = (t: string) => t.toLocaleLowerCase('az').replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ё/g, 'е')
function Beledci() {
  const { data } = useSiteData()
  const [yaz, setYaz] = useState('')
  const [m, setM] = useState<Cavab[]>([{ kim: 'bot', metn: 'Salam! Mən VOT şəhərinin bələdçisiyəm. Biznesiniz nədir və ya nə axtarırsınız? Sizi düz yerinə aparım.' }])
  const qutu = useRef<HTMLDivElement>(null)
  const elave = DIL === 'az' ? null : SOZ[DIL]
  const baza = useMemo(() => [
    ...saheler.map((s, i) => ({ k: [[ 'zavod', 'senaye', 'istehsal', 'fabrik'], ['klinika', 'laborator', 'hekim', 'xestexana', 'stomatolo'], ['otel', 'hotel', 'qonaq evi'], ['restoran', 'kafe', 'yemek'], ['tedris', 'kurs', 'mekteb', 'telebe'], ['seher', 'vetendas', 'belediyye']][i].concat(elave?.saheler[i] ?? []), metn: `${ter(s.problem)} ${ter(s.hell)}`, to: s.sehife ?? '#saheler', ad: s.ad })),
    ...sistemler.map((s, i) => ({ k: [['crm', 'musteri bazasi', 'satis komanda'], ['erp', 'sobe'], ['anbar', 'qaliq', 'mal '], ['muhasib', 'gelir', 'xerc', 'maliyye'], ['rezerv', 'novbe', 'gorus', 'qeydiyyat'], ['catbot', 'chatbot', 'bot', 'mesaj', 'cavab ver', 'whatsapp', 'gece'], ['magaza', 'onlayn sat', 'mehsul sat', 'e-ticaret'], ['avtomatlas', 'kampaniya', 'xatirlatma'], ['analitika', 'hesabat', 'reqem', 'dashboard'], ['sayt', 'landing', 'veb']][i].concat(elave?.sistemler[i] ?? []), metn: `${ter(s.nedir)} ${ter(s.bacarir[0])}.`, to: s.demo, ad: `${s.ad} demosu` })),
    ...xidmetler.map((x) => ({ k: ({ SMM: ['smm', 'instagram', 'tiktok', 'sehife'], Reels: ['reels', 'cekilis', 'montaj', 'video'], Reklam: ['reklam', 'target', 'facebook'], SEO: ['seo', 'google', 'axtaris'], Sayt: ['veb-sayt'], 'Tanıtım': ['tanitim', 'carx', 'animasiya'], CRM: ['satis hunisi'], AI: ['suni intellekt', ' ai', 'ai '] } as Record<string, string[]>)[x.etiket].concat(elave?.xidmetler[x.etiket] ?? []), metn: x.izah, to: x.link, ad: x.ad })),
    { k: ['qiymet', 'nece manat', 'neceye', 'paket'].concat(elave?.sual[0] ?? []), metn: data.faqs[0]?.cavab ?? '', to: '#elaqe', ad: 'Pulsuz demo' },
    { k: ['nece gun', 'ne qeder vaxt', 'muddet', 'ne vaxt hazir'].concat(elave?.sual[1] ?? []), metn: data.faqs[2]?.cavab ?? '', to: '#faq', ad: 'Suallar' },
    { k: ['unvan', 'harada', 'telefon', 'nomre', 'elaqe'].concat(elave?.sual[2] ?? []), metn: `Zəng və WhatsApp: ${TEL_GOSTER}. Ünvan: ${UNVAN}.`, to: '#elaqe', ad: 'Əlaqə' },
  ], [data.faqs, elave])
  const sorus = (q: string) => {
    const t = ` ${sade(q)} `
    const tap = baza.map((b) => ({ b, xal: b.k.reduce((c, k) => Math.max(c, t.includes(k) ? k.length : 0), 0) })).sort((a, b) => b.xal - a.xal)[0]
    const c: Cavab = tap.xal > 0 ? { kim: 'bot', metn: tap.b.metn, to: tap.b.to, ad: tap.b.ad } : { kim: 'bot', metn: 'Bunu dəqiq bilmirəm, uydurmaq da istəmirəm. Komandamıza yazın, sizə cavab versinlər.', to: waLink(`Salam, VOT! Sualım var: ${q}`), ad: 'WhatsApp-da yazın' }
    setM((e) => [...e, { kim: 'sen', metn: q }, c]); setYaz('')
  }
  useEffect(() => { const q = qutu.current; if (q && m.length > 1) q.scrollTo({ top: q.scrollHeight, behavior: 'smooth' }) }, [m])
  return (
    <section className="s-yeni s-beledci" id="beledci">
      <div className="s-en">
        <div className="s-robot" data-fiqur><Fiqur n="robot" src={S('robot')} alt="VOT bələdçi robotu" /></div>
        <div className="s-robot-m">
          <span className="s-teze">Şəhərin yeni sakini</span>
          <h2>VOT Bələdçi: soruşun, yolu göstərsin.</h2>
          <p>Bu, sadə bələdçidir. Sizin saytınıza, Instagram və WhatsApp-ınıza isə əsl AI köməkçi qururuq.</p>
          <div className="s-sohbet">
            <div className="s-mesaj" ref={qutu} aria-live="polite">
              {m.map((x, i) => <div key={i} className={x.kim}><p>{x.metn}</p>{x.to && (x.to.startsWith('/') ? <Link to={x.to}>{x.ad} →</Link> : <a href={x.to} {...(x.to.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{x.ad} →</a>)}</div>)}
            </div>
            <div className="s-tez">{['Restoranım var', 'Mesajlara çatmıram', 'Sayt lazımdır', 'Qiymət necədir?'].map((q) => <button key={q} onClick={() => sorus(q)}>{q}</button>)}</div>
            <form onSubmit={(e) => { e.preventDefault(); if (yaz.trim()) sorus(yaz.trim()) }}>
              <input value={yaz} onChange={(e) => setYaz(e.target.value)} placeholder="Sualınızı yazın" aria-label="Bələdçiyə sual" /><button type="submit">Soruş</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Səhər açılır: iş prosesi */
function Seherdir() {
  const kok = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = kok.current!
    let raf = 0
    const ciz = () => {
      raf = 0
      const p = clamp(-el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight))
      const g = ara(p, 0.12, 0.62)
      // gecə → bənövşəyi → şəfəq → krem
      const r = [[23, 21, 42], [74, 48, 122], [246, 178, 140], [244, 241, 234]], u = clamp((g - 0.25) / 0.75) * 3, j = Math.min(2, Math.floor(u))
      el.style.backgroundColor = `rgb(${r[j].map((c, n) => Math.round(c + (r[j + 1][n] - c) * (u - j))).join(' ')})`
      el.style.setProperty('--g', String(g))
      el.dataset.acildi = g > 0.6 ? '1' : '0'
      el.dataset.a = String(Math.min(3, Math.floor(p * 4.4)))
    }
    const iste = () => { if (!raf) raf = requestAnimationFrame(ciz) }
    ciz(); window.addEventListener('scroll', iste, { passive: true }); window.addEventListener('resize', iste)
    return () => { window.removeEventListener('scroll', iste); window.removeEventListener('resize', iste); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className="s-seher" ref={kok}>
      <div className="s-seher-s">
        <h2>Necə işləyirik?</h2>
        <div className="s-seher-ada"><Seher gunduz /></div>
        <ol>{proses.map((p, i) => <li key={p.ad} data-i={i}><h3>{p.ad}</h3><p>{p.izah}</p></li>)}</ol>
      </div>
    </section>
  )
}

const inisial = (n: string) => ter(n).split(' ').map((p) => p[0]).slice(0, 2).join('')
const FOTO: Record<string, string> = { 'Tamerlan Nəsrullayev': '/komanda/tamerlan-resmi.webp', 'Rafiq Safarov': '/komanda/rafiq-resmi.webp', 'Nihat İdriszadə': '/komanda/nihat-resmi.webp' }

export default function SeherHome() {
  const { data } = useSiteData()
  const { settings, faqs } = data
  usePageSeo({ title: settings.homeSeoTitle, description: settings.homeSeoDescription, keywords: settings.homeSeoKeywords, path: '/' })
  const kok = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const k = kok.current!
    k.dataset.js = '1'
    const o = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('geldi'); o.unobserve(x.target) } }), { rootMargin: '0px 0px -12% 0px' })
    k.querySelectorAll('[data-gel]').forEach((x) => o.observe(x))
    return () => o.disconnect()
  }, [])

  const mus = [...musteriler, ...elaveMusteriler]

  return (
    <div className="s-sayt" ref={kok}>
      <Menyu ev demo={demoAc} />

      <Giris />

      <section className="s-mus" aria-labelledby="s-mus">
        <p id="s-mus">Bizimlə işləyən şirkətlər</p>
        <ul className="v-sr-only">{mus.map((m) => <li key={m}>{m}</li>)}</ul>
        <div className="s-lent" aria-hidden="true"><div>{[...mus, ...mus].map((m, i) => <span key={i}>{m}</span>)}</div></div>
      </section>

      <Evez />

      <section className="s-bolme s-r0" id="xidmetler">
        <Yol i={0} />
        <div className="s-en">
          <Ustalar />
          <Hekayeler />
          <Kino />
        </div>
      </section>

      <section className="s-bolme s-r1" id="optimizasiya">
        <Yol i={1} />
        <div className="s-en">
          <Sistemler />
          <Saytlar />
        </div>
      </section>

      <section className="s-bolme s-r2" id="targetinq">
        <Yol i={2} />
        <div className="s-en">
          <Saheler />
        </div>
      </section>

      <Beledci />
      <Seherdir />

      <div className="s-gunduz">
        <Komanda />
        <section className="s-faq" id="faq">
          <div className="s-en">
            <h2>Tez-tez verilən suallar</h2>
            <div>{faqs.map((f, i) => <details key={f.sual} open={i === 0}><summary>{f.sual}</summary><p>{f.cavab}</p></details>)}</div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.sual, acceptedAnswer: { '@type': 'Answer', text: f.cavab } })) }) }} />
        </section>
        <section className="s-elaqe" id="elaqe">
          <div className="s-en">
            <div>
              <h2>Pulsuz demo və ilk görüş.</h2>
              <p>Formu doldurun, sizə zəng edək. Görüşdə biznesinizə uyğun sistemi canlı göstəririk.</p>
              <div className="s-birbasa"><a href={TEL_URL}>{TEL_GOSTER}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
            </div>
            <MuracietFormu />
          </div>
        </section>
      </div>
      <div className="vy s-vy"><YeniFooter ev /><YeniFloat /></div>
      <div className="s-alt-bar"><a className="s-btn s-btn--p" href="#elaqe" onClick={demoAc}>Pulsuz demo</a><a className="s-btn" href={waLink('Salam, VOT!')} target="_blank" rel="noopener">WhatsApp</a><a className="s-btn" href={TEL_URL}>Zəng</a></div>
      <dialog className="s-dialoq" id="s-demo" aria-labelledby="s-dh" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        <div><div className="s-dbas"><h2 id="s-dh">Nömrənizi yazın, sizə zəng edək</h2><form method="dialog"><button>Bağla</button></form></div><MuracietFormu /></div>
      </dialog>
    </div>
  )
}
