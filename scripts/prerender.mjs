// Build-dən sonra: dist/index.html şablonunu hər route üçün doldurur, səhifəyə öz başlığını/təsvirini/açar sözlərini/canonical-ını/hreflang-ını verir.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

// Hər dil ayrıca prosesdə: əvvəl en və ru (dist/en, dist/ru), sonda az (kök) və ortaq fayllar.
const DIL = process.env.VOT_DIL ?? 'az'
globalThis.__DIL = DIL
globalThis.__EKSIK = new Set()

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(kok, 'dist')
const SAYT = 'https://www.votagency.info.az'
const { t, T, yol, render, seoXidmetler, musteriler, rehberler, ISLER_SEO, MEXFILIK_SEO, ELAQE_SEO, REY_SEO, MESLEHET_SEO, EMAIL, HOME_SEO, XIDMET_YOLLARI, REHBER_MENYU, RU_CUT, ruSehifeler, smmPaketler, sexsiBrend, qiymetler, PAKET_YOLLARI, paketSehifeleri, IZAH_YOLLARI, izahlar } = await import(path.join(kok, 'dist-ssr/entry-server.js'))
const sablon = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')

// Yüngül siyahılar (data/yollar.ts) əsl məzmunla üst-üstə düşməlidir, yoxsa səhifə menyusuz və ya dil keçidsiz qalar
{
  const eyni = (ad, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`data/yollar.ts yenilənməyib: ${ad}`) }
  eyni('XIDMET_YOLLARI', XIDMET_YOLLARI, seoXidmetler.map((x) => x.slug))
  eyni('IZAH_YOLLARI', IZAH_YOLLARI, izahlar.map((x) => x.slug))
  eyni('PAKET_YOLLARI', PAKET_YOLLARI, paketSehifeleri.map((x) => x.slug))
  eyni('REHBER_MENYU', REHBER_MENYU, rehberler.map(({ slug, ad }) => ({ slug, ad })))
  eyni('RU_CUT', RU_CUT, Object.fromEntries(ruSehifeler.map((x) => [x.az, x.yol])))
}
// Səhifənin öz hissəsi (js/css) gec tapılmasın deyə HTML-ə əvvəlcədən yazılır
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf-8'))
const giris = Object.keys(manifest).find((k) => manifest[k].isEntry)
const hisseler = (acar, gorulen = new Set()) => { if (acar !== giris && !gorulen.has(acar)) { gorulen.add(acar); (manifest[acar].imports ?? []).forEach((i) => hisseler(i, gorulen)) } return gorulen }
const elaveBas = (url) => {
  const luget = DIL === 'az' ? [] : Object.keys(manifest).filter((k) => k.includes(`virtual:dil/${DIL}`))
  const m = url === '/' ? luget : DIL === 'ru' && url !== '/' && RU_CUT[url] ? [...luget, 'src/pages/RuSehife.tsx'] : url.startsWith('/demo/') ? ['src/components/yeni/DemoAlt.tsx'] : [...luget, 'src/pages/Daxili.tsx']
  const h = [...new Set(m.flatMap((x) => [...hisseler(x)]))]
  return [...h.flatMap((x) => (manifest[x].css ?? []).map((c) => `<link rel="stylesheet" href="/${c}" />`)), ...h.map((x) => `<link rel="modulepreload" crossorigin href="/${manifest[x].file}" />`)].join('')
}

const hazir = {} // hansı ünvanın en/ru versiyası var
if (DIL === 'az') {
  await Promise.all(['en', 'ru'].map((d) => promisify(execFile)(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...process.env, VOT_DIL: d }, maxBuffer: 1e8 }).then((r) => process.stdout.write(r.stdout))))
  for (const d of ['en', 'ru']) hazir[d] = new Set(JSON.parse(fs.readFileSync(path.join(kok, `dist-ssr/${d}.json`), 'utf-8')))
}
// tərcüməsiz qala bilən adlar
const XUSUSI = { Güllərim: 1, 'TƏHVİL': 1, 'Karagöz Cafe': 1, 'Karagöz.az': 1 }
const AD_OLAR = /^[\x20-\x7e·©–—…→×•₼]*$/


