import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { waLink } from '../../data/vot'
import { smmPaketler, sexsiBrend, qiymetler, sexsiQiymet } from '../../data/smmPaketler'
import { Fiqur } from './Fiqur'

const pul = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
const SISTEM: [string, string, string][] = [
  ['CRM sistemi', '/crm-sistemi', 'Müştəri, satış, tapşırıq'], ['ERP və anbar', '/erp-sistemi', 'Bütün şöbələr bir bazada'], ['AI çatbot və zəng', '/ai-avtomatlasdirma', 'Mesaj və zəngə 7/24 cavab'],
  ['QR sifariş və ödəniş', '/restoran-ucun-proqram', 'Restoran və kafe üçün'], ['Klinika sistemi', '/klinika-ucun-crm', 'Qəbul və nəticə göndərmə'], ['Veb-sayt və mağaza', '/veb-sayt-hazirlanmasi', 'Landing, korporativ, satış'],
]
const ELAVE: [string, string, string][] = [
  ['SEO', '/seo-xidmeti', 'Müştəri xidmətinizi Google-da axtaranda saytınız qarşısına çıxsın deyə səhifələri, sürəti və mətnləri düzəldirik.'],
  ['B2A', '/b2a-xidmeti', 'İnsanlar ChatGPT və Gemini-dən məkan soruşur. Biznesinizi AI-nin oxuyub tövsiyə edə biləcəyi hala gətiririk.'],
  ['Google Xəritə', '/seo-xidmeti', '«Yaxınlıqda» axtarışında ünvan, şəkil, iş saatı və rəyləriniz tam görünsün deyə profilinizi qururuq.'],
]
const SUAL = ['Gənclikdə rahat kafe hara var?', 'Bakıda uşaq stomatoloqu tövsiyə et', 'Ofisə yaxın çap evi tap']
const CAVAB = ['Sizin kafe', 'Sizin klinika', 'Sizin çap evi']

export function Qiymetler() {
  const [n, setN] = useState(0)
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const i = setInterval(() => setN((x) => (x + 1) % 3), 3600); return () => clearInterval(i) }, [])
  const sx = sexsiQiymet(sexsiBrend)
  return (
    <section className="q-bol" id="qiymetler" aria-labelledby="q-h">
      <div className="s-en">
        <div className="s-bolme-bas"><h2 id="q-h">Qiymətlər</h2><div><p>SMM paketləri açıq qiymətlədir. Sistemlərin qiyməti işinizin həcminə görə hesablanır.</p></div></div>
        <div className="q-smm">
          {smmPaketler.map((p) => <Link key={p.id} to={p.yol} data-p={p.id} data-fiqur><Fiqur n={p.fiqur} /><h3>{p.ad}</h3><p className="q-qiy"><b>{pul(qiymetler.paket[p.id] ?? 0)} ₼</b><span>/ ay</span></p><p className="q-ne">{`${p.reels} Reels, ${p.post} post, ${p.story} story`}</p><i className="d-duy">Ətraflı</i></Link>)}
        </div>
        <div className="q-alt"><p><b>Şəxsi brend</b> <span>Reels, post və story sayını özünüz seçirsiniz.</span>{sx !== null && <em>{`8 Reels ilə ${pul(sx)} ₼ / ay`}</em>}</p><Link className="d-duy" to="/sexsi-brend-paketi">Sayları seçin</Link><a className="d-duy" href="/smm-xidmeti#oz-paketim">Öz paketinizi yığın</a></div>
        <p className="q-qeyd">SMM qiymətləri Bakı üçündür, rayonlar üçün fərqlidir. Model haqqı və reklam büdcəsi daxil deyil.</p>

        <div className="q-iki">
          <div className="q-sis"><h3>Sistemlər</h3><p>Əvvəl işinizə baxırıq, sonra yazılı qiymət və müddət veririk.</p>
            <ul>{SISTEM.map(([a, l, z]) => <li key={a}><Link to={l}><b>{a}</b><span>{z}</span><em>Layihəyə görə</em></Link></li>)}</ul></div>
          <div className="q-el"><h3>Qiyməti bir görüşdə deyirik</h3><p>Nə lazım olduğunu yazın: restoran, klinika, mağaza və ya ofis. Hansı sistemin lazım, hansının artıq olduğunu açıq deyirik.</p>
            <div><a className="s-btn a-btn q-ag" href={waLink('Salam, VOT! Sistem üçün qiymət almaq istəyirəm.')} target="_blank" rel="noopener">Bizimlə əlaqə saxlayın</a><a className="q-form" href="#elaqe">Formu doldurun</a></div></div>
        </div>

        <div className="q-ela">
          <div><h3>Əlavə olaraq nə edirik?</h3><p>Sayt və səhifə hazır olandan sonra işimiz bitmir: sizi axtaran adamın qarşısına çıxmağınız üçün işləyirik.</p>
            <ul>{ELAVE.map(([a, l, z]) => <li key={a}><Link to={l}><b>{a}</b><span>{z}</span></Link></li>)}</ul></div>
          <div className="q-ax" aria-hidden="true"><p className="q-ax-s" key={`s${n}`}>{SUAL[n]}</p><div key={`c${n}`}><p>Bu məkana baxın:</p><b>{CAVAB[n]}</b><span>Ünvan, iş saatı və qiymət saytda açıq yazılıb.</span></div><small>Nümunə söhbət. Yer və sıra üçün zəmanət vermirik, tapılmaq üçün lazım olan hər şeyi qururuq.</small></div>
        </div>
      </div>
    </section>
  )
}
