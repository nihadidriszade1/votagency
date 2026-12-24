import { useEffect } from 'react'
import { Link } from 'react-router'
import { YeniFooter, YeniFloat, TEL_GOSTER, TEL_URL } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { EMAIL } from '../data/vot'
import { MEXFILIK_SEO } from '../data/mexfilikSeo'
import { usePageSeo } from '../hooks/usePageSeo'

const bolmeler: [string, string][] = [
  ['Hansı məlumatı alırıq?', 'Formu dolduranda yazdığınız adı, telefon nömrəsini və seçdiyiniz xidmətləri. Başqa şəxsi məlumat istəmirik.'],
  ['Nə üçün?', 'Yalnız sizə zəng etmək və ya yazmaq, sualınıza cavab vermək və demo görüşünü təyin etmək üçün.'],
  ['Kim görür?', 'Müraciəti VOT Agency komandası görür. O, komandamızın daxili sistemində (Supabase serveri) saxlanır və bizə Telegram və ya WhatsApp vasitəsilə çatır, sayt isə Vercel serverlərində yerləşir. Məlumatınızı satmırıq və reklam üçün başqasına vermirik.'],
  ['Brauzerinizdə nə saxlanır?', 'Göndərdiyiniz müraciətin surəti öz brauzerinizin yaddaşında qala bilər. Brauzerin sayt məlumatlarını siləndə o da silinir.'],
  ['Statistika', 'Sayta neçə nəfərin baxdığını, haradan gəldiyini və hansı səhifənin açıldığını sayırıq: Vercel-in ümumi statistikası və öz sayğacımızla. İkisi də kukisiz işləyir, IP ünvanınız saxlanmır və kim olduğunuz görünmür. Haradan gəldiyinizi göstərən qısa qeyd isə brauzerinizdə yalnız tab bağlanana qədər qalır.'],
]

export default function MexfilikSehifesi() {
  usePageSeo(MEXFILIK_SEO)
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="vy">
      <Menyu />
      <main>
        <section className="v-dark v-xhero"><div className="v-wrap"><h1 className="v-h1">Məxfilik</h1><p className="v-lead">Bizə yazdığınız məlumatla nə etdiyimiz, qısa və açıq.</p></div></section>
        <div className="v-sec"><div className="v-wrap v-rmetn">
          {bolmeler.map(([b, m]) => <section key={b}><h2>{b}</h2><p>{m}</p></section>)}
          <section><h2>Silinməsini istəyirsiniz?</h2><p>Bizə yazın və ya zəng edin, məlumatınızı silək: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, <a href={TEL_URL}>{TEL_GOSTER}</a>.</p><p><Link className="v-link" to="/">Ana səhifəyə qayıt</Link></p></section>
        </div></div>
      </main>
      <YeniFooter /><YeniFloat />
    </div>
  )
}
