import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import '../../canli.css'

// Canlı nümunələr: hər sistem özü göstərir, toxunanda idarə istifadəçiyə keçir. Məlumatlar nümunədir, heç yerə göndərilmir.
function useAvto(addim: () => void, ms: number) {
  const kok = useRef<HTMLDivElement>(null), f = useRef(addim), el = useRef(false)
  useEffect(() => { f.current = addim })
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let gor = false
    const io = new IntersectionObserver(([e]) => { gor = e.isIntersecting }, { threshold: 0.35 }); io.observe(kok.current!)
    const t = setInterval(() => { if (gor && !el.current) f.current() }, ms)
    return () => { io.disconnect(); clearInterval(t) }
  }, [ms])
  return { kok, tut: () => { el.current = true } }
}
const Telefon = ({ bas, children }: { bas: string; children: ReactNode }) => <div className="x-tel"><header>{bas}</header><div>{children}</div></div>
const Panel = ({ bas, sag, children }: { bas: string; sag?: ReactNode; children: ReactNode }) => <div className="x-panel"><header><b>{bas}</b>{sag}</header>{children}</div>

const MENYU: [string, number][] = [['Lülə kabab', 9], ['Toyuq salatı', 8], ['Mərci şorbası', 5], ['Ayran', 2]]
type Cek = { id: number; masa: number; ne: string[]; hazir: boolean }
export function QrSifaris() {
  const [say, setSay] = useState([1, 0, 0, 0])
  const [cek, setCek] = useState<Cek[]>([{ id: 1, masa: 3, ne: ['2 × Mərci şorbası'], hazir: true }, { id: 2, masa: 5, ne: ['1 × Toyuq salatı', '1 × Ayran'], hazir: false }])
  const k = useRef({ a: 0, id: 2 })
  const gonder = () => { if (!say.some(Boolean)) return; const ne = MENYU.flatMap(([a], i) => (say[i] ? [`${say[i]} × ${a}`] : [])); k.current.id++; const id = k.current.id; setCek((c) => [{ id, masa: 7, ne, hazir: false }, ...c].slice(0, 3)); setSay([0, 0, 0, 0]) }
  const art = (i: number, d: number) => setSay((s) => s.map((x, j) => (j === i ? Math.max(0, Math.min(9, x + d)) : x)))
  const { kok, tut } = useAvto(() => { const a = k.current.a++ % 6; if (a === 0) art(3, 1); else if (a === 1) art(1, 1); else if (a === 2) gonder(); else if (a === 4) setCek((c) => c.map((x, i) => (i === 0 ? { ...x, hazir: true } : x))); else if (a === 5) art(0, 1) }, 1300)
  const cem = say.reduce((a, x, i) => a + x * MENYU[i][1], 0)
  return (
    <div className="x-iki" ref={kok} onPointerDown={tut}>
      <Telefon bas="Masa 7: menyu">
        <ul className="x-menyu">{MENYU.map(([a, q], i) => <li key={a} data-var={say[i] > 0 || undefined}><span><b>{a}</b>{`${q} ₼`}</span><div><button aria-label={`Azalt: ${a}`} onClick={() => art(i, -1)} disabled={!say[i]}>−</button><output>{say[i]}</output><button aria-label={`Artır: ${a}`} onClick={() => art(i, 1)}>+</button></div></li>)}</ul>
        <button className="x-esas" disabled={!cem} onClick={gonder}>{cem ? <><span>Sifariş et</span><b>{` ${cem} ₼`}</b></> : 'Yemək seçin'}</button>
      </Telefon>
      <Panel bas="Mətbəx ekranı" sag={<span>canlı</span>}>
        <ul className="x-cek">{cek.map((c) => <li key={c.id} data-hazir={c.hazir || undefined}><b>{`Masa ${c.masa}`}</b>{c.ne.map((n) => <span key={n}>{n}</span>)}<button onClick={() => setCek((e) => e.map((x) => (x.id === c.id ? { ...x, hazir: true } : x)))}>{c.hazir ? 'Hazırdır, ofisianta xəbər getdi' : 'Hazır et'}</button></li>)}</ul>
      </Panel>
    </div>
  )
}

