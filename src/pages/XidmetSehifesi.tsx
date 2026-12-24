import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { YeniFooter, YeniFloat, Personaj } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { videoTeqleri } from '../data/videoTeq'
import { butunIsler, sistemler, saheler, waLink } from '../data/vot'
import SmmPaketler, { PAKET_GORUNUR, paketTeklif } from '../components/yeni/SmmPaketler'
import { AiBolme } from '../components/yeni/AiBolme'
import { QrSifaris } from '../components/yeni/Canli'
import ResmiElaqe from '../components/yeni/ResmiElaqe'
import { seoXidmetler, type SeoXidmet } from '../data/seoXidmetler'
import { xidmetDerin } from '../data/xidmetDerin'
import Bolmeler from '../components/yeni/Bolmeler'
import { rehberler } from '../data/rehberler'
import { DIL, ld } from '../dil'
import { RU_CUT } from '../data/yollar'
import { usePageSeo, SITE_URL } from '../hooks/usePageSeo'
import { useSiteData } from '../context/SiteDataContext'

// Axtarış üçün xidmət səhifəsi: semantik quruluş (nav/breadcrumb → article → h1 → metrikalar → h2 bölmələr → FAQ → CTA) +
// JSON-LD (Service, FAQPage, BreadcrumbList). Mətn data/seoXidmetler.ts-dədir (və Admin Paneldən canlı redaktə olunur).

