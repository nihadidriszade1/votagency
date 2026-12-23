import { useMemo, useState } from 'react'
import { WHATSAPP } from '../../data/vot'
import { t } from '../../dil'
import { smmPaketler, videolar, platformalar, elaveler, type Qiymetler, type SmmPaket } from '../../data/smmPaketler'

// "Öz şəhərini qur": hər Reels, post və story şəhərdə bir pəncərə yandırır, hər xidmət öz personajını gətirir.
type Secim = { v: Record<string, number>; post: number; story: number; pl: string[]; el: string[] }
const BOS: Secim = { v: { danisiq: 0, mehsul: 0, film: 0, animasiya: 0 }, post: 0, story: 0, pl: ['Instagram'], el: [] }
const pul = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
const paketden = (p: SmmPaket): Secim => {
  const an = { seher: 1, paytaxt: 2 }[p.id] ?? 0, film = p.id === 'paytaxt' ? 2 : 0, d = Math.ceil((p.reels - an - film) / 2)
  return { v: { danisiq: d, mehsul: p.reels - an - film - d, film, animasiya: an }, post: p.post, story: p.story, pl: platformalar.slice(0, p.say), el: p.id === 'mehelle' ? [] : p.id === 'paytaxt' ? ['reklam', 'cavab', 'catbot'] : ['reklam', 'cavab'] }
}
const videoSay = (s: Secim) => Object.values(s.v).reduce((a, b) => a + b, 0)
// Seçimin hamısını əhatə edən ən kiçik hazır paket
const uygun = (s: Secim) => smmPaketler.find((p) => {
  const x = paketden(p)
  return videoSay(s) > 0 && videoSay(s) <= p.reels && s.v.film <= x.v.film && s.v.animasiya <= x.v.animasiya && s.post <= p.post && s.story <= p.story && s.pl.length <= p.say && s.pl.every((a) => x.pl.includes(a)) && s.el.every((e) => x.el.includes(e))
})

// Binalar: [x, en, hündürlük, sütun, sıra]
const BINA: [number, number, number, number, number][] = [[14, 58, 96, 3, 5], [80, 46, 138, 2, 7], [134, 62, 112, 3, 6], [382, 60, 150, 3, 8], [450, 48, 104, 2, 5], [506, 64, 128, 3, 7], [578, 48, 84, 2, 4]]
const YER = 250
const PENCERE = BINA.flatMap(([x, w, h, c, r]) => Array.from({ length: c * r }, (_, i) => ({ x: x + 9 + (i % c) * ((w - 18 - 9) / (c - 1)), y: YER - h + 13 + Math.floor(i / c) * ((h - 24) / r) })))
  .map((p, i) => ({ ...p, s: (i * 37) % 101 })).sort((a, b) => a.s - b.s)
const ALOV = ['M204 250C200 190 214 130 246 84c10 40 16 104 12 166z', 'M262 250c-2-74 8-142 40-196 18 52 24 124 16 196z', 'M322 250c4-60 2-118 18-150 24 36 36 92 32 150z']

function Say({ ad, izah, n, ad1, set, max = 20, add = 1 }: { ad: string; izah: string; n: number; ad1?: string; set: (n: number) => void; max?: number; add?: number }) {
  return (
    <div className="v-qr-s"><div><b>{ad}</b><p>{izah}</p></div>
      <div className="v-qr-n"><button aria-label={`Azalt: ${ad}`} disabled={n === 0} onClick={() => set(Math.max(0, n - add))}>−</button><output aria-label={ad1 ?? ad}>{n}</output><button aria-label={`Artır: ${ad}`} disabled={n >= max} onClick={() => set(Math.min(max, n + add))}>+</button></div>
    </div>
  )
}

