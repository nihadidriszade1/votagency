import { useEffect } from 'react'
import { Link } from 'react-router'
import { YeniFooter, YeniFloat, Personaj } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import ResmiElaqe from '../components/yeni/ResmiElaqe'
import { rehberler } from '../data/rehberler'
import { MESLEHET_SEO } from '../data/meslehetSeo'
import { ld } from '../dil'
import { usePageSeo, SITE_URL } from '../hooks/usePageSeo'

const schema = [
  { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Məsləhətlər', description: MESLEHET_SEO.description, url: SITE_URL + MESLEHET_SEO.path, inLanguage: 'az', publisher: { '@id': `${SITE_URL}/#agency` },
    mainEntity: { '@type': 'ItemList', itemListElement: rehberler.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.h1, url: `${SITE_URL}/${r.slug}` })) } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana səhifə', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Məsləhətlər', item: SITE_URL + MESLEHET_SEO.path }] },
]

export default function MeslehetlerSehifesi() {
  usePageSeo(MESLEHET_SEO)
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="vy">
      <Menyu />
      <main>
        <section className="v-dark v-xhero"><div className="v-wrap">
          <nav aria-label="Breadcrumb"><ol className="v-bc"><li><Link to="/">Ana səhifə</Link></li><li aria-hidden="true">/</li><li aria-current="page">Məsləhətlər</li></ol></nav>
          <h1 className="v-h1">Məsləhətlər</h1>
          <p className="v-lead">Sistem və ya agentlik seçməzdən əvvəl oxuyun. Hər yazı əvvəl qısa cavabla başlayır, sonra cədvəl və nümunə verir.</p>
          <Personaj slug="meslehetler" />
        </div></section>
        <section className="v-sec" aria-label="Bütün məsləhətlər"><div className="v-wrap v-rmetn">
          {rehberler.map((r) => (
            <section key={r.slug}>
              <h2><Link className="v-mlink" to={`/${r.slug}`}>{r.h1}</Link></h2>
              <p>{r.cavab}</p>
              <p><Link className="v-link" to={`/${r.slug}`}>Tam oxuyun</Link></p>
            </section>
          ))}
        </div></section>
        <ResmiElaqe movzu="Məsləhətlər" />
      </main>
      <YeniFooter /><YeniFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(schema) }} />
    </div>
  )
}