const HAL = ['bos', 'dolu', 'temiz'] as const
const HAL_AD = { bos: 'Boş', dolu: 'Dolu', temiz: 'Təmizlənməli' }
const MASA: [number, number, number][] = [[70, 74, 24], [180, 74, 24], [290, 74, 24], [400, 74, 30], [70, 190, 30], [195, 190, 24], [305, 190, 24], [410, 190, 24]]
export function MasaKamera() {
  const [h, setH] = useState([1, 0, 1, 1, 0, 1, 2, 1])
  const [son, setSon] = useState('Masa 7 boşaldı, təmizlənməlidir')
  const k = useRef(0)
  const kec = (i: number) => { const y = (h[i] + 1) % 3; setH((s) => s.map((x, j) => (j === i ? y : x))); setSon(y === 0 ? `Masa ${i + 1} hazırdır, qonaq gələ bilər` : y === 1 ? `Masa ${i + 1} tutuldu` : `Masa ${i + 1} boşaldı, təmizlənməlidir`) }
  const { kok, tut } = useAvto(() => kec([6, 3, 1, 6, 4, 3, 0, 2][k.current++ % 8]), 1900)
  const say = (n: number) => h.filter((x) => x === n).length
  return (
    <div className="x-kam" ref={kok} onPointerDown={tut}>
      <div className="x-kadr">
        <svg viewBox="0 0 480 292" role="img" aria-label="Zalın kamera görünüşü: masaların vəziyyəti">
          <path d="M0 132H480M240 0V252" stroke="#2C2750" strokeWidth="1" />
          {MASA.map(([x, y, r], i) => { const a = HAL[h[i]]; return (
            <g key={i} data-h={a} onClick={() => kec(i)}>
              {[0, 1, 2, 3].map((n) => <circle key={n} className="x-stul" cx={x + Math.cos(n * 1.571 + 0.785) * (r + 13)} cy={y + Math.sin(n * 1.571 + 0.785) * (r + 13)} r="8" data-var={a === 'dolu' && n < 2 + (i % 3) ? '1' : undefined} />)}
              <circle className="x-masa" cx={x} cy={y} r={r} /><text x={x} y={y + 6} textAnchor="middle" data-xam="1">{i + 1}</text>
              <path className="x-cerc" d={`M${x - r - 26} ${y - r - 14}v-10h12M${x + r + 26} ${y - r - 14}v-10h-12M${x - r - 26} ${y + r + 14}v10h12M${x + r + 26} ${y + r + 14}v10h-12`} />
            </g>) })}
        </svg>
        <span className="x-rec">Zal kamerası</span>
      </div>
      <div className="x-say">{HAL.map((a, n) => <p key={a} data-h={a}><b>{say(n)}</b><span>{HAL_AD[a]}</span></p>)}<p className="x-son" aria-live="off">{son}</p></div>
    </div>
  )
}

