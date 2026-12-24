import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { YeniFooter, YeniFloat } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { Fiqur } from '../components/yeni/Fiqur'
import { SexsiSecim, sexsiLink, SEXSI_ILK } from '../components/yeni/SexsiSecim'
import { butunIsler, waLink } from '../data/vot'
import { smmPaketler, sexsiBrend, qiymetler, videolar, videoTerkibi, ayDuzulusu, sexsiQiymet, DAXIL_DEYIL, type Sechim, type SmmPaket } from '../data/smmPaketler'
import type { PaketSehife } from '../data/paketSehifeleri'
import { DIL, ld } from '../dil'
import { usePageSeo, SITE_URL } from '../hooks/usePageSeo'

// Bir SMM paketi haqqında hər şey: kimə uyğundur, ay necə keçir, nə daxildir, qonşu paketdən fərqi
const pul = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
const hamisi = [...smmPaketler, sexsiBrend]
const tap = (id: string) => hamisi.find((p) => p.id === id)!
// "Şəhər paketində olan hər şey" əvəzinə tam siyahı
const tam = (p: SmmPaket): string[] => {
  const i = smmPaketler.indexOf(p), oz = p.daxildir.filter((d) => !d.endsWith('paketində olan hər şey'))
  return i > 0 ? [...oz, ...tam(smmPaketler[i - 1]).filter((d) => !/hesabat|animasiyalı|görüş/.test(d))] : oz
}

