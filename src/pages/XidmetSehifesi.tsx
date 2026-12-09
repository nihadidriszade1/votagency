import { useEffect } from 'react'
import { Link } from 'react-router'
import Button from '../components/ui/Button'
import { type SeoXidmet } from '../data/seoXidmetler'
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
      provider: { '@id': `${SITE_URL}/#agency` },
      areaServed: [
        { '@type': 'City', name: 'Bakı' },
        { '@type': 'Country', name: 'Azərbaycan' },
      ],
      availableLanguage: ['az', 'ru'],
      keywords: x.acarSozler.join(', '),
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
  ]
}

export default function XidmetSehifesi({ x: propX }: { x: SeoXidmet }) {
  const { data, whatsappUrl } = useSiteData()
  const x = data.seoServices.find((s) => s.slug === propX.slug) ?? propX

  usePageSeo({
    title: x.title,
    description: x.description,
    keywords: `${x.acarSozler.join(', ')}, VOT Agency, Bakı, Azərbaycan`,
    path: `/${x.slug}`,
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [x.slug])

  const diger = data.seoServices.filter((d) => d.slug !== x.slug)
  const whatsappLink = whatsappUrl(`Salam VOT Agency! "${x.ad}" xidməti üzrə pulsuz analiz və qiymət təklifi almaq istəyirəm.`)

  return (
    <article className="relative px-6 pt-32 pb-24 lg:pt-40">
      <div className="max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 font-mono text-xs text-boz list-none">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                ana səhifə
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {x.ad.toLowerCase()}
            </li>
          </ol>
        </nav>

        {/* Başlıq */}
        <header className="max-w-3xl">
          <span className="mono-pill">vot agency · bakı, azərbaycan</span>
          <h1 className="mt-6 text-4xl sm:text-6xl font-semibold tracking-[-0.035em] leading-[1.03] text-white">
            {x.h1} <span className="vurgu font-normal">{x.vurgu}</span>
          </h1>
          <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed">{x.giris}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button
              as="a"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
            >
              WhatsApp-da yazın
            </Button>
            <Link to="/#contact" className="inline-flex">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Pulsuz SWOT & SEO analizi
              </Button>
            </Link>
          </div>
        </header>

        {/* Key Results / Trust Strip */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {x.gostericiler.map((g) => (
            <div key={g.etiket} className="glass-card rounded-2xl p-6 hover:translate-y-0">
              <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">{g.deyer}</div>
              <div className="mt-1.5 font-mono text-xs text-mor">{g.etiket}</div>
            </div>
          ))}
        </div>

        {/* Nələr daxildir */}
        <section aria-labelledby="daxildir" className="mt-24">
          <h2 id="daxildir" className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            {x.ad} — <span className="vurgu font-normal">nələr daxildir</span>
          </h2>
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none">
            {x.daxildir.map((d, i) => (
              <li key={d.b} className="glass-card rounded-2xl p-6">
                <span className="font-mono text-[11px] text-mor bg-mor/10 border border-mor/20 px-2 py-0.5 rounded-full">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">{d.b}</h3>
                <p className="mt-2 text-sm text-boz leading-relaxed">{d.t}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Nümunə işlər */}
        {x.videolar && (
          <section aria-labelledby="isler" className="mt-24">
            <h2 id="isler" className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Gördüyümüz <span className="vurgu font-normal">işlərdən</span>
            </h2>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-4xl">
              {x.videolar.map((v) => (
                <video
                  key={v}
                  src={`/portfel/${v}.mp4`}
                  poster={`/portfel/${v}.jpg`}
                  controls
                  preload="none"
                  playsInline
                  aria-label={`VOT Agency — ${x.ad.toLowerCase()} nümunəsi`}
                  className="aspect-[9/16] w-full rounded-2xl border border-white/10 bg-black object-cover"
                />
              ))}
            </div>
            <Link to="/#smm-portfel" className="inline-block mt-6 font-mono text-xs text-boz hover:text-white transition-colors">
              bütün portfelə bax →
            </Link>
          </section>
        )}

        {/* Canlı Demo bloku */}
        {x.demo && (
          <section aria-labelledby="demo" className="mt-24 glass-card rounded-3xl p-8 sm:p-10 border border-mor/25">
            <span className="mono-pill mb-4">interaktiv önizləmə</span>
            <h2 id="demo" className="text-2xl sm:text-3xl font-semibold text-white">
              {x.demoBasliq ?? (
                <>
                  Canlı <span className="vurgu font-normal">demoya</span> baxın
                </>
              )}
            </h2>
            <p className="mt-3 text-boz max-w-xl leading-relaxed">
              {x.demoTesvir ?? 'Qurduğumuz sistemin real interfeysini sınayın — canlı panellər və hesabatlar.'}
            </p>
            <div className="mt-6">
              <Link to={x.demo}>
                <Button variant="primary">Canlı demoya bax →</Button>
              </Link>
            </div>
          </section>
        )}

        {/* Proses + kimlər üçün */}
        <div className="mt-24 grid lg:grid-cols-2 gap-10">
          <section aria-labelledby="proses">
            <h2 id="proses" className="text-3xl font-semibold tracking-tight text-white">
              Necə <span className="vurgu font-normal">işləyirik</span>
            </h2>
            <ol className="mt-8 flex flex-col gap-3 list-none">
              {x.proses.map((p, i) => (
                <li
                  key={p}
                  className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4"
                >
                  <span className="font-mono text-xs text-mor font-semibold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-white">{p}</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="kimler">
            <h2 id="kimler" className="text-3xl font-semibold tracking-tight text-white">
              Kimlər <span className="vurgu font-normal">üçün</span>
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2.5 list-none">
              {x.kimler.map((k) => (
                <li key={k} className="mono-pill normal-case">
                  {k}
                </li>
              ))}
            </ul>

            {/* Semantic keyword scope */}
            <div className="mt-10 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                Əhatə olunan əsas istiqamətlər
              </p>
              <div className="flex flex-wrap gap-2">
                {x.acarSozler.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-lg bg-mor/10 border border-mor/20 px-3 py-1 text-xs text-slate-200"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* FAQ */}
        <section aria-labelledby="faq" className="mt-24 max-w-3xl">
          <h2 id="faq" className="text-3xl font-semibold tracking-tight text-white">
            Tez-tez verilən <span className="vurgu font-normal">suallar</span>
          </h2>
          <div className="mt-8 flex flex-col gap-3">
            {x.faq.map((f) => (
              <details
                key={f.s}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 open:border-mor/40 open:bg-qara/70 transition-colors"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-white font-medium">
                  <h3 className="text-base font-medium">{f.s}</h3>
                  <span className="font-mono text-mor transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">{f.c}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Direct Conversion Banner */}
        <section
          aria-labelledby="cta-banner"
          className="mt-24 rounded-3xl border border-mor/30 bg-gradient-to-br from-mor/15 via-qara to-mavi/10 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
        >
          <div className="max-w-xl">
            <span className="mono-pill mb-4">pulsuz ilkin audit</span>
            <h2 id="cta-banner" className="text-2xl sm:text-3xl font-semibold text-white">
              {x.ad} üzrə <span className="vurgu font-normal">pulsuz strategiya</span> alın
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Biznesinizi analiz edək, rəqiblərinizlə müqayisə aparaq və 24 saat ərzində sizə uyğun dəqiq yol xəritəsi təqdim edək.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button
              as="a"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
            >
              WhatsApp-da yazın
            </Button>
            <Link to="/#contact" className="inline-flex">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Formu doldurun
              </Button>
            </Link>
          </div>
        </section>

        {/* Digər xidmətlər — daxili keçidlər */}
        <nav aria-label="Digər xidmətlər" className="mt-20">
          <h2 className="text-2xl font-semibold text-white">
            Digər <span className="vurgu font-normal">xidmətlərimiz</span>
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3 list-none">
            {diger.map((d) => (
              <li key={d.slug}>
                <Link
                  to={`/${d.slug}`}
                  className="inline-flex rounded-full border border-white/15 px-5 py-2.5 text-sm text-white hover:border-mor/50 hover:bg-mor/10 transition-all"
                >
                  {d.ad}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(x)) }} />
    </article>
  )
}
