import { useEffect } from 'react'
import { YeniFooter, YeniFloat, TEL_GOSTER, TEL_URL } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { EMAIL, INSTAGRAM, IS_SAATI, LINKEDIN, TIKTOK, waLink } from '../data/vot'
import { ELAQE_SEO } from '../data/elaqeSeo'
import { ld } from '../dil'
import { usePageSeo } from '../hooks/usePageSeo'

const XERITE = 'https://www.google.com/maps/search/?api=1&query=40.402027,49.860142'
const SAYT = 'https://www.votagency.info.az'

const suallar: [string, string][] = [
  ['VOT Agency-nin nömrəsi neçədir?', 'VOT Agency-nin bir rəsmi nömrəsi var: 070 544 80 01. Həm zəng, həm də WhatsApp üçündür.'],
  ['Ofis haradadır?', 'Bakıda, Fətəli Xan Xoyski prospekti 108, Gənclik metrosunun yaxınlığında. Görüş üçün əvvəlcədən yazın və ya zəng edin.'],
  ['Hansı saatlarda işləyirsiniz?', 'Bazar ertəsindən şənbəyə qədər, 09:00–19:00. Bazar günü bağlıdır.'],
  ['Rəsmi sosial media hesablarınız hansılardır?', 'Instagram-da @votagency_, LinkedIn-də VOT Agency şirkət səhifəsi, TikTok-da @votmediagroup.'],
]

const schema = [
  { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'VOT Agency ilə əlaqə', url: `${SAYT}/elaqe`, inLanguage: 'az', about: { '@id': `${SAYT}/#agency` }, mainEntity: { '@id': `${SAYT}/#agency` } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: suallar.map(([s, c]) => ({ '@type': 'Question', name: s, acceptedAnswer: { '@type': 'Answer', text: c } })) },
]

export default function ElaqeSehifesi() {
  usePageSeo(ELAQE_SEO)
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="vy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(schema) }} />
      <Menyu />
      <main>
        <section className="v-dark v-xhero"><div className="v-wrap">
          <h1 className="v-h1">VOT Agency ilə əlaqə</h1>
          <p className="v-lead">Rəsmi nömrəmiz birdir: {TEL_GOSTER}. Zəng edin və ya WhatsApp-da yazın.</p>
          <div className="v-cta">
            <a className="v-btn v-btn--p" href={waLink('Salam, VOT! Sualım var.')} target="_blank" rel="noopener">WhatsApp-da yazın</a>
            <a className="v-btn v-btn--s" href={TEL_URL}>Zəng edin</a>
          </div>
        </div></section>
        <div className="v-sec"><div className="v-wrap v-rmetn">
          <section><h2>Rəsmi məlumat</h2>
            <div className="v-rcedvel"><table><tbody>
              <tr><th scope="row">Şirkət</th><td>VOT Agency</td></tr>
              <tr><th scope="row">Telefon və WhatsApp</th><td><a className="v-link" href={TEL_URL}>{TEL_GOSTER}</a></td></tr>
              <tr><th scope="row">E-poçt</th><td><a className="v-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></td></tr>
              <tr><th scope="row">Ofis</th><td>Fətəli Xan Xoyski prospekti 108, Nərimanov rayonu, Bakı AZ1052, Gənclik metrosu yaxınlığı. <a className="v-link" href={XERITE} target="_blank" rel="noopener">Xəritədə açın</a></td></tr>
              <tr><th scope="row">İş saatı</th><td>{IS_SAATI}</td></tr>
              <tr><th scope="row">Instagram</th><td><a className="v-link" href={INSTAGRAM} target="_blank" rel="noopener">@votagency_</a></td></tr>
              <tr><th scope="row">LinkedIn</th><td><a className="v-link" href={LINKEDIN} target="_blank" rel="noopener">VOT Agency</a></td></tr>
              <tr><th scope="row">TikTok</th><td><a className="v-link" href={TIKTOK} target="_blank" rel="noopener">@votmediagroup</a></td></tr>
              <tr><th scope="row">Dillər</th><td>Azərbaycan, rus</td></tr>
            </tbody></table></div>
          </section>
          <section><h2>Tez-tez soruşulanlar</h2>
            <div className="v-rfaq">{suallar.map(([s, c]) => <div key={s}><h3>{s}</h3><p>{c}</p></div>)}</div>
          </section>
        </div></div>
      </main>
      <YeniFooter /><YeniFloat />
    </div>
  )
}