export default function SmmQurucu({ q }: { q: Qiymetler }) {
  const [s, setS] = useState<Secim>(() => paketden(smmPaketler[0]))
  const [ad, setAd] = useState('')
  const h = q.hisse, vs = videoSay(s)
  const setirler = useMemo(() => {
    const o: { ad: string; say: string; q: number | null }[] = []
    const elave = (a: string, n: number, id: string) => { if (n) o.push({ ad: a, say: `${n}`, q: h[id] === null ? null : h[id]! * n }) }
    videolar.forEach((v) => elave(v.ad, s.v[v.id], v.id)); elave('Post', s.post, 'post'); elave('Story', s.story, 'story')
    if (s.pl.length) o.push({ ad: 'Platforma', say: s.pl.join(', '), q: h.platforma === null ? null : h.platforma * Math.max(0, s.pl.length - 1) })
    elaveler.filter((e) => s.el.includes(e.id)).forEach((e) => o.push({ ad: e.ad, say: 'Var', q: h[e.id] }))
    return o
  }, [s, h])
  const cem = setirler.some((x) => x.q === null) ? null : setirler.reduce((a, x) => a + x.q!, 0)
  const pk = uygun(s), pq = pk ? q.paket[pk.id] : null
  const dolu = vs + s.post + s.story + s.el.length > 0
  const deyis = (k: 'pl' | 'el', x: string) => setS((e) => ({ ...e, [k]: e[k].includes(x) ? e[k].filter((y) => y !== x) : [...e[k], x] }))
  const isiq = [...Array(vs).fill('v'), ...Array(s.post).fill('o'), ...Array(s.story).fill('t')]
  const kimler: [boolean, string, string][] = [[vs > 0, 'pisik', 'Çəkiliş'], [s.post > 0, 'tovuz', 'Dizayn'], [s.story > 0, 'p-xoruz', 'Story'], [s.pl.length > 1, 'ahtapot', 'Platformalar'], [s.el.includes('reklam'), 'tulku', 'Reklam'], [s.el.includes('cavab'), 'it', 'Şərhlər'], [s.el.includes('catbot'), 'tutuqusu', 'Çatbot']]
  const mesaj = [t('Salam, VOT! Öz paketimi yığdım.'), ad && `${t('Biznes')}: ${ad}`, ...setirler.map((x) => `${t(x.ad)}: ${x.say === 'Var' ? t('Var') : x.say}`), cem !== null && `${t('Cəmi')}: ${pul(cem)} ₼`].filter(Boolean).join('\n')
  return (
    <section className="v-sec v-dark v-qr" id="oz-paketim" aria-labelledby="h-qurucu">
      <div className="v-wrap">
        <div className="v-qr-b"><h2 id="h-qurucu" className="v-h2">Öz şəhərinizi qurun</h2>
          <p className="v-lead">Hər video, post və story şəhərinizdə bir pəncərə yandırır. Lazım olanı seçin, qiyməti dərhal görün.</p></div>
        <div className="v-qr-g">
          <div className="v-qr-sol">
            <div className="v-qr-h" role="group" aria-label="Haradan başlayaq?"><span>Haradan başlayaq?</span>
              {smmPaketler.map((p) => <button key={p.id} onClick={() => setS(paketden(p))}>{p.ad}</button>)}<button onClick={() => setS(BOS)}>Sıfırdan</button></div>
            <h3>Videolar</h3>
            {videolar.map((v) => <Say key={v.id} ad={v.ad} izah={v.t} n={s.v[v.id]} set={(n) => setS((e) => ({ ...e, v: { ...e.v, [v.id]: n } }))} />)}
            <h3>Səhifənin gündəlik işi</h3>
            <Say ad="Post" izah="Brendinizin rəngində şəkil və ya karusel" n={s.post} max={30} set={(n) => setS({ ...s, post: n })} />
            <Say ad="Story" izah="Günün xəbəri, sual, sifariş linki" n={s.story} max={32} add={2} set={(n) => setS({ ...s, story: n })} />
            <h3>Harada paylaşaq?</h3>
            <div className="v-qr-c">{platformalar.map((p) => <button key={p} aria-pressed={s.pl.includes(p)} onClick={() => deyis('pl', p)}>{p}</button>)}</div>
            <h3>Əlavə güc</h3>
            <div className="v-qr-e">{elaveler.map((e) => <button key={e.id} aria-pressed={s.el.includes(e.id)} onClick={() => deyis('el', e.id)}><b>{e.ad}</b><span>{e.t}</span></button>)}</div>
          </div>
          <div className="v-qr-sag">
            <div className="v-qr-sehne" aria-hidden="true">
              <svg viewBox="0 0 640 262" preserveAspectRatio="xMidYMax slice">
                <circle cx="500" cy="46" r="20" fill="#F4F1EA" opacity={dolu ? 0.9 : 0.35} />
                {ALOV.map((d, i) => <path key={d} d={d} fill="#2B2650" stroke={['#9A78FF', '#4FD8E0', '#FF8A5B'][i]} strokeWidth="2" style={{ fillOpacity: 1, strokeOpacity: isiq.length > 12 * i ? 1 : 0.2 }} />)}
                {BINA.map(([x, w, y]) => <rect key={x} x={x} y={YER - y} width={w} height={y + 12} rx="5" fill="#2B2650" />)}
                {PENCERE.map((p, i) => <rect key={i} className="v-qr-p" data-r={isiq[i]} x={p.x} y={p.y} width="9" height="8" rx="1.5" />)}
                {ad.trim() && <g><rect x={320 - Math.min(150, 26 + ad.trim().length * 6.6)} y="8" width={Math.min(300, 52 + ad.trim().length * 13.2)} height="36" rx="9" fill="#17132A" stroke="#4FD8E0" strokeWidth="2.5" /><text data-xam="1" x="320" y="33" textAnchor="middle" fill="#4FD8E0" fontSize="20" fontWeight="700">{ad.trim().slice(0, 19)}</text></g>}
              </svg>
              <div className="v-qr-kim">{kimler.filter((k) => k[0]).map(([, f, a]) => <figure key={f}><img src={`/seher/r/${f}.webp`} alt="" /><figcaption>{a}</figcaption></figure>)}</div>
            </div>
            <div className="v-qr-hes">
              <label className="v-qr-ad"><span>Biznesinizin adı</span><input id="qr-ad" value={ad} maxLength={40} onChange={(e) => setAd(e.target.value)} placeholder="Lövhədə yanacaq" autoComplete="organization" /></label>
              <ul>{setirler.map((x) => <li key={x.ad}><span>{x.ad}</span><b>{x.say}</b></li>)}</ul>
              <div className="v-qr-cem" aria-live="polite"><span>Cəmi</span>{cem !== null ? <b>{pul(cem)} ₼<i> / ay</i></b> : <b className="v-pk-bos">Qiymət</b>}</div>
              {pk && (pq !== null && cem !== null
                ? (pq < cem ? <p className="v-qr-ipucu"><b>{`${pk.ad} paketi ${pul(cem - pq)} ₼ ucuz başa gəlir.`}</b> Seçdiklərinizin hamısı onun içindədir. <a href="#paketler">Paketə baxın</a></p> : null)
                : <p className="v-qr-ipucu"><b>{`Bu seçim ${pk.ad} paketinə sığır.`}</b> Hazır paket daha ucuz olsa, burada özümüz deyəcəyik. <a href="#paketler">Paketə baxın</a></p>)}
              <a className="v-btn v-btn--p" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mesaj)}`} target="_blank" rel="noopener" aria-disabled={!dolu}>Paketimi WhatsApp-a göndər</a>
              <p className="v-qr-q">Qiymət bir ay və Bakı üçündür: ssenari, çəkiliş, montaj və paylaşım daxildir. Model haqqı və reklam büdcəsi daxil deyil. Rayonlar üçün qiymət fərqlidir.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