function schema(x: SeoXidmet) {
  const url = `${SITE_URL}/${x.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#xidmet`,
      name: x.ad,
      serviceType: x.ad,
      description: x.description,
      url,
      provider: { '@type': 'ProfessionalService', '@id': `${SITE_URL}/#agency`, name: 'VOT Agency', telephone: '+994705448001', url: `${SITE_URL}/` },
      areaServed: [
        { '@type': 'City', name: 'Bakı' },
        { '@type': 'Country', name: 'Azərbaycan' },
      ],
      availableLanguage: ['az', 'ru'],
      keywords: x.acarSozler.join(', '),
      ...(x.slug === 'smm-xidmeti' && PAKET_GORUNUR ? { offers: paketTeklif(url) } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: x.faq.map((f) => ({
        '@type': 'Question',
        name: f.s,
        acceptedAnswer: { '@type': 'Answer', text: f.c },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana səhifə', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: x.ad, item: url },
      ],
    },
    ...(x.slug === 'video-cekilis' ? videoTeqleri(SITE_URL) : []),
  ]
}

export default function XidmetSehifesi({ x: propX }: { x: SeoXidmet }) {
  const { data } = useSiteData()
  const hamisi = data.seoServices.length ? data.seoServices : seoXidmetler
  const x = hamisi.find((s) => s.slug === propX.slug) ?? propX
  const [faqAciq, setFaqAciq] = useState<number | null>(0)

  usePageSeo({
    title: x.title,
    description: x.description,
    keywords: `${x.acarSozler.join(', ')}, VOT Agency, Bakı, Azərbaycan`,
    path: `/${x.slug}`,
  })

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
    setFaqAciq(0)
  }, [x.slug])

  const rehber = rehberler.filter((r) => r.bagli.some((b) => b.link === `/${x.slug}`))
  const diger = hamisi.filter((d) => d.slug !== x.slug)
  const whatsappLink = waLink(`Salam, VOT! "${x.ad}" xidməti haqqında məlumat almaq istəyirəm.`)
  const sahe = x.sahe !== undefined ? saheler[x.sahe] : undefined
  const sistem = x.demo ? sistemler.find((s) => s.demo === x.demo) : undefined

  return (
    <div className="vy">
      <Menyu />
      <main>
        {/* Başlıq */}
        <section className="v-dark v-xhero">
          <div className="v-wrap">
            <nav aria-label="Breadcrumb">
              <ol className="v-bc">
                <li><Link to="/">Ana səhifə</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{x.ad}</li>
              </ol>
            </nav>
            <h1 className="v-h1">{x.h1} <em>{x.vurgu}</em></h1>
            <p className="v-lead">{x.giris}</p>
            <div className="v-cta">
              <a className="v-btn v-btn--p" href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp-da yazın</a>
              {x.slug === 'smm-xidmeti' && PAKET_GORUNUR
                ? <a className="v-btn v-btn--s" href="#paketler">Paketlərə baxın</a>
                : <a className="v-btn v-btn--s" href="/#elaqe">Pulsuz görüş təyin edin</a>}
            </div>
              <Personaj slug={x.slug} />
            <dl className="v-gost">
              {x.gostericiler.map((g) => (
                <div key={g.etiket}><dt>{g.etiket}</dt><dd>{g.deyer}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {x.slug === 'smm-xidmeti' && <SmmPaketler />}

        {/* Nələr daxildir */}
        <section className="v-sec" aria-labelledby="daxildir">
          <div className="v-wrap">
            <h2 id="daxildir" className="v-h2">Xidmətə nələr daxildir?</h2>
            <ul className="v-dxgrid">
              {x.daxildir.map((d, i) => (
                <li key={d.b} className="v-dx">
                  <span className="v-snum">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{d.b}</h3>
                  <p>{d.t}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {(x.sahe === 3 || x.sahe === 1) && <section className="v-sec v-dark a-sec" aria-labelledby="canli"><div className="v-wrap"><h2 id="canli" className="v-h2">{x.sahe === 3 ? 'Restoranda bu işlər özü görülür' : 'Klinikada bu işlər özü görülür'}</h2><AiBolme sahe={x.sahe === 3 ? 'restoran' : 'klinika'} /></div></section>}
        {x.slug === 'qr-menyu' && <section className="v-sec v-dark a-sec" aria-labelledby="canli"><div className="v-wrap"><h2 id="canli" className="v-h2">QR ilə sifariş belə işləyir</h2><div className="a-sehne a-tek"><QrSifaris /></div></div></section>}

        {/* Sahə nümunəsi */}
        {sahe && x.sahe !== 3 && (
          <section className="v-sec v-dark" aria-labelledby="numune">
            <div className="v-wrap">
              <div className="v-head">
                <div>
                  <h2 id="numune" className="v-h2">Bu sahə üçün hazırladığımız nümunə</h2>
                  <p className="v-lead">{sahe.problem} Həll: {sahe.hell}</p>
                </div>
              </div>
              {sahe.media?.tip === 'slayd' && sahe.media.slaydlar && (
                <div className="v-xslayd" role="region" aria-label={sahe.media.izah} tabIndex={0}>
                  {sahe.media.slaydlar.map((src, i) => (
                    <img key={src} src={src} alt={`${sahe.media!.izah}, slayd ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                  ))}
                </div>
              )}
              {sahe.media?.tip === 'sekil' && <img className="v-xsekil" src={sahe.media.src} alt={sahe.media.izah} loading="lazy" />}
              {(sahe.media?.tip === 'video' || sahe.video) && (
                <figure className="v-xvideo">
                  {sahe.media?.tip === 'video'
                    ? <video src={sahe.media.src} poster={sahe.media.poster} controls playsInline preload="none" aria-label={sahe.media.izah} />
                    : <video src={sahe.video!.src} poster={sahe.video!.poster} controls playsInline preload="none" aria-label={sahe.video!.izah} />}
                  <figcaption>{sahe.media?.tip === 'video' ? sahe.media.izah : sahe.video!.izah}</figcaption>
                </figure>
              )}
              {sahe.media && sahe.media.tip !== 'video' && <p className="v-cap" style={{ color: '#B9B3CB' }}>{sahe.media.izah}</p>}
            </div>
          </section>
        )}

        {/* Bütün işlərimiz */}
        {x.videolar && (
          <section className="v-sec v-dark" aria-labelledby="isler" id="isler">
            <div className="v-wrap">
              <div className="v-head">
                <div>
                  <h2 id="isler" className="v-h2">Gördüyümüz işlər</h2>
                  <p className="v-lead">{butunIsler.length} video: ssenari, çəkiliş və montaj öz komandamızdadır. Səsli izləmək üçün videoya toxunun.</p>
                </div>
                <a className="v-link" href={whatsappLink} target="_blank" rel="noopener noreferrer">Bizim üçün də belə video çəkin</a>
              </div>
              <div className="v-reels">
                {butunIsler.map((v) => (
                  <figure className={`v-reel${v.uf ? ' v-reel--uf' : ''}`} key={v.src}>
                    <video src={v.src} poster={v.poster} controls playsInline preload="none" aria-label={`${v.musteri}: ${v.ne}`} />
                    <figcaption><b>{v.musteri}</b>{v.ne}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Canlı demo */}
        {x.demo && (
          <section className="v-sec v-dark v-sist" aria-labelledby="demo">
            <div className="v-wrap v-xdemo">
              <div>
                <h2 id="demo" className="v-h2">{x.demoBasliq ?? 'Canlı demoya baxın'}</h2>
                <p className="v-lead">{x.demoTesvir ?? 'Qurduğumuz sistemin real interfeysini özünüz yoxlayın.'}</p>
                <Link className="v-btn v-btn--p" to={x.demo} style={{ marginTop: 28 }}>Canlı demoya bax →</Link>
              </div>
              {sistem && (
                <Link to={x.demo} className="v-xdshot" aria-label={`${sistem.ad} demosunu açın`}>
                  <img src={sistem.sekil} alt={`${sistem.ad} demosunun ekranı`} />
                </Link>
              )}
            </div>
          </section>
        )}

        {x.cedvel && (
          <section className="v-sec" aria-labelledby="muqayise" style={{ paddingBottom: 0 }}>
            <div className="v-wrap v-rmetn">
              <section>
                <h2 id="muqayise">{x.cedvel.basliq}</h2>
                <div className="v-rcedvel"><table>
                  <thead><tr>{x.cedvel.bas.map((b) => <th key={b} scope="col">{b}</th>)}</tr></thead>
                  <tbody>{x.cedvel.setir.map((s) => <tr key={s[0]}>{s.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
                </table></div>
              </section>
            </div>
          </section>
        )}

        {/* Proses + kimlər üçün */}
        <section className="v-sec" aria-label="İş qaydası">
          <div className="v-wrap v-xiki">
            <div>
              <h2 className="v-h2" id="proses">Necə işləyirik?</h2>
              <ol className="v-xproses">
                {x.proses.map((p, i) => (
                  <li key={p}><span>{String(i + 1).padStart(2, '0')}</span>{p}</li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="v-h2" id="kimler">Kimlər üçündür?</h2>
              <ul className="v-chips v-xkim">
                {x.kimler.map((k) => <li key={k}><span>{k}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Ətraflı izah */}
        {xidmetDerin[x.slug] && <section className="v-sec"><div className="v-wrap v-rmetn"><Bolmeler b={xidmetDerin[x.slug]} /></div></section>}

        {/* FAQ */}
        <section className="v-sec" id="faq" style={{ paddingTop: 0 }} aria-labelledby="xfaq">
          <div className="v-wrap v-faq">
            <h2 className="v-h2" id="xfaq">Tez-tez verilən suallar</h2>
            <div>
              {x.faq.map((f, i) => (
                <div className="v-fq" key={f.s}>
                  <button aria-expanded={faqAciq === i} aria-controls={`x-fq-${i}`} onClick={() => setFaqAciq(faqAciq === i ? null : i)}>
                    <span>{f.s}</span><i aria-hidden="true">{faqAciq === i ? '−' : '+'}</i>
                  </button>
                  <div id={`x-fq-${i}`} hidden={faqAciq !== i}><p>{f.c}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rusca qısa */}
        {x.ruQisa && DIL === 'az' && (
          <section className="v-sec v-xru" lang="ru" aria-label="Кратко на русском" style={{ paddingTop: 0 }}>
            <div className="v-wrap">
              <div className="v-xrubox">
                <span>Кратко на русском</span>
                <p>{x.ruQisa}</p>
                {RU_CUT[`/${x.slug}`] ? <a className="v-link" href={RU_CUT[`/${x.slug}`]} hrefLang="ru">Подробнее на русском</a> : <a className="v-link" href={whatsappLink} target="_blank" rel="noopener noreferrer">Написать в WhatsApp</a>}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="v-sec v-brand v-xcta" aria-labelledby="cta">
          <div className="v-wrap">
            <h2 id="cta" className="v-h2">{x.ad}: biznesinizə necə uyğunlaşır?</h2>
            <p className="v-lead">Yazın, görüş təyin edək: işinizə baxırıq, nəyi necə edəcəyimizi aydın danışırıq.</p>
            <div className="v-cta">
              <a className="v-btn v-btn--w" href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp-da yazın</a>
              <a className="v-btn v-btn--o" href="/#elaqe">Formu doldurun</a>
            </div>
          </div>
        </section>

        <ResmiElaqe movzu={x.ad} />

        {/* Bu mövzuda məsləhətlər */}
        {rehber.length > 0 && (
          <nav className="v-sec v-xdiger" aria-label="Bu mövzuda məsləhətlər" style={{ paddingBottom: 0 }}>
            <div className="v-wrap">
              <h2 className="v-h2">Qərardan əvvəl oxuyun</h2>
              <ul>
                {rehber.map((r) => <li key={r.slug}><Link to={`/${r.slug}`}>{r.ad} <i aria-hidden="true">→</i></Link></li>)}
              </ul>
            </div>
          </nav>
        )}

        {/* Digər xidmətlər */}
        <nav className="v-sec v-xdiger" aria-label="Digər xidmətlər">
          <div className="v-wrap">
            <h2 className="v-h2">Digər xidmətlərimiz</h2>
            <ul>
              {diger.map((d) => <li key={d.slug}><Link to={`/${d.slug}`}>{d.ad} <i aria-hidden="true">→</i></Link></li>)}
            </ul>
          </div>
        </nav>
      </main>
      <YeniFooter />
      <YeniFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(schema(x)) }} />
    </div>
  )
}
