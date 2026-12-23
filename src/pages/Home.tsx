import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import '../yeni.css'
import { YeniFooter, YeniFloat, TEL_GOSTER, TEL_URL } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { ld } from '../dil'
import { usePageSeo } from '../hooks/usePageSeo'
import { useSiteData } from '../context/SiteDataContext'
import {
  sistemler, aiHeller, saheler, evezEdir, musteriler, elaveMusteriler, saytlar,
  smmIsler, komanda, proses, xidmetler, kateqoriyalar, waLink, EMAIL,
} from '../data/vot'
import type { Kateqoriya } from '../data/vot'

const ehtiyaclar = ['CRM', 'ERP', 'AI çatbot', 'Veb-sayt', 'SMM və reklam', 'Başqa sistem']

export default function Home() {
  const { data, addLead } = useSiteData()
  const { settings, faqs } = data
  usePageSeo({ title: settings.homeSeoTitle, description: settings.homeSeoDescription, keywords: settings.homeSeoKeywords, path: '/' })
  const telGoster = TEL_GOSTER
  const telUrl = TEL_URL
  const [faqAciq, setFaqAciq] = useState<number | null>(0)
  const [sahe, setSahe] = useState(0)
  const [kat, setKat] = useState<Kateqoriya | 'hamisi'>('hamisi')
  const [slayd, setSlayd] = useState(0)
  const [ad, setAd] = useState('')
  const [tel, setTel] = useState('')
  const [secim, setSecim] = useState<string[]>([])

  const s = saheler[sahe]
  const gorunen = sistemler.filter((x) => kat === 'hamisi' || x.k === kat)
  const slaydlar = s.media?.slaydlar ?? []
  const secSahe = (i: number) => { setSahe(i); setSlayd(0) }

  const gonder = (e: FormEvent) => {
    e.preventDefault()
    const metn = `Salam, VOT! Demo istəyirəm.\nAd: ${ad}\nTelefon: ${tel}\nMaraqlandığım: ${secim.join(', ') || 'hələ bilmirəm'}`
    addLead({ name: ad.trim(), phone: tel.trim(), service: secim.join(', ') || 'Demo', message: 'Saytdan demo müraciəti', source: 'contact-form' })
    window.open(waLink(metn), '_blank', 'noopener')
  }

  const inisial = (n: string) => n.split(' ').map((p) => p[0]).slice(0, 2).join('')

  return (
    <div className="vy">
      <Menyu ev />

      {/* 1. Hero */}
      <section className="v-hero">
        <div className="v-wrap">
          <div>
            <h1>Biznesinizi <em>bir sistemdən</em> idarə edin.</h1>
            <p>A-dan Z-yə rəqəmsal agentlik: AI avtomatlaşdırma, CRM, ERP, QR, sayt və SMM. Hamısını bir komanda qurur, öyrədir və dəstək verir.</p>
            <div className="v-cta">
              <a className="v-btn v-btn--p" href="#elaqe">Pulsuz demo sifariş et</a>
              <a className="v-btn v-btn--s" href={waLink('Salam, VOT! Sistemləriniz haqqında məlumat almaq istəyirəm.')} target="_blank" rel="noopener">WhatsApp-da yazın</a>
            </div>
          </div>
          <Link className="v-shot" to="/demo/crm">
            <img src="/isler/crm-demo.jpg" width="1600" height="918" alt="VOT CRM idarəetmə paneli: satış dəyəri, açıq müqavilələr, gəlir trendi" fetchPriority="high" />
            <span>CRM demosunu açın</span>
          </Link>
        </div>
      </section>

      {/* 2. Müştərilər — sürüşən zolaq */}
      <section className="v-clients" aria-labelledby="v-clients-h">
        <div className="v-wrap"><p id="v-clients-h">Bizimlə işləyən şirkətlər</p></div>
        <ul className="v-sr-only">{[...musteriler, ...elaveMusteriler].map((m) => <li key={m}>{m}</li>)}</ul>
        {[0, 1].map((r) => {
          const hamisi = [...musteriler, ...elaveMusteriler]
          const yarim = Math.ceil(hamisi.length / 2)
          const sira = r === 0 ? hamisi.slice(0, yarim) : hamisi.slice(yarim)
          return (
            <div className={`v-mq${r ? ' v-mq--geri' : ''}`} aria-hidden="true" key={r}>
              <div className="v-mq-ic">
                {[...sira, ...sira].map((m, i) => <span key={i}>{m}</span>)}
              </div>
            </div>
          )
        })}
      </section>

      {/* 2b. Nə ilə məşğuluq */}
      <section className="v-sec" id="xidmetler">
        <div className="v-wrap">
          <div className="v-head">
            <h2 className="v-h2">Nə ilə məşğuluq?</h2>
            <p className="v-lead" style={{ marginTop: 0 }}>SMM-dən AI sistemlərinə qədər: hər xidmətin içində nə olduğuna baxın.</p>
          </div>
          <div className="v-xgrid">
            {xidmetler.map((x) => {
              const ic = <><span className="v-xet">{x.etiket}</span><h3>{x.ad}</h3><p>{x.izah}</p><span className="v-xlink">Ətraflı bax <i aria-hidden="true">→</i></span></>
              return x.link.startsWith('#')
                ? <a className="v-xkart" href={x.link} key={x.ad}>{ic}</a>
                : <Link className="v-xkart" to={x.link} key={x.ad}>{ic}</Link>
            })}
          </div>
        </div>
      </section>

      {/* 3. Sistemlər */}
      <section className="v-sec v-dark v-sist" id="sistemler">
        <div className="v-wrap">
          <div className="v-head">
            <div>
              <h2 className="v-h2">Rəqəmsal biznes həllərimiz</h2>
              <p className="v-lead">10 sistem, hər birinin canlı demosu var. Girin, düymələri basın, özünüz yoxlayın: heç nə pozulmur.</p>
            </div>
          </div>
          <div className="v-filtr" role="group" aria-label="Sistem növü">
            {kateqoriyalar.map((x) => (
              <button key={x.k} className="v-tab" aria-pressed={kat === x.k} onClick={() => setKat(x.k)}>{x.ad}</button>
            ))}
          </div>
          <div className="v-sgrid" key={kat}>
            {gorunen.map((x, i) => (
              <article className="v-skart" key={x.ad} style={{ animationDelay: `${i * 60}ms` }}>
                <Link to={x.demo} className="v-sshot" tabIndex={-1} aria-hidden="true">
                  <img src={x.sekil} alt={`${x.ad}: canlı demo ekranı`} decoding="async" />
                </Link>
                <div className="v-sbody">
                  <span className="v-snum">{String(sistemler.indexOf(x) + 1).padStart(2, '0')}/{sistemler.length}</span>
                  <h3>{x.ad}</h3>
                  <p>{x.nedir}</p>
                  <ul>{x.bacarir.slice(0, 2).map((b) => <li key={b}>{b}</li>)}</ul>
                  <Link className="v-sbtn2" to={x.demo}>Canlı demoya bax <i aria-hidden="true">→</i></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="v-ai">
            <div>
              <h3>Fərdi AI həlləri</h3>
              <p>Hazır demosu olmayan, biznesinizə görə sıfırdan qurulanlar.</p>
            </div>
            <ul>{aiHeller.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 4. Nəyi əvəz edir */}
      <section className="v-sec v-brand">
        <div className="v-wrap">
          <div className="v-head"><h2 className="v-h2">Nəyi əvəz edir?</h2></div>
          <div className="v-swap">
            {evezEdir.map((r) => (
              <div key={r.kohne}><s>{r.kohne}</s><i aria-hidden="true">→</i><b>{r.yeni}</b></div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sahələr */}
      <section className="v-sec" id="saheler">
        <div className="v-wrap">
          <div className="v-head">
            <div>
              <h2 className="v-h2">Sahənizə uyğun hazır yol.</h2>
              <p className="v-lead">Restorandan zavoda qədər: hər sahənin öz problemi, öz sistemi var.</p>
            </div>
          </div>
          <div className="v-tabs" role="tablist" aria-label="Sahələr">
            {saheler.map((x, i) => (
              <button key={x.ad} role="tab" id={`v-tab-${i}`} aria-selected={i === sahe} aria-controls="v-sahe-panel" className="v-tab" onClick={() => secSahe(i)}>{x.ad}</button>
            ))}
          </div>
          <div className="v-case" role="tabpanel" id="v-sahe-panel" aria-labelledby={`v-tab-${sahe}`}>
            <div>
              <h3>{s.ad}</h3>
              <dl>
                <div><dt>Problem</dt><dd>{s.problem}</dd></div>
                <div><dt>Nə qururuq</dt><dd>{s.hell}</dd></div>
              </dl>
              <div className="v-chips">{s.sistemler.map((c) => <span key={c}>{c}</span>)}</div>
              {s.sehife && <Link className="v-link" to={s.sehife} style={{ marginTop: 20, display: 'inline-block' }}>{s.ad}: sistem haqqında ətraflı</Link>}
            </div>
            <figure style={{ margin: 0 }}>
              {s.media?.tip === 'slayd' ? (
                <div className="v-slayd">
                  <div className="v-media">
                    <img key={slaydlar[slayd]} src={slaydlar[slayd]} alt={`${s.media.izah}, slayd ${slayd + 1}`} />
                  </div>
                  <div className="v-snav">
                    <button className="v-sbtn" aria-label="Əvvəlki slayd" onClick={() => setSlayd((slayd - 1 + slaydlar.length) % slaydlar.length)}>‹</button>
                    <span aria-live="polite">{slayd + 1} / {slaydlar.length}</span>
                    <button className="v-sbtn" aria-label="Növbəti slayd" onClick={() => setSlayd((slayd + 1) % slaydlar.length)}>›</button>
                  </div>
                </div>
              ) : s.media ? (
                <div className="v-media">
                  {s.media.tip === 'video'
                    ? <video key={s.media.src} src={s.media.src} poster={s.media.poster} controls playsInline preload="none" />
                    : <img src={s.media.src} alt={s.media.izah} />}
                </div>
              ) : (
                <div className="v-media v-media--bos">Bu sahə üçün sistemi görüşdə canlı göstəririk.</div>
              )}
              {s.media && <figcaption className="v-cap">{s.media.izah}</figcaption>}
              {s.video && (
                <div className="v-xvid">
                  <video key={s.video.src} src={s.video.src} poster={s.video.poster} controls playsInline preload="none" />
                  <p className="v-cap">{s.video.izah}</p>
                </div>
              )}
            </figure>
          </div>
        </div>
      </section>

      {/* 6. SMM işləri */}
      <section className="v-sec v-dark" id="isler">
        <div className="v-wrap">
          <div className="v-head">
            <div>
              <h2 className="v-h2">SMM və video: çəkiriz, montaj edirik, reklama veririk.</h2>
              <p className="v-lead">Ssenari, çəkiliş və montaj öz komandamızdadır. Səsli izləmək üçün videoya toxunun.</p>
            </div>
            <a className="v-link" href={waLink('Salam, VOT! SMM və çəkiliş paketləri haqqında məlumat istəyirəm.')} target="_blank" rel="noopener">SMM paketlərini soruşun</a>
          </div>
          <div className="v-reels">
            {smmIsler.map((v) => (
              <figure className={`v-reel${v.uf ? ' v-reel--uf' : ''}`} key={v.src}>
                <video src={v.src} poster={v.poster} controls playsInline preload="none" />
                <figcaption><b>{v.musteri}</b>{v.ne}</figcaption>
              </figure>
            ))}
          </div>
          <div className="v-sites">
            <h3>Yığdığımız saytlar</h3>
            {saytlar.map((x) => x.url
              ? <a key={x.ad} href={x.url} target="_blank" rel="noopener">{x.ad}</a>
              : <span key={x.ad}>{x.ad}</span>)}
            <Link to="/gorduyumuz-isler">Bütün işlər</Link>
          </div>
        </div>
      </section>

      {/* 7. Komanda */}
      <section className="v-sec" id="komanda">
        <div className="v-wrap">
          <div className="v-head">
            <div>
              <h2 className="v-h2">Sistemi quran, çəkən və satan komanda.</h2>
              <p className="v-lead">Proqramçı, marketoloq, kameraman və aparıcı bir masa arxasında işləyir.</p>
            </div>
          </div>
          <div className="v-team">
            {komanda.map((u) => (
              <article className="v-uzv" key={u.ad}>
                <div className="v-av" aria-hidden="true">{u.foto ? <img src={u.foto} alt="" /> : inisial(u.ad)}</div>
                <h3>{u.ad}</h3>
                <p className="rol">{u.vezife}</p>
                <p className="sah">{u.sahe}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Proses */}
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <div className="v-head"><h2 className="v-h2">Necə işləyirik?</h2></div>
          <div className="v-steps">
            {proses.map((p) => (
              <div className="v-step" key={p.ad}><h3>{p.ad}</h3><p>{p.izah}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 8b. Suallar */}
      <section className="v-sec" id="faq" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-faq">
          <h2 className="v-h2">Tez-tez verilən suallar</h2>
          <div>
            {faqs.map((f, i) => (
              <div className="v-fq" key={f.sual}>
                <button aria-expanded={faqAciq === i} aria-controls={`v-fq-${i}`} onClick={() => setFaqAciq(faqAciq === i ? null : i)}>
                  <span>{f.sual}</span><i aria-hidden="true">{faqAciq === i ? '−' : '+'}</i>
                </button>
                <div id={`v-fq-${i}`} hidden={faqAciq !== i}><p>{f.cavab}</p></div>
              </div>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.sual, acceptedAnswer: { '@type': 'Answer', text: f.cavab } })) }) }} />
      </section>

      {/* 9. Əlaqə */}
      <section className="v-sec v-contact v-dark" id="elaqe">
        <div className="v-wrap">
          <div>
            <h2 className="v-h2">Pulsuz demo və ilk görüş.</h2>
            <p className="v-lead">Formu doldurun, WhatsApp-da yazışmaya davam edək. Görüşdə biznesinizə uyğun sistemi canlı göstəririk.</p>
            <div className="v-direct">
              <a href={telUrl}>{telGoster}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
          <form className="v-form" onSubmit={gonder}>
            <label>Adınız<input required autoComplete="name" value={ad} onChange={(e) => setAd(e.target.value)} /></label>
            <label>Telefon<input required type="tel" inputMode="tel" autoComplete="tel" placeholder="050 000 00 00" value={tel} onChange={(e) => setTel(e.target.value)} /></label>
            <fieldset>
              <legend>Nə lazımdır?</legend>
              <div className="v-pick">
                {ehtiyaclar.map((x) => (
                  <label key={x}>
                    <input type="checkbox" checked={secim.includes(x)} onChange={() => setSecim(secim.includes(x) ? secim.filter((y) => y !== x) : [...secim, x])} />
                    <span>{x}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button className="v-btn v-btn--p" type="submit">WhatsApp-da göndərin</button>
            <p className="v-note">Göndərəndə WhatsApp açılır, mesaj hazır olur.</p>
          </form>
        </div>
      </section>

      <YeniFooter ev />
      <YeniFloat />
    </div>
  )
}