export function QrOdenis() {
  const [nefer, setNefer] = useState(2)
  const [od, setOd] = useState(0)
  const k = useRef(0)
  const HES = 36, pay = Math.round((HES / nefer) * 100) / 100
  const { kok, tut } = useAvto(() => { const a = k.current++ % 7; if (a === 0) { setOd(0); setNefer(3) } else if (a > 1 && a < 5) setOd((x) => Math.min(3, x + 1)); else if (a === 6) { setOd(0); setNefer(2) } }, 1300)
  const tam = od >= nefer, m = (x: number) => String(x).replace('.', ',')
  return (
    <div className="x-iki" ref={kok} onPointerDown={tut}>
      <Telefon bas="Masa 7: hesab">
        <ul className="x-hes"><li><span>2 × Lülə kabab</span><b>18 ₼</b></li><li><span>1 × Toyuq salatı</span><b>8 ₼</b></li><li><span>5 × Ayran</span><b>10 ₼</b></li><li><span>Cəmi</span><b>36 ₼</b></li></ul>
        <p className="x-bol">Neçə nəfərə bölək?</p>
        <div className="x-nefer">{[1, 2, 3, 4].map((n) => <button key={n} aria-pressed={n === nefer} onClick={() => { setNefer(n); setOd(0) }}>{n}</button>)}</div>
        <button className="x-esas" data-tam={tam || undefined} onClick={() => setOd(tam ? 0 : od + 1)}>{tam ? 'Hesab bağlandı' : <><span>Ödə</span><b>{` ${m(pay)} ₼`}</b></>}</button>
      </Telefon>
      <Panel bas="Kassa" sag={<span>{tam ? 'bağlandı' : 'açıqdır'}</span>}>
        <div className="x-kassa"><p><span>Masa 7</span><b>{`${m(Math.min(HES, Math.round(od * pay * 100) / 100))} / 36 ₼`}</b></p><i><s style={{ width: `${Math.min(100, (od / nefer) * 100)}%` }} /></i>
          <ul>{Array.from({ length: nefer }, (_, i) => <li key={i} data-ok={i < od || undefined}><span>{`${i + 1}-ci qonaq`}</span><b>{i < od ? 'Ödənildi' : 'Gözləyir'}</b></li>)}</ul>
          <p className="x-qeyd">Hesab bağlananda masa özü boş görünür, çek kassaya düşür.</p></div>
      </Panel>
    </div>
  )
}

const LAB = ['Nümunə qəbul olundu', 'Analiz hazırdır', 'Həkim təsdiqlədi', 'Pasiyentə göndərildi']
export function LabCavab() {
  const [a, setA] = useState(0)
  const { kok, tut } = useAvto(() => setA((x) => (x + 1) % 5), 1600)
  const n = Math.min(3, a)
  return (
    <div className="x-iki" ref={kok} onPointerDown={tut}>
      <Panel bas="Laboratoriya" sag={<span>Qan analizi</span>}>
        <ol className="x-yol">{LAB.map((x, i) => <li key={x} data-ok={i <= n || undefined} data-indi={i === n || undefined}>{x}</li>)}</ol>
        <button className="x-esas" onClick={() => setA((n + 1) % 4)}>{n === 3 ? 'Yenidən göstər' : n === 1 ? 'Həkim kimi təsdiqlə' : 'Növbəti addım'}</button>
      </Panel>
      <Telefon bas="Pasiyentin WhatsApp-ı">
        <div className="x-yaz">{n < 3 ? <p className="x-sakit">Nəticə hazır olanda bura özü gələcək.</p> : <><p data-k="b">Salam! Qan analizinizin nəticəsi hazırdır, həkim təsdiqləyib.</p><p data-k="b" className="x-fayl"><b>qan-analizi.pdf</b><span>Açmaq üçün toxunun</span></p><p data-k="b">Həkimlə görüş yazım?</p><p data-k="m">Bəli, sabah olar</p></>}</div>
      </Telefon>
    </div>
  )
}

const SAAT = ['09:30', '10:30', '11:00', '12:30', '14:00', '15:30']
export function OnlaynQebul() {
  const [sec, setSec] = useState(-1)
  const k = useRef(0)
  const { kok, tut } = useAvto(() => { const a = k.current++ % 4; if (a === 1) setSec(4); if (a === 3) setSec(-1) }, 1700)
  return (
    <div className="x-iki" ref={kok} onPointerDown={tut}>
      <Telefon bas="Klinika köməkçisi">
        <div className="x-yaz"><p data-k="m">Sabah diş həkiminə vaxt var?</p><p data-k="b">Var. Hansı saat sizə uyğundur?</p>
          <div className="x-saat">{SAAT.map((s, i) => <button key={s} disabled={i === 0 || i === 3} aria-pressed={i === sec} onClick={() => setSec(i)}>{s}</button>)}</div>
          {sec >= 0 && <><p data-k="m" data-xam="1">{SAAT[sec]}</p><p data-k="b">Yazdım. Görüşdən 2 saat əvvəl xatırladacağam.</p></>}</div>
      </Telefon>
      <Panel bas="Həkimin cədvəli" sag={<span>sabah</span>}>
        <ul className="x-ced">{SAAT.map((s, i) => <li key={s} data-h={i === sec ? 'yeni' : i === 0 || i === 3 ? 'dolu' : undefined}><b data-xam="1">{s}</b><span>{i === sec ? 'Yeni qəbul, AI yazdı' : i === 0 || i === 3 ? 'Dolu' : 'Boş'}</span></li>)}</ul>
      </Panel>
    </div>
  )
}