const demo = (slug, ad, tesvir, keywords) => ({
  url: `/demo/${slug}`,
  title: `${ad} — canlı demo | VOT Agency Bakı`,
  desc: tesvir,
  keywords,
  prio: '0.7',
  freq: 'monthly',
})

const SEHIFELER = [
  { url: '/', title: null, desc: null, keywords: null, prio: '1.0', freq: 'weekly' },
  ...seoXidmetler.map((x) => ({
    url: `/${x.slug}`,
    title: x.title,
    desc: x.description,
    keywords: `${x.acarSozler.join(', ')}, VOT Agency, Bakı, Azərbaycan`,
    prio: '0.9',
    freq: 'weekly',
  })),
  ...rehberler.map((r) => ({
    url: `/${r.slug}`,
    title: r.title,
    desc: r.description,
    keywords: `${r.acarSozler.join(', ')}, VOT Agency, Bakı, Azərbaycan`,
    prio: '0.8',
    freq: 'monthly',
    lastmod: r.tarix,
  })),
  ...paketSehifeleri.map((x) => ({ url: `/${x.slug}`, title: x.title, desc: x.description, keywords: `${x.acarSozler.join(', ')}, VOT Agency, Bakı`, prio: '0.8', freq: 'monthly' })),
  ...izahlar.map((x) => ({ url: `/${x.slug}`, title: x.title, desc: x.description, keywords: `${x.acarSozler.join(', ')}, VOT Agency, Bakı`, prio: '0.7', freq: 'monthly' })),
  { url: MESLEHET_SEO.path, title: MESLEHET_SEO.title, desc: MESLEHET_SEO.description, keywords: MESLEHET_SEO.keywords, prio: '0.8', freq: 'weekly' },
  { url: ISLER_SEO.path, title: ISLER_SEO.title, desc: ISLER_SEO.description, keywords: ISLER_SEO.keywords, prio: '0.8', freq: 'monthly' },
  { url: REY_SEO.path, title: REY_SEO.title, desc: REY_SEO.description, keywords: REY_SEO.keywords, gizli: true }, // müştəriyə link kimi göndərilir, axtarışda yoxdur
  { url: ELAQE_SEO.path, title: ELAQE_SEO.title, desc: ELAQE_SEO.description, keywords: ELAQE_SEO.keywords, prio: '0.7', freq: 'monthly' },
  { url: MEXFILIK_SEO.path, title: MEXFILIK_SEO.title, desc: MEXFILIK_SEO.description, keywords: MEXFILIK_SEO.keywords, prio: '0.2', freq: 'yearly' },
  demo(
    'website-builder',
    'Vebsayt hazırlanması',
    'Müasir, sürətli və mobil uyumlu korporativ və fərdi veb-saytlar. VOT Agency-nin veb-sayt qurucusu demosuna baxın.',
    'veb sayt hazırlanması, sayt qurucusu, korporativ sayt bakı, VOT Agency',
  ),
  demo(
    'crm',
    'CRM sistemi',
    'Müştəri məlumatları, satış hunisi və müştəri əlaqələri bir paneldə. VOT Agency CRM sisteminin canlı demosu.',
    'crm sistemi, crm demo, satış idarəetmə sistemi, crm azərbaycan, VOT Agency',
  ),
  demo(
    'accounting',
    'Mühasibatlıq və maliyyə paneli',
    'Gəlir-xərc uçotu, maliyyə dövriyyəsi və mühasibat sənədləri üçün rəqəmsal panel — VOT Agency demosu.',
    'mühasibatlıq proqramı, maliyyə paneli, biznes uçotu, VOT Agency',
  ),
  demo(
    'marketing-automation',
    'Marketinq avtomatlaşdırılması',
    'SMS, e-poçt və sosial media kampaniyalarının avtomatik planlaşdırılması və hədəflənməsi — VOT Agency demosu.',
    'marketinq avtomatlaşdırılması, sms kampaniya, e-poçt marketinq, VOT Agency',
  ),
  demo(
    'appointments-project',
    'Görüş və layihə idarəetməsi',
    'Təqvim, tapşırıq planlaşdırması və onlayn müştəri növbəsi — VOT Agency demosu.',
    'onlayn rezervasiya sistemi, layihə idarəetməsi, müştəri növbəsi, VOT Agency',
  ),
  demo(
    'erp',
    'ERP inteqrasiya sistemi',
    'Şirkətin bütün departamentlərini və resurslarını birləşdirən mərkəzi idarəetmə sistemi — VOT Agency demosu.',
    'erp sistemi azərbaycan, şirkət idarəetmə proqramı, erp bakı, VOT Agency',
  ),
  demo(
    'inventory-resource',
    'Anbar və resurs idarəetməsi',
    'Anbar, təchizat zənciri və anlıq qalıq hesabatları — VOT Agency demosu.',
    'anbar proqramı, stok idarəetməsi, təchizat zənciri, VOT Agency',
  ),
  demo(
    'ecommerce',
    'E-ticarət həlləri',
    'Onlayn mağaza, təhlükəsiz ödəniş və rahat alış-veriş platforması — VOT Agency demosu.',
    'e-ticarət saytı, onlayn mağaza hazırlanması, onlayn satış platforması, VOT Agency',
  ),
  demo(
    'ai-automation',
    'Süni intellekt avtomatlaşdırması',
    'Çatbotlar, AI agentləri və biznes proseslərinin avtomatlaşdırılması — VOT Agency demosu.',
    'ai avtomatlaşdırma, süni intellekt çatbot, whatsapp bot, VOT Agency',
  ),
  demo(
    'analytics-bi',
    'Analitika və BI dashboard',
    'Satış göstəriciləri və biznes hesabatları vizual qrafiklərlə — VOT Agency demosu.',
    'bi dashboard, satış analitikası, biznes hesabat paneli, VOT Agency',
  ),
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const YOX_KOD = (y) => (Object.values(y).some((x) => x.length) ? `  <script>window.__YOX=${JSON.stringify(y)}</script>\n  ` : '')
if (DIL === 'az') globalThis.__YOX = Object.fromEntries(['en', 'ru'].map((d) => [d, SEHIFELER.map((s) => s.url).filter((u) => !u.startsWith('/demo/') && !hazir[d].has(u))]))
const linkler = (url, d1, d2) => ['az', ...['en', 'ru'].filter((d) => d1 || hazir[d]?.has(url))].map((d) => d2(d, SAYT + (yol(url, d) === '/' ? '/' : yol(url, d))))

if (DIL !== 'az') {
  const olan = []
  const unvan = (u) => (DIL === 'ru' && u !== '/' && RU_CUT[u] ? RU_CUT[u].slice(3) : u)
  // 1-ci keçid: hansı səhifənin tərcüməsi yarımçıqdır? Onlar yaradılmır və linkləri az səhifəyə gedir.
  const eksikler = {}
  for (const s of SEHIFELER.filter((x) => !x.url.startsWith('/demo/'))) {
    globalThis.__EKSIK = new Set(); globalThis.__TEMIZLE?.()
    render(unvan(s.url)); t(s.title ?? HOME_SEO.title); t(s.desc ?? HOME_SEO.description)
    if (process.env.VOT_TAM) for (const x of globalThis.__EKSIK) console.log(`~${DIL}~${x}`)
    const e = [...globalThis.__EKSIK].filter((x) => !AD_OLAR.test(x) && !Object.hasOwn(XUSUSI, x))
    if (e.length) eksikler[s.url] = e
  }
  globalThis.__YOX = { [DIL]: Object.keys(eksikler) }
  // Demolar yalnız Azərbaycancadır
  for (const s of SEHIFELER.filter((x) => !x.url.startsWith('/demo/'))) {
    const govde = render(unvan(s.url))
    const rs = DIL === 'ru' && ruSehifeler.find((x) => x.az === s.url)
    const title = rs ? rs.title : t(s.title ?? HOME_SEO.title), desc = rs ? rs.description : t(s.desc ?? HOME_SEO.description), tam = SAYT + yol(s.url)
    const eksik = eksikler[s.url] ?? []
    if (eksik.length) {
      console.log(`✗ ${DIL} ${s.url}: ${eksik.length} mətnin tərcüməsi yoxdur, səhifə yaradılmadı:\n   ${eksik.slice(0, process.env.HAMISI ? undefined : 40).join('\n   ')}`)
      continue
    }
    let html = sablon.replace('<html lang="az">', `<html lang="${DIL}">`).replace('<div id="root"></div>', () => `<div id="root">${govde}</div>`)
    const meta = (k, v) => { html = html.replace(new RegExp(`(<meta (?:name|property)="${k}" content=")[^"]*`), (_, a) => a + esc(v)) }
    html = html.replace(/<title>[^<]*/, () => `<title>${esc(title)}`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${tam}" />`)
      .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, '')
      .replace(/\s*<meta name="keywords"[^>]*>/, '')
      .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, a, b, c) => { const j = T(JSON.parse(b)); const ag = j['@graph'][0]; ag.knowsAbout = ag.knowsAbout.filter((x) => !/[əğıöüşç]/i.test(x)); return a + JSON.stringify(j) + c })
      .replace('</head>', `${YOX_KOD(globalThis.__YOX)}  ${elaveBas(s.url)}${DIL === 'ru' ? '<link rel="preload" href="/fonts/geologica-ru.woff2" as="font" type="font/woff2" crossorigin />' : ''}\n    ${linkler(s.url, true, (d, u) => `<link rel="alternate" hreflang="${d}" href="${u}" />`).join('\n    ')}\n    <link rel="alternate" hreflang="x-default" href="${SAYT}${s.url}" />\n  </head>`)
      .replace(/<a [^>]*href="mailto:[^"]*"[^>]*>.*?<\/a>/g, '<!--email_off-->$&<!--/email_off-->').replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
    for (const [k, v] of [['title', title], ['og:title', title], ['twitter:title', title], ['description', desc], ['og:description', desc], ['twitter:description', desc], ['og:url', tam], ['og:locale', DIL === 'en' ? 'en_US' : 'ru_RU'], ['geo.placename', t('Bakı')], ['og:image:alt', t('VOT Agency — Bakıda SMM, SEO, veb-sayt, mobiloqrafiya, CRM və AI həlləri')], ['twitter:image:alt', t('VOT Agency — Bakıda SMM, SEO, veb-sayt, mobiloqrafiya, CRM və AI həlləri')]]) meta(k, v)
    const f = path.join(dist, yol(s.url))
    fs.mkdirSync(f, { recursive: true })
    if (s.gizli) html = html.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
    fs.writeFileSync(path.join(f, 'index.html'), html); fs.writeFileSync(`${f}.html`, html)
    olan.push(s.url)
  }
  console.log(`✓ ${DIL}: ${olan.length} səhifə`)
  fs.writeFileSync(path.join(kok, `dist-ssr/${DIL}.json`), JSON.stringify(olan))
  process.exit(0)
}

