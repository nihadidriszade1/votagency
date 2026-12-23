import { Link } from 'react-router'
import { YeniFooter } from './Qabiq'
import ResmiElaqe from './ResmiElaqe'
import { demoMetn } from '../../data/demoMetn'
import { sistemler, waLink } from '../../data/vot'
import { SITE_URL } from '../../hooks/usePageSeo'

// Demo səhifələrinin altı: izah, uyğun xidmətə keçid, digər demolar və əlaqə.
export default function DemoAlt({ slug }: { slug: string }) {
  const m = demoMetn[slug]
  const s = sistemler.find((x) => x.demo === `/demo/${slug}`)
  if (!m || !s) return null
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: `${s.ad}: canlı demo`, description: m.metn, url: `${SITE_URL}/demo/${slug}`,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'az', provider: { '@id': `${SITE_URL}/#agency` },
  }
  return (
    <div className="vy v-demoalt">
      <section className="v-sec" aria-labelledby="demo-izah">
        <div className="v-wrap v-rmetn">
          <section>
            <h2 id="demo-izah">{m.basliq}</h2>
            <p>{m.metn}</p>
          </section>
          <section>
            <h2>{s.ad}: gündəlik işdə nə dəyişir?</h2>
            <ul className="v-dsiyahi">{s.bacarir.map((b) => <li key={b}>{b}</li>)}</ul>
            <p>Kimə uyğundur: {s.kime.charAt(0).toLowerCase() + s.kime.slice(1)}.</p>
          </section>
          <section>
            <h2>Real sistem demodan nə ilə fərqlənir?</h2>
            <p>{m.real}</p>
            <div className="v-cta">
              <Link className="v-btn v-btn--p" to={m.xidmet}>{m.xidmetAd} haqqında</Link>
              <a className="v-btn v-btn--k" href={waLink(`Salam, VOT! "${s.ad}" demosuna baxdım, sualım var.`)} target="_blank" rel="noopener">WhatsApp-da soruşun</a>
            </div>
          </section>
        </div>
      </section>
      <ResmiElaqe movzu={`${s.ad} demosu`} />
      <nav className="v-sec v-xdiger" aria-label="Digər demolar" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="v-h2">Digər demolar</h2>
          <ul>{sistemler.filter((x) => x.demo !== s.demo).map((x) => <li key={x.demo}><Link to={x.demo}>{x.ad} <i aria-hidden="true">→</i></Link></li>)}</ul>
        </div>
      </nav>
      <YeniFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}
