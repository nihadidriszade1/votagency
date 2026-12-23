import { useEffect } from 'react'
import { Link } from 'react-router'
import { YeniFooter, YeniFloat, Personaj } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { waLink } from '../data/vot'
import { type Rehber } from '../data/rehberler'
import ResmiElaqe from '../components/yeni/ResmiElaqe'
import { DIL, ld } from '../dil'
import { usePageSeo, SITE_URL } from '../hooks/usePageSeo'

// Bir müştəri sualına cavab verən səhifə: qısa cavab → izah, siyahı və müqayisə → suallar → keçidlər.

const AYLAR = DIL === 'en' ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : DIL === 'ru' ? ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'] : ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr']
const tarixYaz = (t: string) => {
  const [il, ay, gun] = t.split('-').map(Number)
  return `${gun} ${AYLAR[ay - 1]} ${il}`
}

function schema(r: Rehber) {
  const url = `${SITE_URL}/${r.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: r.h1,
      description: r.description,
      url,
      mainEntityOfPage: url,
      inLanguage: 'az',
      image: `${SITE_URL}/og-seher.jpg`,
      datePublished: '2026-12-23',
      dateModified: r.tarix,
      author: { '@type': 'Organization', '@id': `${SITE_URL}/#agency`, name: 'VOT Agency', url: `${SITE_URL}/` },
      publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#agency`, name: 'VOT Agency' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: r.faq.map((f) => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: f.c } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana səhifə', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: r.ad, item: url },
      ],
    },
  ]
}

export default function RehberSehifesi({ r }: { r: Rehber }) {
  usePageSeo({ title: r.title, description: r.description, keywords: `${r.acarSozler.join(', ')}, VOT Agency, Bakı, Azərbaycan`, path: `/${r.slug}` })
  useEffect(() => { window.scrollTo(0, 0) }, [r.slug])
  const wa = waLink(`Salam, VOT! "${r.h1}" səhifəsini oxudum, sualım var.`)

  return (
    <div className="vy">
      <Menyu />
      <main>
        <article>
          <header className="v-dark v-xhero">
            <div className="v-wrap">
              <nav aria-label="Breadcrumb">
                <ol className="v-bc">
                  <li><Link to="/">Ana səhifə</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{r.ad}</li>
                </ol>
              </nav>
              <h1 className="v-h1 v-rh1">{r.h1}</h1>
              <p className="v-lead v-rcavab">{r.cavab}</p>
              <div className="v-cta">
                {r.duyme && (r.duyme.link.startsWith('http')
                  ? <a className="v-btn v-btn--p" href={r.duyme.link} target="_blank" rel="noopener">{r.duyme.ad}</a>
                  : <Link className="v-btn v-btn--p" to={r.duyme.link}>{r.duyme.ad}</Link>)}
                <a className="v-btn v-btn--s" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp-da soruşun</a>
              </div>
              <p className="v-rtarix">VOT Agency · <time dateTime={r.tarix}>{tarixYaz(r.tarix)}</time></p>
              <Personaj slug={r.slug} />
            </div>
          </header>

          <div className="v-sec">
            <div className="v-wrap v-rmetn">
              {r.bolmeler.map((b) => (
                <section key={b.h}>
                  <h2>{b.h}</h2>
                  {b.p?.map((p) => <p key={p}>{p}</p>)}
                  {b.siyahi && (
                    <ul className="v-rsiyahi">
                      {b.siyahi.map((s) => <li key={s.b}><h3>{s.b}</h3><p>{s.t}</p></li>)}
                    </ul>
                  )}
                  {b.cedvel && (
                    <div className="v-rcedvel" role="region" aria-label={b.h} tabIndex={0}>
                      <table>
                        <thead><tr>{b.cedvel.bas.map((x, i) => (x ? <th key={i} scope="col">{x}</th> : <td key={i} />))}</tr></thead>
                        <tbody>
                          {b.cedvel.setir.map((s) => (
                            <tr key={s[0]}>{s.map((x, i) => (i === 0 ? <th key={i} scope="row">{x}</th> : <td key={i}>{x}</td>))}</tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
              <section>
                <h2>Tez-tez verilən suallar</h2>
                <div className="v-rfaq">
                  {r.faq.map((f) => <div key={f.s}><h3>{f.s}</h3><p>{f.c}</p></div>)}
                </div>
              </section>
            </div>
          </div>
        </article>

        <nav className="v-sec v-xdiger" aria-label="Bu mövzuda" style={{ paddingTop: 0 }}>
          <div className="v-wrap">
            <h2 className="v-h2">Bu mövzuda</h2>
            <ul>{r.bagli.map((b) => <li key={b.link}><Link to={b.link}>{b.ad} <i aria-hidden="true">→</i></Link></li>)}</ul>
          </div>
        </nav>
      </main>
      <ResmiElaqe movzu={r.ad} />
      <YeniFooter />
      <YeniFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(schema(r)) }} />
    </div>
  )
}