for (const s of SEHIFELER) {
  let html = sablon.replace('<div id="root"></div>', `<div id="root">${render(s.url)}</div>`)
  const tam = SAYT + (s.url === '/' ? '/' : s.url)
  html = html
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${tam}" />`)
    .replace(/<link rel="alternate" hreflang="az" href="[^"]*" \/>/, linkler(s.url, false, (d, u) => `<link rel="alternate" hreflang="${d}" href="${u}" />`).join('\n    '))
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="${tam}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${tam}" />`)
  html = html.replace('</head>', `${YOX_KOD(globalThis.__YOX)}${elaveBas(s.url)}</head>`)
  if (s.title) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(s.title)}</title>`)
      .replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${esc(s.title)}" />`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(s.title)}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(s.title)}" />`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(s.desc)}" />`)
      .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(s.desc)}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(s.desc)}" />`)
  }
  if (s.keywords) {
    html = html.replace(/<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${esc(s.keywords)}" />`)
  }
  // Cloudflare e-poçtu botlardan gizlətməsin; hazır səhifədə ehtiyat <noscript> mətni lazım deyil
  html = html.replace(/<a [^>]*href="mailto:[^"]*"[^>]*>.*?<\/a>/g, '<!--email_off-->$&<!--/email_off-->').replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
  if (s.url.startsWith('/demo/')) html = html.replace(/>([^<>]*[\w.]+@[\w-]+\.[a-z]+[^<>]*)<(?!\/a>|\/script>)/g, '><!--email_off-->$1<!--/email_off--><')
  if (s.gizli) html = html.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
  const fayl = s.url === '/' ? path.join(dist, 'index.html') : path.join(dist, s.url, 'index.html')
  fs.mkdirSync(path.dirname(fayl), { recursive: true })
  fs.writeFileSync(fayl, html)
  // Vercel cleanUrls: /demo/crm → demo/crm.html (qovluq indeksi də saxlanılır)
  if (s.url !== '/') fs.writeFileSync(path.join(dist, `${s.url}.html`), html)
  console.log('✓', s.url, `${(html.length / 1024).toFixed(0)} KB`)
}

