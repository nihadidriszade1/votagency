import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { YeniFooter } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { Fiqur } from '../components/yeni/Fiqur'
import { WHATSAPP } from '../data/vot'
import { REY_SEO } from '../data/reySeo'
import { usePageSeo } from '../hooks/usePageSeo'

// Müştəriyə göndərilən rəy səhifəsi (axtarışda görünmür). Cavab müştərinin öz WhatsApp-ından gəlir, ona görə kimin yazdığı bəllidir.
// Hazır link: /rey?s=Decoria → şirkət adı əvvəlcədən yazılır.
export default function ReySehifesi() {
  usePageSeo(REY_SEO)
  const git = useNavigate()
  const sondan = !!(useLocation().state as { son?: boolean } | null)?.son
  const [d, setD] = useState({ ad: '', sirket: '', lazim: '', etdik: '', deyisdi: '' })
  const [icaze, setIcaze] = useState(false)
  const [getdi, setGetdi] = useState('')
  useEffect(() => { window.scrollTo(0, 0); const s = new URLSearchParams(location.search).get('s'); if (s) setD((x) => ({ ...x, sirket: s.slice(0, 60) })) }, [])
  const yaz = (k: keyof typeof d) => (e: { target: { value: string } }) => setD({ ...d, [k]: e.target.value })
  const gonder = (e: FormEvent) => {
    e.preventDefault()
    const m = [`VOT Agency haqqında rəy`, `Ad: ${d.ad.trim()}`, `Şirkət: ${d.sirket.trim()}`, '', `Nə lazım idi: ${d.lazim.trim()}`, `VOT nə etdi: ${d.etdik.trim()}`, ...(d.deyisdi.trim() ? [`Nə dəyişdi: ${d.deyisdi.trim()}`] : []), '', icaze ? 'Adımla saytda yerləşdirməyə icazə verirəm.' : 'Saytda yerləşdirməyin, yalnız sizin üçündür.'].join('\n')
    const u = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`
    setGetdi(u); window.open(u, '_blank', 'noopener')
  }
  return (
    <div className="vy r-s">
      <Menyu />
      <main>
        <section className="v-sec"><div className="v-wrap r-iki">
          <div className="r-bas">{sondan && <button type="button" className="r-geri" onClick={() => git(-1)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>Sayta geri qayıt</button>}<h1 className="v-h1">Bizimlə işləmək necə idi?</h1><p className="v-lead">Üç qısa sual, 2 dəqiqə. Yaxşısını da, pisini də açıq yazın.</p><div className="r-f" aria-hidden="true"><Fiqur n="tutuqusu" /></div></div>
          {getdi
            ? <div className="v-form r-form" role="status"><h2>Bir addım qaldı</h2><p>WhatsApp açıldı, mesajınız hazırdır. Orada göndər düyməsinə basın ki, bizə çatsın.</p><a className="v-btn v-btn--p" href={getdi} target="_blank" rel="noopener">WhatsApp-ı yenidən aç</a><button type="button" className="v-btn v-btn--s" onClick={() => setGetdi('')}>Cavabımı düzəlt</button></div>
            : <form className="v-form r-form" onSubmit={gonder}>
              <div className="r-ad"><label>Adınız<input required minLength={2} autoComplete="name" value={d.ad} onChange={yaz('ad')} /></label><label>Şirkətiniz<input required autoComplete="organization" value={d.sirket} onChange={yaz('sirket')} /></label></div>
              <label>Sizə nə lazım idi?<textarea required rows={2} maxLength={400} value={d.lazim} onChange={yaz('lazim')} /></label>
              <label>Biz nə etdik, necə keçdi?<textarea required rows={3} maxLength={600} value={d.etdik} onChange={yaz('etdik')} /></label>
              <label>Nə dəyişdi? (istəsəniz)<textarea rows={2} maxLength={400} value={d.deyisdi} onChange={yaz('deyisdi')} /></label>
              <label className="r-ic"><input type="checkbox" checked={icaze} onChange={(e) => setIcaze(e.target.checked)} /><span>Adım və şirkətimlə VOT saytında yerləşdirməyə icazə verirəm</span></label>
              <button className="v-btn v-btn--p" type="submit">WhatsApp-da göndər</button>
            </form>}
        </div></section>
      </main>
      <YeniFooter />
    </div>
  )
}
