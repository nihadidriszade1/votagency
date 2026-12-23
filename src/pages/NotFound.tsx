import { useEffect } from 'react'
import { Link } from 'react-router'
import { Menyu } from '../components/yeni/Menyu'
import { YeniFooter, YeniFloat } from '../components/yeni/Qabiq'
import { Fiqur } from '../components/yeni/Fiqur'
import { t } from '../dil'
import { seoXidmetler } from '../data/seoXidmetler'

// Mövcud olmayan ünvan: iybilən it də tapmadı, amma doğru yolu göstərir
export default function NotFound() {
  useEffect(() => { document.title = `${t('Səhifə Tapılmadı')} | VOT Agency` }, [])
  return (
    <div className="vy">
      <Menyu />
      <main>
        <section className="v-dark v-xhero"><div className="v-wrap">
          <h1 className="v-h1">404 <em>Səhifə Tapılmadı</em></h1>
          <p className="v-lead">Axtardığınız səhifə mövcud deyil və ya ünvan dəyişib. Ana səhifəyə qayıda və ya əsas xidmətlərimizə baxa bilərsiniz.</p>
          <div className="v-cta"><Link className="v-btn v-btn--p" to="/">Ana Səhifəyə Qayıt</Link></div>
          <div className="v-pers" data-fiqur aria-hidden="true"><Fiqur n="it" /></div>
        </div></section>
        <nav className="v-sec v-xdiger" aria-label="Xidmətlər"><div className="v-wrap">
          <h2 className="v-h2">Xidmətlər</h2>
          <ul>{seoXidmetler.map((x) => <li key={x.slug}><Link to={`/${x.slug}`}>{x.ad} <i aria-hidden="true">→</i></Link></li>)}</ul>
        </div></nav>
      </main>
      <YeniFooter /><YeniFloat />
    </div>
  )
}