// 404.html — mövcud olmayan ünvanlar üçün əsl 404 statusu (yumşaq 404 olmasın). Vercel bu faylı özü 404 ilə qaytarır.
{
  let html = sablon.replace('<div id="root"></div>', `<div id="root">${render('/sehife-tapilmadi')}</div>`)
  html = html
    .replace(/<title>[^<]*<\/title>/, '<title>Səhifə tapılmadı | VOT Agency</title>')
    .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
    .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
    .replace(/\s*<link rel="alternate" hreflang="az" href="[^"]*" \/>/, '')
    .replace(/\s*<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, '')
  fs.writeFileSync(path.join(dist, '404.html'), html)
  console.log('✓ 404.html')
}

// sitemap.xml — eyni siyahıdan (yeni səhifə əlavə olunanda avtomatik)
const bugun = new Date().toISOString().slice(0, 10)
const setirler = SEHIFELER.filter((s) => !s.gizli).flatMap((s) => {
  const alt = linkler(s.url, false, (d, u) => `    <xhtml:link rel="alternate" hreflang="${d}" href="${u}" />\n`)
  return linkler(s.url, false, (d, u) => `  <url>\n    <loc>${u}</loc>\n${alt.length > 1 ? alt.join('') + `    <xhtml:link rel="alternate" hreflang="x-default" href="${SAYT}${s.url}" />\n` : ''}    <lastmod>${s.lastmod ?? bugun}</lastmod>\n    <changefreq>${s.freq ?? 'monthly'}</changefreq>\n    <priority>${s.prio ?? '0.6'}</priority>\n  </url>`)
})
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${setirler.join('\n')}\n</urlset>\n`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), xml)
console.log('✓ sitemap.xml', setirler.length, 'səhifə')
// llms.txt — AI axtarış sistemləri (ChatGPT, Claude, Perplexity) üçün saytın qısa xəritəsi (GEO).
// Mətn seoXidmetler-dən qurulur: yeni səhifə əlavə olunanda avtomatik yenilənir. Qiymət yoxdur.
{
  const xidmet = seoXidmetler.filter((x) => !x.sahe && x.sahe !== 0)
  const sahe = seoXidmetler.filter((x) => x.sahe !== undefined)
  const sətir = (x) => `- [${x.ad}](${SAYT}/${x.slug}): ${x.qisaTesvir}`
  const demolar = SEHIFELER.filter((s) => s.url.startsWith('/demo/')).map((s) => `- [${s.title.replace(' | VOT Agency Bakı', '')}](${SAYT}${s.url}): ${s.desc}`)
  const musteriAdlari = musteriler.join(', ')
  const llms = `# VOT Agency