const ZENG: [string, string][] = [['m', 'Salam, bu gün açıqsınız?'], ['b', 'Salam! Bəli, saat 19:00-a qədər işləyirik. Nə ilə kömək edim?'], ['m', 'Qəbula yazılmaq istəyirəm.'], ['b', 'Sabah 10:30 və 14:00 boşdur. Hansını yazım?'], ['m', '14:00 olsun.'], ['b', 'Yazdım. Təsdiqi mesajla göndərirəm.']]
export function AiZeng() {
  const [n, setN] = useState(1)
  const { kok, tut } = useAvto(() => setN((x) => (x % ZENG.length) + 1), 1700)
  return (
    <div className="x-iki" ref={kok} onPointerDown={tut}>
      <Telefon bas="Zəng gedir">
        <div className="x-dalga" aria-hidden="true">{Array.from({ length: 21 }, (_, i) => <i key={i} style={{ animationDelay: `${(i * 137) % 900}ms` }} />)}</div>
        <div className="x-yaz">{ZENG.slice(Math.max(0, n - 3), n).map(([w, x]) => <p key={x} data-k={w}>{x}</p>)}</div>
        <button className="x-esas" onClick={() => setN((n % ZENG.length) + 1)}>Söhbətə davam</button>
      </Telefon>
      <Panel bas="Zəngdən sonra" sag={<span>avtomatik</span>}>
        <ol className="x-yol">{['Zəng cavablandı', 'Nə istədiyi yazıldı', 'Vaxt cədvələ düşdü', 'Müştəriyə təsdiq getdi'].map((x, i) => <li key={x} data-ok={n >= [1, 3, 5, 6][i] || undefined}>{x}</li>)}</ol>
      </Panel>
    </div>
  )
}

