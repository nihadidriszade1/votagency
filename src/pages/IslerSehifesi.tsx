import { useEffect } from 'react'
import { Link } from 'react-router'
import { YeniFooter, YeniFloat, Personaj } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { waLink } from '../data/vot'
import { numuneler } from '../data/rehberler'
import { ISLER_SEO } from '../data/islerSeo'
import { ld } from '../dil'
import { usePageSeo, SITE_URL } from '../hooks/usePageSeo'

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: ISLER_SEO.title,
    description: ISLER_SEO.description,
    url: SITE_URL + ISLER_SEO.path,
    inLanguage: 'az',
    publisher: { '@id': `${SITE_URL}/#agency` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: numuneler.map((n, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'CreativeWork', name: `${n.ad}: ${n.nov}`, description: `${n.tapsiriq} ${n.tehvil}`, creator: { '@id': `${SITE_URL}/#agency` }, ...(n.link ? { url: n.link.url } : {}) },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana səhifə', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Gördüyümüz işlər', item: SITE_URL + ISLER_SEO.path },
    ],
  },
]

export default function IslerSehifesi() {
  usePageSeo(ISLER_SEO)
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="vy">
      <Menyu />
      <main>
        <section className="v-dark v-xhero">
          <div className="v-wrap">
            <nav aria-label="Breadcrumb">
              <ol className="v-bc">
                <li><Link to="/">Ana səhifə</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Gördüyümüz işlər</li>
              </ol>
            </nav>
            <h1 className="v-h1">Gördüyümüz işlər</h1>
            <p className="v-lead">Hər işdə tapşırıq, etdiyimiz iş və təhvil verdiyimiz nəticə. Videoya səsli baxın, saytları açıb özünüz yoxlayın.</p>
              <Personaj slug={'gorduyumuz-isler'} />
          </div>
        </section>
        <section className="v-sec" aria-label="Nümunələr">
          <div className="v-wrap v-nlar">
            {numuneler.map((n) => (
              <article className="v-nu" key={n.ad}>
                <div>
                  <h2 className="v-h2">{n.ad}</h2>
                  <p className="v-nov">{n.nov}</p>
                  <dl>
                    <div><dt>Tapşırıq</dt><dd>{n.tapsiriq}</dd></div>
                    <div><dt>Nə etdik</dt><dd><ul>{n.is.map((i) => <li key={i}>{i}</li>)}</ul></dd></div>
                    <div><dt>Təhvil verdik</dt><dd>{n.tehvil}{n.link && <> <a href={n.link.url} target="_blank" rel="noopener">{n.link.ad}</a></>}</dd></div>
                  </dl>
                </div>
                {n.video && (
                  <video className={n.video.uf ? 'uf' : ''} src={n.video.src} poster={n.video.poster} controls playsInline preload="none" aria-label={n.video.izah} />
                )}
              </article>
            ))}
          </div>
        </section>
        <section className="v-sec v-brand v-xcta" aria-labelledby="cta">
          <div className="v-wrap">
            <h2 id="cta" className="v-h2">Sizin üçün nə hazırlayaq?</h2>
            <p className="v-lead">Yazın, işinizə baxaq və nədən başlamağın düzgün olduğunu deyək.</p>
            <div className="v-cta">
              <a className="v-btn v-btn--w" href={waLink('Salam, VOT! İşlərinizə baxdım, layihəm haqqında danışmaq istəyirəm.')} target="_blank" rel="noopener noreferrer">WhatsApp-da yazın</a>
              <a className="v-btn v-btn--o" href="/#elaqe">Formu doldurun</a>
            </div>
          </div>
        </section>
      </main>
      <YeniFooter />
      <YeniFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(schema) }} />
    </div>
  )
}
