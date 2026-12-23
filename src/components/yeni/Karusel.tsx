import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { smmIsler } from '../../data/vot'
import { Fiqur } from './Fiqur'

// Lunapark karuseli: atların yerinə Reels oynayan telefonlar. Dam və döşəmə canvas-da, telefonlar HTML-də (video real qalır).
const N = smmIsler.length, ADDIM = (Math.PI * 2) / N
const qisa = (src: string, son: string) => src.replace('/isler/', '/isler/qisa/').replace('.mp4', son)
const RENG = ['#7B55F0', '#F4F1EA', '#4FD8E0', '#F4F1EA', '#FF8A5B', '#F4F1EA'], SEQ = 24

export function Karusel() {
  const kok = useRef<HTMLDivElement>(null)
  const arxa = useRef<HTMLCanvasElement>(null), on = useRef<HTMLCanvasElement>(null)
  const [n, setN] = useState(0)
  const [oyna, setOyna] = useState(false)
  const [dur, setDur] = useState(false)
  const [canli, setCanli] = useState(false)
  // m: animasiyanın vəziyyəti (hər kadrda dəyişir, React-ə yalnız qarşıdakı telefon dəyişəndə xəbər gedir)
  const m = useRef({ rot: 0, hedef: 0, sur: 0, cek: false, ust: false, oyna: false, dur: false, son: 0, qac: 0, oyat: () => {} })
  const get = useCallback((h: number) => { const s = m.current; s.hedef = h; s.qac = performance.now(); setN(((h % N) + N) % N); setOyna(false); s.oyna = false; s.oyat() }, [])
  const kec = useCallback((d: number) => get(m.current.hedef + d), [get])
  const sec = (i: number) => { const h = m.current.hedef, f = ((i - (((h % N) + N) % N) + N + Math.floor(N / 2)) % N) - Math.floor(N / 2); get(h + f) }

  useEffect(() => { m.current.oyna = oyna; m.current.dur = dur; m.current.qac = performance.now(); m.current.oyat() }, [oyna, dur])
  useEffect(() => {
    const el = kok.current!, s = m.current, A = arxa.current!.getContext('2d')!, O = on.current!.getContext('2d')!
    const tel = [...el.querySelectorAll<HTMLElement>('.k-tel')], dir = [...el.querySelectorAll<HTMLElement>('.k-dir')]
    const sakit = matchMedia('(prefers-reduced-motion: reduce)').matches
    const sb = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    const zeif = !!sb && (sb.saveData || /2g|3g/.test(sb.effectiveType ?? ''))
    if (sakit) setDur(true)
    let raf = 0, gor = false, w = 0, h = 0, mob = false, dpr = 1
    const olc = () => {
      w = el.clientWidth; h = el.clientHeight; mob = w < 700; dpr = Math.min(devicePixelRatio || 1, 2)
      for (const c of [A.canvas, O.canvas]) { c.width = w * dpr; c.height = h * dpr }
    }
    const ciz = (now: number) => {
      raf = 0
      const dt = Math.min(0.05, (now - s.son) / 1000 || 0.016); s.son = now
      const t = sakit ? 0 : now / 1000
      if (!s.cek) {
        if (!s.dur && !s.ust && !s.oyna && !sakit && now - s.qac > 4600) { s.hedef++; s.qac = now; setN(((s.hedef % N) + N) % N) }
        s.rot += (-s.hedef * ADDIM - s.rot) * (sakit ? 1 : 1 - Math.exp(-dt * 4.2))
      }
      const cx = w / 2, R = mob ? w * 0.56 : Math.min(470, w * 0.37), Rr = R * (mob ? 1.02 : 1.2), rimY = mob ? 112 : 150, Ry = mob ? 15 : 27, dosY = h - (mob ? 50 : 84), Fy = mob ? 24 : 42, tepe = mob ? 16 : 14
      const P = (a: number, ry = 0): [number, number] => [cx + Math.sin(a) * Rr, rimY - Math.cos(a) * Ry + ry]
      // telefonlar
      tel.forEach((e, i) => {
        const a = s.rot + i * ADDIM, c = Math.cos(a), sn = Math.sin(a), ol = 0.54 + 0.23 * (c + 1), qar = i === ((s.hedef % N) + N) % N
        const x = cx + sn * R * (0.84 + 0.16 * c), bob = s.oyna && qar ? 0 : Math.sin(t * 1.5 + i * 1.9) * (mob ? 5 : 9)
        const y = dosY + c * Fy - (mob ? 20 : 32) - bob, z = Math.round((c + 1) * 100)
        e.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%) scale(${ol})`; (e.firstElementChild as HTMLElement).style.transform = `rotateY(${Math.atan2(sn, c)}rad)`
        e.style.zIndex = String(z + 1); e.dataset.uz = c > 0.02 ? 'on' : 'arxa'; e.style.setProperty('--kol', String(((1 - c) / 2) * 0.72)); e.style.visibility = s.oyna && !qar && c > 0.55 && smmIsler[((s.hedef % N) + N) % N].uf ? 'hidden' : ''
        const uy = rimY - c * Ry * 0.8, d = dir[i]
        d.style.height = `${Math.round(dosY + c * Fy - uy)}px`; d.style.transform = `translate3d(${x - 5.5 * ol}px, ${uy}px, 0) scaleX(${ol})`; d.style.zIndex = String(z)
      })
      // arxa qat: işıq, damın altı, sütun, döşəmə
      A.setTransform(dpr, 0, 0, dpr, 0, 0); A.clearRect(0, 0, w, h)
      A.save(); A.translate(cx, h / 2); A.scale((Rr * 1.1) / 100, (h * 0.5) / 100); const pr = A.createRadialGradient(0, 0, 4, 0, 0, 100); pr.addColorStop(0, 'rgba(123,85,240,.5)'); pr.addColorStop(0.55, 'rgba(123,85,240,.22)'); pr.addColorStop(1, 'rgba(123,85,240,0)'); A.fillStyle = pr; A.beginPath(); A.arc(0, 0, 100, 0, 7); A.fill(); A.restore()
      A.beginPath(); A.ellipse(cx, dosY + (mob ? 14 : 24), Rr, Fy * 1.4, 0, 0, 7); A.fillStyle = '#4A2FA8'; A.fill()
      A.beginPath(); A.ellipse(cx, dosY, Rr, Fy * 1.4, 0, 0, 7); A.fillStyle = '#2E2464'; A.fill(); A.save(); A.clip()
      for (let k = 0; k < SEQ; k += 2) { const a = s.rot + (k / SEQ) * Math.PI * 2, b = a + (Math.PI * 2) / SEQ; A.beginPath(); A.moveTo(cx, dosY); A.lineTo(cx + Math.sin(a) * Rr * 1.2, dosY + Math.cos(a) * Fy * 1.7); A.lineTo(cx + Math.sin(b) * Rr * 1.2, dosY + Math.cos(b) * Fy * 1.7); A.fillStyle = '#3B2F80'; A.fill() }
      A.restore()
      const lampa = (g: CanvasRenderingContext2D, x: number, y: number, r: number, k: number, al = 1) => { const q = 0.55 + 0.45 * Math.sin(t * 4 + k * Math.PI); g.globalAlpha = al * (0.18 + 0.2 * q); g.fillStyle = '#FFD98A'; g.beginPath(); g.arc(x, y, r * 2.7, 0, 7); g.fill(); g.globalAlpha = al * (0.6 + 0.4 * q); g.fillStyle = '#FFF3CF'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1 }
      for (let k = 0; k < 36; k++) { const a = s.rot + (k / 36) * Math.PI * 2, c = Math.cos(a); if (c > -0.1) lampa(A, cx + Math.sin(a) * Rr, dosY + c * Fy * 1.4 + (mob ? 7 : 12), mob ? 2.2 : 3.6, k, Math.min(1, c + 0.35)) }
      A.beginPath(); A.ellipse(cx, rimY, Rr, Ry, 0, 0, 7); A.fillStyle = '#34246F'; A.fill()
      const su = mob ? 26 : 50
      for (let k = 0; k < 12; k++) { const a = s.rot * 1.0 + (k / 12) * Math.PI * 2, b = a + Math.PI / 6; const x0 = Math.sin(a) * su, x1 = Math.sin(b) * su; if (Math.cos((a + b) / 2) > 0 && x1 > x0) { A.fillStyle = ['#6A47DD', '#8E70F5', '#C9B9FF'][k % 3]; A.fillRect(cx + x0, rimY, x1 - x0 + 0.6, dosY - rimY) } }
      for (let k = 0; k < SEQ; k++) { const a = s.rot + (k / SEQ) * Math.PI * 2; if (Math.cos(a) < 0.05) lampa(A, ...P(a, 4), mob ? 1.8 : 2.8, k, 0.8) }
      // ön qat: zolaqlı dam, saçaq, lampalar
      O.setTransform(dpr, 0, 0, dpr, 0, 0); O.clearRect(0, 0, w, h)
      const sac = mob ? 20 : 34
      for (let k = 0; k < SEQ; k++) {
        const orta = s.rot + ((k + 0.5) / SEQ) * Math.PI * 2, ox = Math.atan2(Math.sin(orta), Math.cos(orta)), y = Math.PI / SEQ, a = Math.max(-Math.PI / 2, ox - y), b = Math.min(Math.PI / 2, ox + y)
        if (a >= b) continue
        const p0 = P(a), p1 = P((a + b) / 2), p2 = P(b), rn = RENG[k % 6]
        O.beginPath(); O.moveTo(cx, tepe); O.quadraticCurveTo((cx + p0[0]) / 2, (tepe + p0[1]) / 2 + (mob ? 7 : 13), p0[0], p0[1]); O.lineTo(p1[0], p1[1]); O.lineTo(p2[0], p2[1]); O.quadraticCurveTo((cx + p2[0]) / 2, (tepe + p2[1]) / 2 + (mob ? 7 : 13), cx, tepe); O.fillStyle = rn; O.fill(); O.strokeStyle = rn; O.lineWidth = 0.7; O.stroke()
        O.beginPath(); O.moveTo(p0[0], p0[1] - 0.5); O.lineTo(p1[0], p1[1] - 0.5); O.lineTo(p2[0], p2[1] - 0.5); O.lineTo(p2[0], p2[1] + sac * 0.45); O.quadraticCurveTo(p1[0], p1[1] + sac * 1.5, p0[0], p0[1] + sac * 0.45); O.closePath(); O.fillStyle = rn; O.fill()
        O.fillStyle = 'rgba(23,21,42,.16)'; O.fill()
      }
      const kg = O.createLinearGradient(cx - Rr, 0, cx + Rr, 0); kg.addColorStop(0, 'rgba(23,21,42,.72)'); kg.addColorStop(0.32, 'rgba(23,21,42,0)'); kg.addColorStop(0.6, 'rgba(23,21,42,0)'); kg.addColorStop(1, 'rgba(23,21,42,.72)')
      O.globalCompositeOperation = 'source-atop'; O.fillStyle = kg; O.fillRect(0, 0, w, h); O.globalCompositeOperation = 'source-over'
      for (let k = 0; k < SEQ; k++) { const a = s.rot + (k / SEQ) * Math.PI * 2; if (Math.cos(a) > 0) lampa(O, ...P(a, 2), mob ? 2.4 : 4, k) }
      O.fillStyle = '#FFD98A'; O.beginPath(); O.arc(cx, tepe, mob ? 6 : 10, 0, 7); O.fill()
      if (gor && !(sakit && Math.abs(s.rot + s.hedef * ADDIM) < 0.001)) raf = requestAnimationFrame(ciz)
    }
    s.oyat = () => { if (!raf) raf = requestAnimationFrame(ciz) }
    olc(); ciz(performance.now())
    const ro = new ResizeObserver(() => { olc(); s.oyat() }); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { gor = e.isIntersecting; s.qac = performance.now(); setCanli(gor && !zeif && !sakit); if (gor) s.oyat() }, { threshold: 0.15 }); io.observe(el)
    // barmaqla / siçanla fırlatmaq
    let x0 = 0, r0 = 0, xs = 0, ts = 0, id = -1, getdi = false
    const bas = (e: PointerEvent) => { if (s.oyna || (e.target as HTMLElement).closest('video[controls]')) return; id = e.pointerId; x0 = xs = e.clientX; ts = e.timeStamp; r0 = s.rot; s.sur = 0; getdi = false }
    const git = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      const dx = e.clientX - x0
      if (!getdi && Math.abs(dx) > 7) { getdi = true; s.cek = true; el.setPointerCapture(id); el.dataset.cek = '1' }
      if (getdi) { s.rot = r0 + dx / (mob ? w * 0.42 : 400); s.sur = (e.clientX - xs) / Math.max(1, e.timeStamp - ts); xs = e.clientX; ts = e.timeStamp; s.oyat() }
    }
    const burax = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; if (getdi) { s.cek = false; delete el.dataset.cek; const h = Math.round(-(s.rot + s.sur * (mob ? 0.5 : 0.35)) / ADDIM); s.hedef = h; s.qac = performance.now(); setN(((h % N) + N) % N); s.oyat() } }
    const klik = (e: MouseEvent) => { if (getdi) { e.stopPropagation(); e.preventDefault(); getdi = false } }
    const gir = (e: PointerEvent) => { if (e.pointerType === 'mouse') s.ust = true }, cix = () => { s.ust = false; s.qac = performance.now() }
    el.addEventListener('pointerdown', bas); el.addEventListener('pointermove', git); el.addEventListener('pointerup', burax); el.addEventListener('pointercancel', burax); el.addEventListener('click', klik, true); el.addEventListener('pointerenter', gir); el.addEventListener('pointerleave', cix)
    return () => { cancelAnimationFrame(raf); raf = 0; s.oyat = () => {}; ro.disconnect(); io.disconnect(); el.removeEventListener('pointerdown', bas); el.removeEventListener('pointermove', git); el.removeEventListener('pointerup', burax); el.removeEventListener('pointercancel', burax); el.removeEventListener('click', klik, true); el.removeEventListener('pointerenter', gir); el.removeEventListener('pointerleave', cix) }
  }, [])

  const v = smmIsler[n]
  const duyme = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') { e.preventDefault(); kec(-1) } if (e.key === 'ArrowRight') { e.preventDefault(); kec(1) } if (e.key === 'Escape') setOyna(false) }
  return (
    <div className="k-kar" role="region" aria-roledescription="karusel" aria-label="Video işlərimiz" onKeyDown={duyme}>
      <div className="k-sehne" ref={kok}>
        <canvas ref={arxa} aria-hidden="true" />
        {smmIsler.map((x) => <i key={x.src} className="k-dir" aria-hidden="true" />)}
        {smmIsler.map((x, i) => {
          const q = i === n, tam = q && oyna
          return (
            <div key={x.src} className="k-tel" data-q={q} data-tam={tam} data-uf={!!x.uf}><div className="k-ic">
              <div className="k-on">
                <img src={qisa(x.src, '.webp')} alt="" loading="lazy" draggable={false} />
                {q && canli && !tam && <video src={qisa(x.src, '.mp4')} muted autoPlay loop playsInline aria-hidden="true" tabIndex={-1} />}
                {tam && <video src={x.src} poster={x.uf ? x.poster : undefined} controls autoPlay playsInline />}
                {!tam && <button tabIndex={q ? 0 : -1} aria-label={q ? `${x.musteri}: ${x.ne}, səsli izlə` : `${x.musteri} videosuna keç`} onClick={() => (q ? setOyna(true) : sec(i))}>{q && <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" /></svg></span>}</button>}
                <s aria-hidden="true" />
              </div>
              <div className="k-arxa" aria-hidden="true"><b /><span><em>V</em><em>O</em><em>T</em></span></div>
            </div></div>
          )
        })}
        <canvas ref={on} className="k-ust" aria-hidden="true" />
        <div className="k-pisik" aria-hidden="true"><Fiqur n="pisik" /></div>
      </div>
      <div className="k-pult">
        <button onClick={() => kec(-1)} aria-label="Əvvəlki video"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
        <p aria-live="polite"><b>{v.musteri}</b>{v.ne}</p>
        <button onClick={() => kec(1)} aria-label="Növbəti video"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
      </div>
      <div className="k-alt">
        <button className="s-btn s-btn--p" onClick={() => setOyna(!oyna)}>{oyna ? 'Videonu bağla' : 'Səsli izlə'}</button>
        <button className="s-btn" onClick={() => setDur(!dur)}>{dur ? 'Karuseli fırlat' : 'Karuseli dayandır'}</button>
      </div>
      <ul className="k-ad">{smmIsler.map((x, i) => <li key={x.src}><button aria-pressed={i === n} onClick={() => sec(i)}><b>{x.musteri}</b> {x.ne}</button></li>)}</ul>
    </div>
  )
}