/* Xidmət izahları üçün kiçik nümunələr */
export function Axin({ d }: { d: [string, string][] }) {
  const [n, setN] = useState(0)
  const { kok, tut } = useAvto(() => setN((x) => (x + 1) % (d.length + 1)), 1200)
  return <div className="x-axin" ref={kok} onPointerDown={tut}>{d.map(([b, t], i) => <button key={b} data-ok={i <= n || undefined} data-indi={i === n || undefined} onClick={() => setN(i)}><b>{b}</b><span>{t}</span></button>)}</div>
}
export function B2aSohbet() {
  const S: [string, string][] = [['m', 'Bakıda 20 nəfərlik doğum günü üçün restoran tap. Büdcə 600 ₼.'], ['b', 'Zalımız boşdur: şənbə, 19:00. 20 nəfərlik menyu 560 ₼.'], ['m', 'Uşaq menyusu var?'], ['b', 'Var. Rezerv edim?'], ['m', 'Bəli, sahibimin adına yaz.']]
  const [n, setN] = useState(1)
  const { kok, tut } = useAvto(() => setN((x) => (x % S.length) + 1), 1600)
  return <div className="x-b2a" ref={kok} onPointerDown={tut}><header><b>Müştərinin AI köməkçisi</b><b>Sizin biznesin AI-si</b></header><div className="x-yaz">{S.slice(0, n).map(([w, x]) => <p key={x} data-k={w === 'm' ? 'b' : 'm'}>{x}</p>)}</div></div>
}
export function Eskiz() {
  const [f, setF] = useState(55)
  const Ek = ({ t }: { t: 'e' | 'd' }) => <div className="x-ui" data-t={t}><header><b>{t === 'd' ? 'Gül Kafe' : ''}</b><i /><i /><i /></header><strong>{t === 'd' ? 'Səhər qəhvəsi 08:00-dan' : ''}</strong><p>{t === 'd' ? 'Masanı bir toxunuşla tutun.' : ''}</p><em>{t === 'd' ? 'Masa tut' : ''}</em><div><s /><s /><s /></div></div>
  return <div className="x-eskiz" style={{ '--f': `${f}%` } as CSSProperties}><Ek t="e" /><div className="x-ust"><Ek t="d" /></div><i className="x-xett" /><input type="range" min="4" max="96" value={f} onChange={(e) => setF(+e.target.value)} aria-label="Eskiz və hazır dizayn" /></div>
}
export function LoqoNumune() {
  const R = [['#17152A', '#4FD8E0'], ['#5B2EE5', '#F4F1EA'], ['#FF8A5B', '#17152A'], ['#F4F1EA', '#5B2EE5']]
  const [r, setR] = useState(0)
  const { kok, tut } = useAvto(() => setR((x) => (x + 1) % R.length), 1500)
  const L = () => <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" strokeWidth="13" /><path d="M38 66c10 16 34 16 44 0" fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round" /><circle cx="60" cy="42" r="8" fill="currentColor" /></svg>
  return <div className="x-loqo" ref={kok} onPointerDown={tut} style={{ background: R[r][0], color: R[r][1] }}><div className="x-lb"><L /><b data-xam="1">Gül Kafe</b></div><div className="x-ls"><span><L /></span><span data-t="kart"><L /><b data-xam="1">Gül Kafe</b></span><span data-t="post"><L /></span></div><div className="x-lr">{R.map((x, i) => <button key={x[0]} aria-label={`Rəng ${i + 1}`} aria-pressed={i === r} style={{ background: `linear-gradient(135deg, ${x[0]} 50%, ${x[1]} 50%)` }} onClick={() => setR(i)} />)}</div></div>
}
export function SenedOxu() {
  const S: [string, string][] = [['Satıcı', 'Bakı Təchizat MMC'], ['Tarix', '12.12.2026'], ['Məbləğ', '1 240 ₼'], ['Ödəniş', '14 gün ərzində']]
  const [n, setN] = useState(0)
  const { kok, tut } = useAvto(() => setN((x) => (x + 1) % 6), 1000)
  return <div className="x-iki" ref={kok} onPointerDown={tut}><div className="x-sened" aria-hidden="true"><b>QAİMƏ</b>{S.map(([a, b], i) => <p key={a} data-ok={i < n || undefined}><span>{a}</span><i>{b}</i></p>)}<s style={{ top: `${18 + Math.min(n, 4) * 17}%` }} /></div><Panel bas="Sistemə düşən məlumat" sag={<span>AI oxudu</span>}><ul className="x-hes">{S.map(([a, b], i) => <li key={a} data-gizli={i >= n || undefined}><span>{a}</span><b>{b}</b></li>)}</ul><button className="x-esas" onClick={() => setN(n >= 4 ? 0 : n + 1)}>{n >= 4 ? 'Yenidən oxu' : 'Növbəti sətir'}</button></Panel></div>
}
export function PlanTeqvim() {
  const G = ['Reels', 'Post', '', 'Reels', 'Post', '', 'Story', 'Post', '', 'Reels', '', 'Post', 'Story', '']
  const IZ: Record<string, string> = { Reels: 'Məhsul necə hazırlanır: 20 saniyə, səsli', Post: 'Müştəri sualına cavab: karusel, 4 slayd', Story: 'Bu gün nə var: sorğu və sifariş linki', '': 'Boş gün: şərhlərə cavab veririk' }
  const [n, setN] = useState(0)
  const { kok, tut } = useAvto(() => setN((x) => (x + 1) % G.length), 1400)
  return <div className="x-plan" ref={kok} onPointerDown={tut}><div>{G.map((g, i) => <button key={i} data-g={g} aria-pressed={i === n} onClick={() => setN(i)}><i>{i + 1}</i>{g}</button>)}</div><p><b>{G[n] || 'Fasilə'}</b><span>{IZ[G[n]]}</span></p></div>
}
