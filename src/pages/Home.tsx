import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import '../yeni.css'
import { usePageSeo } from '../hooks/usePageSeo'
import { useSiteData } from '../context/SiteDataContext'
import {
  sistemler, aiHeller, saheler, evezEdir, musteriler, elaveMusteriler, saytlar,
  smmIsler, komanda, proses, xidmetler, kateqoriyalar,
} from '../data/vot'
import type { Kateqoriya } from '../data/vot'

function Loqo({ acik = false }: { acik?: boolean }) {
  const herf = acik ? '#FFFFFF' : '#2F3238'
  const alt = acik ? '#B9B3CB' : '#5F6368'
  return (
    <svg width="113" height="47" viewBox="0 0 220 92" role="img" aria-label="VOT Agency">
      <defs>
        <linearGradient id={acik ? 'vy-og2' : 'vy-og'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={acik ? '#7B5CFF' : '#5B2EE5'} /><stop offset="1" stopColor={acik ? '#A77BFF' : '#8A3BE0'} />
        </linearGradient>
      </defs>
      <text x="0" y="62" fontFamily="VLogo, sans-serif" fontWeight="800" fontSize="74" fill={herf} letterSpacing="-2">V</text>
      <circle cx="97" cy="36" r="24" fill="none" stroke={`url(#${acik ? 'vy-og2' : 'vy-og'})`} strokeWidth="13" />
      <circle cx="116" cy="15" r="8" fill="#4FD8E0" />
      <text x="129" y="62" fontFamily="VLogo, sans-serif" fontWeight="800" fontSize="74" fill={herf}>T</text>
      <text x="4" y="88" fontFamily="VLogo, sans-serif" fontWeight="600" fontSize="17" fill={alt} letterSpacing="10.5">AGENCY</text>
    </svg>
  )
}

function IkonIG() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
}
function IkonWA() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z" /></svg>
}
function IkonTel() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
}

const menyu = [
  { href: '#xidmetler', ad: 'Xidmətlər' },
  { href: '#sistemler', ad: 'Sistemlər' },
  { href: '#saheler', ad: 'Sahələr' },
  { href: '#isler', ad: 'SMM işləri' },
  { href: '#komanda', ad: 'Komanda' },
  { href: '#faq', ad: 'Suallar' },
  { href: '#elaqe', ad: 'Əlaqə' },
]

const ehtiyaclar = ['CRM', 'ERP', 'AI çatbot', 'Veb-sayt', 'SMM və reklam', 'Başqa sistem']

export default function Home() {
  const { data, whatsappUrl, telUrl, addLead } = useSiteData()
  const { settings, faqs } = data
  usePageSeo({ title: settings.homeSeoTitle, description: settings.homeSeoDescription, keywords: settings.homeSeoKeywords, path: '/' })
  const waLink = (t: string) => whatsappUrl(t)
  const EMAIL = settings.email
  const INSTAGRAM = settings.instagramUrl
  const UNVAN = settings.address
  const IS_SAATI = settings.workingHours
  const telGoster = settings.phoneDisplay
  const [faqAciq, setFaqAciq] = useState<number | null>(0)
  const [menyuAciq, setMenyuAciq] = useState(false)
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
      <header className="v-nav">
        <div className="v-wrap">
          <Link to="/" aria-label="VOT Agency, ana səhifə"><Loqo acik /></Link>
          <nav aria-label="Əsas menyu">
            {menyu.map((m) => <a key={m.href} href={m.href}>{m.ad}</a>)}
          </nav>
          <a className="v-btn v-btn--p" href="#elaqe">Demo sifariş et</a>
          <button className="v-menu" aria-expanded={menyuAciq} aria-controls="v-mob" onClick={() => setMenyuAciq(!menyuAciq)}>
            {menyuAciq ? 'Bağla' : 'Menyu'}
          </button>
        </div>
        <div className="v-mob" id="v-mob" data-open={menyuAciq}>
          {menyu.map((m) => <a key={m.href} href={m.href} onClick={() => setMenyuAciq(false)}>{m.ad}</a>)}
        </div>
      </header>

      {/* 1. Hero */}
      <section className="v-hero">
        <div className="v-wrap">
          <div>
            <h1>Biznesinizi <em>bir sistemdən</em> idarə edin.</h1>
            <p>Bakıda CRM, ERP, AI çatbot, sayt və SMM: hamısını bir komanda qurur, öyrədir və dəstək verir.</p>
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
                  <img src={x.sekil} alt="" decoding="async" />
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.sual, acceptedAnswer: { '@type': 'Answer', text: f.cavab } })) }) }} />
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

      <footer className="v-foot">
        <div className="v-wrap v-fgrid">
          <div>
            <Loqo acik />
            <p className="v-fdesc">Bakıda SMM, Reels çəkilişi, target reklam, veb-sayt, CRM, ERP və AI avtomatlaşdırma: hamısı bir komandada.</p>
            <p className="v-fslogan">Visual. Optimization. Targeting.</p>
          </div>
          <nav aria-label="Keçidlər">
            <h3>Keçidlər</h3>
            <a href="#xidmetler">Xidmətlər</a><a href="#sistemler">Sistemlər və demolar</a><a href="#saheler">Sahələr</a>
            <a href="#isler">SMM işləri</a><a href="#komanda">Komanda</a><a href="#faq">Suallar (FAQ)</a><a href="#elaqe">Əlaqə</a>
          </nav>
          <nav aria-label="Xidmətlər">
            <h3>Xidmətlər</h3>
            {xidmetler.map((x) => x.link.startsWith('#')
              ? <a key={x.ad} href={x.link}>{x.ad}</a>
              : <Link key={x.ad} to={x.link}>{x.ad}</Link>)}
          </nav>
          <div className="v-fcon">
            <h3>Əlaqə</h3>
            <p><span>Zəng və WhatsApp</span><a href={telUrl}>{telGoster}</a></p>
            <p><span>E-poçt</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <p><span>Ünvan</span>{UNVAN}</p>
            <p><span>İş saatı</span>{IS_SAATI}</p>
            <div className="v-sosial">
              <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram: votagency_"><IkonIG /></a>
              <a href={waLink('Salam, VOT!')} target="_blank" rel="noopener" aria-label="WhatsApp"><IkonWA /></a>
            </div>
          </div>
        </div>
        <div className="v-wrap v-falt">
          <span>© {new Date().getFullYear()} VOT Agency. Bütün hüquqlar qorunur. Bakı, Azərbaycan.</span>
        </div>
      </footer>

      <div className="v-float" aria-label="Sürətli əlaqə">
        <a href={telUrl} aria-label={`Zəng edin: ${telGoster}`}><IkonTel /></a>
        <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram"><IkonIG /></a>
        <a className="v-float--wa" href={waLink('Salam, VOT!')} target="_blank" rel="noopener" aria-label="WhatsApp-da yazın"><IkonWA /></a>
      </div>
    </div>
  )
}
