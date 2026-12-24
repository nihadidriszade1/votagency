import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { smmIsler } from '../../data/vot'

// Video işlərimiz: 9:16 kartlar, yanlara sürüşdürülür, sonsuz dövr. Ortadakı və qonşuları səssiz oynayır, toxunanda səsli açılır.
const N = smmIsler.length
const qisa = (src: string, son: string) => src.replace('/isler/', '/isler/qisa/').replace('.mp4', son)
const mod = (n: number) => ((n % N) + N) % N

export function Karusel() {
  const kok = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(0)
  const [oyna, setOyna] = useState(false)
  const [gor, setGor] = useState(false)
  const m = useRef({ p: 0, hedef: 0, cek: false, raf: 0, oyat: () => {} })
  const get = useCallback((h: number) => { const s = m.current; s.hedef = h; setN(mod(h)); setOyna(false); s.oyat() }, [])
  const sec = (i: number) => { const h = m.current.hedef; get(h + mod(i - mod(h) + Math.floor(N / 2)) - Math.floor(N / 2)) }

  useEffect(() => {
    const el = kok.current!, s = m.current, kart = [...el.querySelectorAll<HTMLElement>('.k-kart')]
    const sakit = matchMedia('(prefers-reduced-motion: reduce)').matches
    let son = performance.now()
    const ciz = (now: number) => {
      s.raf = 0
      const dt = Math.min(0.05, (now - son) / 1000); son = now
      if (!s.cek) s.p += (s.hedef - s.p) * (sakit ? 1 : 1 - Math.exp(-dt * 9))
      const w = kart[0].offsetWidth, ara = w * (el.clientWidth < 700 ? 1.06 : 1.1)
      kart.forEach((k, i) => {
        let d = i - s.p; d -= Math.round(d / N) * N
        const a = Math.abs(d), x = d * ara * (1 - Math.min(a, 4) * 0.028)
        k.style.transform = `translate3d(${x}px, 0, ${-a * 60}px) rotateY(${Math.max(-26, Math.min(26, -d * 9))}deg) scale(${1 - Math.min(a, 1) * 0.1 - Math.max(0, Math.min(a - 1, 2)) * 0.03})`
        k.style.zIndex = String(100 - Math.round(a * 10)); k.style.opacity = a > 3.6 ? '0' : '1'
        k.style.setProperty('--ort', String(Math.min(0.62, a * 0.24)))
      })
      if (s.cek || Math.abs(s.hedef - s.p) > 0.001) s.raf = requestAnimationFrame(ciz); else s.p = s.hedef
    }
    s.oyat = () => { if (!s.raf) { son = performance.now(); s.raf = requestAnimationFrame(ciz) } }
    ciz(son)
    const ro = new ResizeObserver(s.oyat); ro.observe(el)
    const io = new IntersectionObserver(([e]) => setGor(e.isIntersecting), { threshold: 0.2 }); io.observe(el)
    let id = -1, x0 = 0, p0 = 0, xs = 0, ts = 0, v = 0, getdi = false
    const bas = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('video[controls]')) return; id = e.pointerId; x0 = xs = e.clientX; ts = e.timeStamp; p0 = s.p; v = 0; getdi = false }
    const git = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      const dx = e.clientX - x0
      if (!getdi && Math.abs(dx) > 6) { getdi = true; s.cek = true; setOyna(false); el.setPointerCapture(id); el.dataset.cek = '1' }
      if (getdi) { s.p = p0 - dx / (kart[0].offsetWidth * 1.08); v = (e.clientX - xs) / Math.max(1, e.timeStamp - ts); xs = e.clientX; ts = e.timeStamp; s.oyat() }
    }
    const burax = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; if (getdi) { s.cek = false; delete el.dataset.cek; const h = Math.round(s.p - v * 0.9); s.hedef = h; setN(mod(h)); s.oyat() } }
    const klik = (e: MouseEvent) => { if (getdi) { e.stopPropagation(); e.preventDefault(); getdi = false } }
    let teker = 0
    const cark = (e: WheelEvent) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (e.timeStamp - teker < 260 || Math.abs(e.deltaX) < 8) return; teker = e.timeStamp; const h = s.hedef + Math.sign(e.deltaX); s.hedef = h; setN(mod(h)); setOyna(false); s.oyat() }
    el.addEventListener('pointerdown', bas); el.addEventListener('pointermove', git); el.addEventListener('pointerup', burax); el.addEventListener('pointercancel', burax); el.addEventListener('click', klik, true); el.addEventListener('wheel', cark, { passive: false })
    return () => { cancelAnimationFrame(s.raf); s.raf = 0; s.oyat = () => {}; ro.disconnect(); io.disconnect(); el.removeEventListener('pointerdown', bas); el.removeEventListener('pointermove', git); el.removeEventListener('pointerup', burax); el.removeEventListener('pointercancel', burax); el.removeEventListener('click', klik, true); el.removeEventListener('wheel', cark) }
  }, [])

  const duyme = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') { e.preventDefault(); get(m.current.hedef - 1) } if (e.key === 'ArrowRight') { e.preventDefault(); get(m.current.hedef + 1) } if (e.key === 'Escape') setOyna(false) }
  return (
    <div className="k-kar" role="region" aria-roledescription="karusel" aria-label="Video işlərimiz" onKeyDown={duyme}>
      <div className="k-sehne" ref={kok}>
        {smmIsler.map((x, i) => {
          const q = i === n, uz = Math.min(mod(i - n), mod(n - i)), tam = q && oyna
          return (
            <article key={x.src} className="k-kart" data-q={q} data-tam={tam || undefined} aria-hidden={uz > 2}>
              <img src={qisa(x.src, '.webp')} alt="" loading="lazy" draggable={false} />
              {gor && uz <= 2 && !tam && <video src={qisa(x.src, '.mp4')} muted autoPlay loop playsInline aria-hidden="true" tabIndex={-1} />}
              {tam && <video src={x.src} poster={qisa(x.src, '.webp')} controls autoPlay playsInline />}
              {!tam && <button tabIndex={q ? 0 : -1} aria-label={q ? `${x.musteri}: ${x.ne}, səsli izlə` : `${x.musteri} videosuna keç`} onClick={() => (q ? setOyna(true) : sec(i))}>
                <span className="k-yazi"><b>{x.musteri}</b><em>{x.ne}</em><i>Səsli izlə<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z" /></svg></i></span></button>}
            </article>
          )
        })}
      </div>
      <div className="k-pult">
        <button onClick={() => get(m.current.hedef - 1)} aria-label="Əvvəlki video"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
        <p aria-live="polite">{`${n + 1} / ${N}`}</p>
        <button onClick={() => get(m.current.hedef + 1)} aria-label="Növbəti video"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
      </div>
    </div>
  )
}
