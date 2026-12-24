import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { YeniFooter, YeniFloat } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { Fiqur } from '../components/yeni/Fiqur'
import { AiZeng, Axin, B2aSohbet, Eskiz, LoqoNumune, PlanTeqvim, SenedOxu } from '../components/yeni/Canli'
import { waLink } from '../data/vot'
import { izahlar, type Izah } from '../data/izahlar'
import { izahDerin } from '../data/izahDerin'
import Bolmeler from '../components/yeni/Bolmeler'
import { ld } from '../dil'
import { usePageSeo, SITE_URL } from '../hooks/usePageSeo'

const NUMUNE: Record<Izah['numune'], ReactNode> = {
  loqo: <LoqoNumune />, eskiz: <Eskiz />, plan: <PlanTeqvim />, zeng: <AiZeng />, sened: <SenedOxu />, b2a: <B2aSohbet />,
  inteqrasiya: <Axin d={[['Sayt', 'Sifariş gəldi: 2 məhsul'], ['CRM', 'Müştəri kartı açıldı'], ['Anbar', 'Qalıqdan 2 ədəd silindi'], ['Mühasibatlıq', 'Qaimə yazıldı'], ['WhatsApp', 'Müştəriyə təsdiq getdi']]} />,
  n8n: <Axin d={[['Müraciət', 'Instagram-dan mesaj gəldi'], ['AI addımı', 'Mövzu: qiymət sualı'], ['Cədvəl', 'Ad və nömrə yazıldı'], ['Menecer', 'Telegram-a xəbər getdi'], ['Xatırlatma', '1 saat cavab yoxdursa, yenidən yazır']]} />,
}
export default function IzahSehifesi({ m }: { m: Izah }) {
  const d = izahDerin[m.slug], faq = [...m.faq, ...d.faq]
  usePageSeo({ title: m.title, description: m.description, keywords: m.acarSozler.join(', '), path: `/${m.slug}` })
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const url = `${SITE_URL}/${m.slug}`, link = waLink(`Salam, VOT! ${m.ad} haqqında məlumat almaq istəyirəm.`)
  return (
    <div className="vy p-s z-s" data-r={m.reng}>
      <Menyu />
      <main>
        <section className="p-bas"><div className="v-wrap" data-fiqur>
          <div className="p-soz"><nav aria-label="Breadcrumb"><a href="/#a-z">Bütün xidmətlər</a></nav><h1>{m.ad}</h1><p className="z-qisa">{m.qisa}</p><div className="p-al"><a className="v-btn p-ag" href={link} target="_blank" rel="noopener">Bizimlə əlaqə saxlayın</a><a className="p-pdf" href="#numune">Nümunəyə baxın</a></div></div>
          <div className="p-fiq" aria-hidden="true"><Fiqur n={m.fiqur} /></div>
        </div></section>
        <section className="v-sec z-num" id="numune"><div className="v-wrap"><div><h2 className="v-h2">Bu nə deməkdir?</h2><p className="v-lead">{m.izah}</p></div><div className="z-seh">{NUMUNE[m.numune]}<p>{m.numuneIzah}</p></div></div></section>
        <section className="v-sec p-ust"><div className="v-wrap p-iki"><div><h2 className="v-h2">Nə alırsınız?</h2><dl className="p-dey">{m.alirsiniz.map((d) => <div key={d.b}><dt>{d.b}</dt><dd>{d.t}</dd></div>)}</dl></div><div className="p-dax"><h2>Kimə lazımdır</h2><ul className="v-pk-s">{m.kime.map((k) => <li key={k}>{k}</li>)}</ul></div></div></section>
        <section className="v-sec p-ust"><div className="v-wrap v-rmetn"><Bolmeler b={d.bolmeler} /></div></section>
        <section className="v-sec p-ust"><div className="v-wrap"><h2 className="v-h2">İşimizə baxın</h2><div className="z-is">{m.is.map((x) => { const ic = <>{x.sekil && <img src={x.sekil} alt="" loading="lazy" />}<b>{x.ad}</b><span>{x.t}</span></>; return x.link.startsWith('http') ? <a key={x.ad} href={x.link} target="_blank" rel="noopener">{ic}</a> : <Link key={x.ad} to={x.link}>{ic}</Link> })}</div></div></section>
        <section className="v-sec p-ust"><div className="v-wrap v-faq"><h2 className="v-h2">Tez-tez verilən suallar</h2><div className="p-faq">{faq.map((f, i) => <details key={f.s} open={i === 0}><summary>{f.s}</summary><p>{f.c}</p></details>)}</div></div></section>
        <nav className="v-sec v-xdiger p-ust" aria-label="Bu mövzuda"><div className="v-wrap"><h2 className="v-h2">Bu mövzuda</h2><ul>{d.bagli.map((x) => <li key={x.link}><Link to={x.link}>{x.ad} <i aria-hidden="true">→</i></Link></li>)}</ul></div></nav>
        <nav className="v-sec v-xdiger p-ust" aria-label="Digər xidmətlər"><div className="v-wrap"><h2 className="v-h2">Digər xidmətlər</h2><ul>{izahlar.filter((x) => x.slug !== m.slug).map((x) => <li key={x.slug}><Link to={`/${x.slug}`}>{x.ad} <i aria-hidden="true">→</i></Link></li>)}</ul></div></nav>
        <section className="p-son"><div className="v-wrap"><div><h2>İşinizə baxaq?</h2><p>Nə lazım olduğunu yazın, uyğun olub-olmadığını açıq deyək.</p></div><div className="p-al"><a className="v-btn p-ag" href={link} target="_blank" rel="noopener">Bizimlə əlaqə saxlayın</a><a className="p-pdf" href="/#qiymetler">Qiymətlər</a></div></div></section>
      </main>
      <YeniFooter /><YeniFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld([{ '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#xidmet`, name: m.ad, description: m.description, url, provider: { '@id': `${SITE_URL}/#agency` }, areaServed: { '@type': 'Country', name: 'Azərbaycan' } }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: f.c } })) }]) }} />
    </div>
  )
}
