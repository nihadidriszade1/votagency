import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouse } from 'react'
import { Link, useLocation } from 'react-router'
import { DIL, DILLER, esas, yol, yox, type Dil } from '../../dil'
import { waLink } from '../../data/vot'
import { Fiqur } from './Fiqur'
import { Loqo } from './Loqo'
import '../../menyu.css'

// Menyu: hər bölmənin öz sakini var. Kompüterdə xətt üstündə qatar gəzir və sakin səhnəyə çıxır, telefonda menyu tam ekran "şəhər lövhəsi"dir.
type Bend = { h: string; ad: string; f: string; r: 'v' | 'o' | 't' | 'k'; soz: string; link: [string, string][] }
const MENYU: Bend[] = [
  { h: '#xidmetler', ad: 'Xidmətlər', f: 'ahtapot', r: 'v', soz: 'Səkkiz işi bir yerdən görürük.', link: [['/smm-xidmeti', 'SMM'], ['/video-cekilis', 'Video və Reels'], ['/veb-sayt-hazirlanmasi', 'Veb-sayt'], ['/reqemsal-agentlik', 'Bütün xidmətlər']] },
  { h: '#sistemler', ad: 'Sistemlər', f: 'erp', r: 'o', soz: 'Girin, düymələri basın.', link: [['/crm-sistemi', 'CRM sistemi'], ['/erp-sistemi', 'ERP sistemi'], ['/anbar-proqrami', 'Anbar proqramı'], ['/ai-avtomatlasdirma', 'AI avtomatlaşdırma']] },
  { h: '#saheler', ad: 'Sahələr', f: 'aspaz', r: 't', soz: 'Restorandan zavoda qədər.', link: [['/restoran-ucun-proqram', 'Restoran və kafe'], ['/klinika-ucun-crm', 'Klinika və laboratoriya'], ['/otel-ucun-proqram', 'Otel'], ['/zavod-ucun-erp', 'Sənaye və zavodlar']] },
  { h: '#isler', ad: 'SMM işləri', f: 'pisik', r: 'k', soz: 'Kamera hazırdır. Bəs siz?', link: [['/gorduyumuz-isler', 'Gördüyümüz işlər'], ['/video-cekilis', 'Video və Reels']] },
  { h: '#qiymetler', ad: 'Qiymətlər', f: 'muhasib', r: 't', soz: 'Rəqəmlər açıqdır.', link: [['/smm-paketi-mehelle', 'Məhəllə, 800 ₼'], ['/smm-paketi-prospekt', 'Prospekt, 1 800 ₼'], ['/smm-paketi-seher', 'Şəhər, 2 800 ₼'], ['/smm-paketi-paytaxt', 'Paytaxt, 4 800 ₼']] },
  { h: '#komanda', ad: 'Komanda', f: 'qunduz', r: 'v', soz: 'Bir dam, bir komanda.', link: [] },
  { h: '#faq', ad: 'Suallar', f: 'tutuqusu', r: 'o', soz: 'Soruşun, danışmağı sevirik.', link: [['/meslehetler', 'Bütün məsləhətlər'], ['/biznese-crm-lazimdirmi', 'Biznesə CRM lazımdırmı?']] },
  { h: '#elaqe', ad: 'Əlaqə', f: 'catbot', r: 't', soz: 'Bir mesaj kifayətdir.', link: [['/elaqe', 'Rəsmi əlaqə']] },
]
const AD: Record<Dil, string> = { az: 'Azərbaycanca', en: 'English', ru: 'Русский' }

function Diller() {
  const pathname = esas(useLocation().pathname.replace(/(.)\/$/, '$1'))
  // bölmə (#...) dəyişəndə də yeni dildə eyni yerdə açılsın
  const get = (e: ReactMouse<HTMLAnchorElement>) => { if (location.hash) e.currentTarget.hash = location.hash }
  return <div className="m-dil" role="group" aria-label="Dil">{DILLER.map((d) => <a key={d} data-xam="1" href={yox(pathname, d) ? yol('/', d) : yol(pathname, d)} hrefLang={d} lang={d} aria-label={AD[d]} aria-current={d === DIL ? 'true' : undefined} onClick={get}>{d.toUpperCase()}</a>)}</div>
}