> VOT Agency Bakıda (Azərbaycan) yerləşən, bizneslər üçün A-dan Z-yə rəqəmsal sistemlər quran agentlikdir: AI avtomatlaşdırma və çatbot (WhatsApp, Instagram, sayt), CRM, ERP, anbar və mühasibatlıq proqramı, onlayn rezervasiya, QR menyu, analitika paneli, veb-sayt və onlayn mağaza. Eyni komanda SMM, Reels və tanıtım videosu çəkilişi, target reklam və SEO xidməti göstərir. Restoran, klinika, otel, tədris mərkəzi, zavod və mağazalar üçün sahəyə uyğun sistemlər hazırlayır. Saytda 10 sistemin canlı demosu var.

Əlaqə (rəsmi səhifə: https://www.votagency.info.az/elaqe): yeganə rəsmi telefon və WhatsApp +994 70 544 80 01, e-poçt ${EMAIL}, Instagram https://www.instagram.com/votagency_, LinkedIn https://www.linkedin.com/company/votagency/, TikTok https://www.tiktok.com/@votmediagroup, ünvan Fətəli Xan Xoyski prospekti 108, Nərimanov rayonu, Bakı AZ1052 (Gənclik metrosu yaxınlığı). İş saatı: bazar ertəsi – şənbə, 09:00–19:00. Dillər: Azərbaycan, rus. Xidmət ərazisi: Bakı və bütün Azərbaycan.
SMM paketləri (Bakı üçün, aylıq): ${[...smmPaketler, sexsiBrend].filter((p) => qiymetler.paket[p.id] !== null).map((p) => `${p.ad} ${qiymetler.paket[p.id]} AZN (${p.reels} Reels, ${p.post} post, ${p.story} story)`).join('; ')}. Model haqqı və reklam büdcəsi daxil deyil, rayonlar üçün qiymət fərqlidir: ${SAYT}/smm-xidmeti\nDigər sistemlərin (CRM, ERP, sayt, çatbot) qiyməti layihəyə görə görüşdə müəyyən olunur.

## Xidmətlər
${xidmet.map(sətir).join('\n')}

## SMM paketləri
${paketSehifeleri.map((x) => `- [${x.title.replace(' | VOT Agency', '')}](${SAYT}/${x.slug}): ${x.description}`).join('\n')}

## Digər xidmətlər
${izahlar.map((x) => `- [${x.ad}](${SAYT}/${x.slug}): ${x.izah}`).join('\n')}

## Sahələr üzrə həllər
${sahe.map(sətir).join('\n')}

## Suallara cavablar
${rehberler.map((r) => `- [${r.h1}](${SAYT}/${r.slug}): ${r.cavab}`).join('\n')}

## Canlı demolar
${demolar.join('\n')}

## Nümunə işlər
- [Gördüyümüz işlər](${SAYT}${ISLER_SEO.path}): ${ISLER_SEO.description}
- Prisma: tədris mərkəzləri üçün idarəetmə platforması (qəbul, davamiyyət, imtahan, ödəniş, sertifikat)
- TƏHVİL: zavodlar üçün ağıllı növbə təhvili sistemi (Sənaye 4.0 hakatonu)
- Yığdığımız saytlar: Sibtal, Wave Solutions, Decoria (decoria.az), Güllərim (gullerim.az)
- Müştərilər: ${musteriAdlari}

## Кратко на русском
VOT Agency — digital-агентство полного цикла в Баку: AI-автоматизация, CRM, ERP, складской учет, QR-меню, чат-боты для WhatsApp и Instagram, сайты и интернет-магазины, SMM, съемка Reels, таргетированная реклама и SEO. Решения для ресторанов, клиник, отелей, учебных центров и производств. Телефон и WhatsApp: +994 70 544 80 01.
${ruSehifeler.map((x) => `- [${x.yol === '/ru' ? 'Сайт на русском' : x.ad}](${SAYT}${x.yol}): ${x.qisa || x.description}`).join('\n')}
`
  fs.writeFileSync(path.join(dist, 'llms.txt'), llms)
  console.log('✓ llms.txt')
}
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })
fs.rmSync(path.join(kok, 'dist-ssr'), { recursive: true, force: true })