function schema(m: PaketSehife, p: SmmPaket, q: number | null) {
  const url = `${SITE_URL}/${m.slug}`
  return [
    { '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#paket`, name: `${p.ad} SMM paketi`, description: m.description, url, provider: { '@id': `${SITE_URL}/#agency` }, areaServed: { '@type': 'City', name: 'Bakı' }, ...(q !== null ? { offers: { '@type': 'Offer', url, priceSpecification: { '@type': 'UnitPriceSpecification', price: q, priceCurrency: 'AZN', unitCode: 'MON' } } } : {}) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: m.faq.map((f) => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: f.c } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'SMM xidməti', item: `${SITE_URL}/smm-xidmeti` }, { '@type': 'ListItem', position: 2, name: p.ad, item: url }] },
  ]
}

export default function PaketSehifesi({ m }: { m: PaketSehife }) {
  const p = tap(m.id), sexsi = p === sexsiBrend, i = smmPaketler.indexOf(p)
  const [sec, setSec] = useState<Sechim>(sexsi ? SEXSI_ILK : { reels: p.reels, post: p.post, story: p.story })
  usePageSeo({ title: m.title, description: m.description, keywords: m.acarSozler.join(', '), path: `/${m.slug}` })
  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0) }, [])
  const q = sexsi ? sexsiQiymet(sec) : qiymetler.paket[p.id]
  const link = sexsi ? sexsiLink(sec) : waLink(`Salam, VOT! "${p.ad}" SMM paketi haqqında danışmaq istəyirəm.`)
  const v = videoTerkibi(p), ay = ayDuzulusu(sec.reels, sec.post)
  const qonsu = sexsi ? [] : [smmPaketler[i - 1], smmPaketler[i + 1]].filter(Boolean)
  const isler = m.isler.map((x) => butunIsler.find((b) => b.src.endsWith(`/${x}.mp4`))).filter((x) => !!x)
  const al = <a className="v-btn p-ag" href={link} target="_blank" rel="noopener">Bu paketi istəyirəm</a>
  const pdf = DIL === 'az' ? <a className="p-pdf" href={`/paketler/vot-${p.id}-paketi.pdf?v=2`} target="_blank" rel="noopener">PDF kimi yüklə</a> : null
  return (
    <div className="vy p-s" data-p={p.id}>
      <Menyu />
      <main>
        <section className="p-bas"><div className="v-wrap" data-fiqur>
          <div className="p-soz">
            <nav aria-label="Breadcrumb"><Link to="/smm-xidmeti">SMM xidməti</Link></nav>
            <h1>{p.ad}<small>{sexsi ? 'paketi' : 'SMM paketi'}</small></h1>
            <p className="p-gir">{m.giris}</p>
            {sexsi && <SexsiSecim s={sec} set={setSec} />}
            <div className="p-al"><p className="p-qiy">{q !== null ? <><b>{pul(q)} ₼</b><span>/ ay, Bakı üçün</span></> : <b>Qiyməti soruşun</b>}</p>{al}{pdf}</div>
          </div>
          <div className="p-fiq" aria-hidden="true"><Fiqur n={p.fiqur} /></div>
          {!sexsi && <dl className="p-say"><div><dd>{p.reels}</dd><dt>Reels</dt></div><div><dd>{p.post}</dd><dt>post</dt></div><div><dd>{p.story}</dd><dt>story</dt></div><div><dd>{p.cekilis[0]}</dd><dt>çəkiliş günü</dt></div><div><dd>{p.say}</dd><dt>platforma</dt></div></dl>}
        </div></section>

        <section className="v-sec"><div className="v-wrap">
          <h2 className="v-h2">Bu paket sizə uyğundurmu?</h2>
          <div className="p-uy">
            <div><h3>Uyğundur, əgər</h3><ul className="v-pk-s">{m.uygun.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3>Uyğun deyil, əgər</h3><ul>{m.deyil.map((x) => <li key={x.t}><p>{x.t}</p>{x.bax && <Link to={tap(x.bax).yol}>{`${tap(x.bax).ad} paketinə baxın`}</Link>}</li>)}</ul></div>
          </div>
        </div></section>

        <section className="v-sec v-dark p-ayb"><div className="v-wrap">
          <div><h2 className="v-h2">Ayınız belə görünür</h2>
            <p className="v-lead">Nümunə düzülüşdür. Dəqiq günləri kontent planında birlikdə seçirik.</p>
            <ul className="p-izah"><li data-g="r"><b>{sec.reels}</b> Reels</li><li data-g="p"><b>{sec.post}</b> post</li><li data-g="s"><b>{sec.story}</b> story</li></ul></div>
          <ol className="p-teq" aria-label="28 günlük nümunə təqvim">{ay.map((g, n) => <li key={n} data-g={g} aria-label={`${n + 1}: ${{ '': 'story', r: 'Reels', p: 'post', rp: 'Reels, post' }[g]}`}><i>{n + 1}</i>{Math.floor(((n + 1) * sec.story) / 28) > Math.floor((n * sec.story) / 28) && <em />}</li>)}</ol>
        </div></section>

        <section className="v-sec"><div className="v-wrap p-iki">
          <div><h2 className="v-h2">Nə dəyişəcək?</h2><dl className="p-dey">{m.deyisir.map((d) => <div key={d.b}><dt>{d.b}</dt><dd>{d.t}</dd></div>)}</dl></div>
          <div className="p-dax"><h2>Paketə nə daxildir</h2><ul className="v-pk-s">{[p.cekilis, p.platforma, ...tam(p)].map((d) => <li key={d}>{d}</li>)}</ul>
            {!sexsi && <><h3>Videoların tərkibi</h3><ul className="p-vid">{videolar.filter((x) => v[x.id]).map((x) => <li key={x.id}><b>{v[x.id]}</b><span>{x.ad}<small>{x.t}</small></span></li>)}</ul></>}</div>
        </div></section>

        <section className="v-sec p-ilk"><div className="v-wrap">
          <h2 className="v-h2">İlk ay necə keçir?</h2>
          <ol>{m.hefte.map((h, n) => <li key={h.b}><span>{['1-ci həftə', '2-ci həftə', '3-cü həftə', '4-cü həftə'][n]}</span><h3>{h.b}</h3><p>{h.t}</p></li>)}</ol>
        </div></section>

        <section className="v-sec"><div className="v-wrap">
          <h2 className="v-h2">Çəkdiyimiz videolardan</h2>
          <div className="p-isl">{isler.map((x) => <figure key={x.src} data-uf={x.uf}><video src={x.src} poster={x.poster} controls playsInline preload="none" aria-label={`${x.musteri}: ${x.ne}`} /><figcaption><b>{x.musteri}</b>{x.ne}</figcaption></figure>)}</div>
        </div></section>

        <section className="v-sec p-ust"><div className="v-wrap p-uy">
          <div><h2>Qiymətə daxil deyil</h2><ul className="v-pk-s p-yox">{DAXIL_DEYIL.map((d) => <li key={d}>{d}</li>)}</ul></div>
          <div><h2>Rayonlar üçün</h2><p>Qiymət Bakı üçündür. Rayonlar üçün fərqlidir: şəhərinizi yazın, dəqiq məbləği deyək.</p><a className="v-link" href={waLink('Salam, VOT! Rayondanam, SMM paketinin qiymətini bilmək istəyirəm.')} target="_blank" rel="noopener">Rayon qiymətini soruşun</a></div>
        </div></section>

        {qonsu.length > 0 && <section className="v-sec p-ust"><div className="v-wrap">
          <h2 className="v-h2">Bir pillə aşağı, bir pillə yuxarı</h2>
          <div className="p-qon" data-n={qonsu.length}>{qonsu.map((x) => {
            const f = qiymetler.paket[x.id]! - qiymetler.paket[p.id]!, isare = (n: number) => `${n > 0 ? '+' : '−'}${pul(Math.abs(n))}`
            return <Link key={x.id} to={x.yol} data-p={x.id}><img src={`/seher/g/${x.fiqur}-k.webp`} alt="" loading="lazy" /><div><h3>{x.ad}</h3><p className="p-frq"><b>{`${isare(f)} ₼`}</b><span>{`${isare(x.reels - p.reels)} Reels`}</span><span>{`${isare(x.post - p.post)} post`}</span>{x.story !== p.story && <span>{`${isare(x.story - p.story)} story`}</span>}</p><p>{x.soz}</p></div></Link>
          })}</div>
        </div></section>}

        <section className="v-sec p-ust"><div className="v-wrap v-faq">
          <h2 className="v-h2">Tez-tez verilən suallar</h2>
          <div className="p-faq">{m.faq.map((f, n) => <details key={f.s} open={n === 0}><summary>{f.s}</summary><p>{f.c}</p></details>)}</div>
        </div></section>

        <section className="p-son"><div className="v-wrap">
          <div><h2>{`${p.ad} paketi ilə başlayaq?`}</h2><p>Yazın, qısa söhbətdə paketin sizə uyğun olub-olmadığını açıq deyək.</p></div>
          <div className="p-al"><p className="p-qiy">{q !== null ? <><b>{pul(q)} ₼</b><span>/ ay, Bakı üçün</span></> : <b>Qiyməti soruşun</b>}</p>{al}<Link className="p-pdf" to="/smm-xidmeti#paketler">Bütün paketlər</Link></div>
        </div></section>
      </main>
      <YeniFooter /><YeniFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(schema(m, p, sexsi ? null : q)) }} />
    </div>
  )
}