export function Menyu({ ev = false, demo }: { ev?: boolean; demo?: (e: ReactMouse) => void }) {
  const [aciq, setAciq] = useState(false)
  const [acildi, setAcildi] = useState(false) // fiqurlar yalnız menyu ilk dəfə açılanda yüklənir
  const [ust, setUst] = useState(-1) // siçanın üstündə durduğu bənd
  const [indi, setIndi] = useState(-1) // səhifənin hazırda göstərdiyi bölmə
  const kok = useRef<HTMLElement>(null)
  const nav = useRef<HTMLElement>(null)
  const vaxt = useRef(0)
  const pathname = esas(useLocation().pathname.replace(/(.)\/$/, '$1'))
  const yer = (h: string) => (ev ? h : `/${h}`)
  const son = useRef(0)
  const goster = (i: number) => { clearTimeout(vaxt.current); if (i >= 0) son.current = i; if (i < 0) vaxt.current = window.setTimeout(() => setUst(-1), 160); else setUst(i) }

  useEffect(() => {
    if (!ev) return
    let raf = 0
    const bax = () => {
      raf = 0
      let n = -1, y0 = -Infinity
      MENYU.forEach((m, i) => { const y = document.querySelector(m.h)?.getBoundingClientRect().top; if (y !== undefined && y <= innerHeight * 0.4 && y > y0) { y0 = y; n = i } })
      setIndi(n)
    }
    const iste = () => { if (!raf) raf = requestAnimationFrame(bax) }
    iste(); addEventListener('scroll', iste, { passive: true })
    return () => { removeEventListener('scroll', iste); cancelAnimationFrame(raf) }
  }, [ev])

  // qatar: üstündə durulan, yoxdursa hazırkı bölmənin altına gedir
  const hedef = ust >= 0 ? ust : indi
  useEffect(() => {
    const el = nav.current!
    const qoy = () => {
      const a = el.querySelectorAll<HTMLElement>('.m-bend')[hedef]
      el.dataset.qatar = a ? '1' : '0'
      if (a) { el.style.setProperty('--x', `${a.offsetLeft}px`); el.style.setProperty('--w', `${a.offsetWidth}px`) }
    }
    qoy(); const o = new ResizeObserver(qoy); o.observe(el); return () => o.disconnect()
  }, [hedef])

  useEffect(() => {
    if (!aciq) return
    const k = document.documentElement, kohne = k.style.overflow
    k.style.overflow = 'hidden'
    const duyme = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAciq(false); kok.current?.querySelector<HTMLElement>('.m-ac')?.focus() } }
    const boyu = matchMedia('(min-width: 1081px)'), bagla = () => setAciq(false)
    addEventListener('keydown', duyme); boyu.addEventListener('change', bagla)
    return () => { k.style.overflow = kohne; removeEventListener('keydown', duyme); boyu.removeEventListener('change', bagla) }
  }, [aciq])
  useEffect(() => () => clearTimeout(vaxt.current), [])

  const s = MENYU[ust]
  return (
    <header className="m-bas" ref={kok} data-ev={ev ? '1' : undefined} data-aciq={aciq ? '1' : undefined}>
      <Link className="m-loqo" to="/" aria-label="VOT Agency, ana səhifə"><Loqo acik /></Link>
      <nav className="m-xett" ref={nav} aria-label="Əsas menyu" onPointerLeave={(e) => { if (e.pointerType !== 'touch') goster(-1) }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) goster(-1) }} onKeyDown={(e) => { if (e.key === 'Escape') setUst(-1) }}>
        {MENYU.map((m, i) => (
          <a key={m.h} className={`m-bend m-${m.r}`} href={yer(m.h)} aria-current={ev && i === indi ? 'true' : undefined} data-ust={i === ust ? '1' : undefined}
            onPointerEnter={(e) => { if (e.pointerType !== 'touch') goster(i) }} onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) goster(i) }} onClick={() => setUst(-1)}>{m.ad}</a>
        ))}
        <i className="m-qatar" aria-hidden="true"><b /><b /><b /></i>
        {s && (
          <div className={`m-sehne m-${s.r}`} onPointerEnter={() => goster(ust)}>
            <div className="m-sehne-f" key={s.f} data-fiqur><Fiqur n={s.f} /></div>
            <div className="m-sehne-m"><p>{s.soz}</p>
              {s.link.length > 0 ? <ul>{s.link.map(([to, ad]) => <li key={to}><Link to={to} aria-current={pathname === to ? 'page' : undefined} onClick={() => setUst(-1)}>{ad}</Link></li>)}</ul> : <a className="m-get" href={yer(s.h)} onClick={() => setUst(-1)}>Komanda ilə tanış olun</a>}
            </div>
          </div>
        )}
      </nav>
      <Diller />
      <a className="m-cta" href={yer('#elaqe')} onClick={demo}>Demo sifariş et</a>
      <button type="button" className="m-ac" aria-expanded={aciq} aria-controls="m-lovhe" onClick={() => { setAcildi(true); setAciq(!aciq) }}><span>{aciq ? 'Bağla' : 'Menyu'}</span><i aria-hidden="true"><b /><b /></i></button>

      <div className="m-lovhe" id="m-lovhe" data-aciq={aciq ? '1' : undefined}>
        <nav aria-label="Menyu">
          {MENYU.map((m, i) => (
            <a key={m.h} className={`m-kart m-${m.r}`} href={yer(m.h)} style={{ '--i': i } as CSSProperties} onClick={() => setAciq(false)}>
              <b>{m.ad}</b><span>{m.soz}</span>
              {acildi && <Fiqur n={m.f} />}
            </a>
          ))}
        </nav>
        <div className="m-alt"><Diller /><a className="m-cta" href={waLink('Salam, VOT!')} target="_blank" rel="noopener">WhatsApp-da yazın</a></div>
      </div>
    </header>
  )
}
