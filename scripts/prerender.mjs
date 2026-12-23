// Build-dən sonra: dist/index.html şablonunu hər route üçün doldurur, səhifəyə öz başlığını/təsvirini/açar sözlərini/canonical-ını/hreflang-ını verir.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(kok, 'dist')
const SAYT = 'https://www.votagency.info.az'
const { render, seoXidmetler, musteriler, rehberler, ISLER_SEO, MEXFILIK_SEO, ELAQE_SEO, MESLEHET_SEO, EMAIL, XIDMET_YOLLARI, REHBER_MENYU, RU_CUT, ruSehifeler } = await import(path.join(kok, 'dist-ssr/entry-server.js'))
const sablon = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')

// Yüngül siyahılar (data/yollar.ts) əsl məzmunla üst-üstə düşməlidir, yoxsa səhifə menyusuz və ya dil keçidsiz qalar
{
  const eyni = (ad, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`data/yollar.ts yenilənməyib: ${ad}`) }
  eyni('XIDMET_YOLLARI', XIDMET_YOLLARI, seoXidmetler.map((x) => x.slug))
  eyni('REHBER_MENYU', REHBER_MENYU, rehberler.map(({ slug, ad }) => ({ slug, ad })))
  eyni('RU_CUT', RU_CUT, Object.fromEntries(ruSehifeler.map((x) => [x.az, x.yol])))
}
// Səhifənin öz hissəsi (js/css) gec tapılmasın deyə HTML-ə əvvəlcədən yazılır
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf-8'))
const giris = Object.keys(manifest).find((k) => manifest[k].isEntry)
const hisseler = (acar, gorulen = new Set()) => { if (acar !== giris && !gorulen.has(acar)) { gorulen.add(acar); (manifest[acar].imports ?? []).forEach((i) => hisseler(i, gorulen)) } return gorulen }
const elaveBas = (url) => {
  const m = url === '/' ? [] : url.startsWith('/ru') ? ['src/pages/RuSehife.tsx'] : url.startsWith('/demo/') ? ['src/components/yeni/DemoAlt.tsx'] : ['src/pages/Daxili.tsx']
  const h = [...new Set(m.flatMap((x) => [...hisseler(x)]))]
  return [...h.flatMap((x) => (manifest[x].css ?? []).map((c) => `<link rel="stylesheet" href="/${c}" />`)), ...h.map((x) => `<link rel="modulepreload" crossorigin href="/${manifest[x].file}" />`)].join('')
}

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
  ...ruSehifeler.map((x) => ({ url: x.yol, title: x.title, desc: x.description, keywords: `${x.acarSozler.join(', ')}, VOT Agency`, prio: x.yol === '/ru' ? '0.9' : '0.8', freq: 'monthly', dil: 'ru', az: x.az })),
  { url: MESLEHET_SEO.path, title: MESLEHET_SEO.title, desc: MESLEHET_SEO.description, keywords: MESLEHET_SEO.keywords, prio: '0.8', freq: 'weekly' },
  { url: ISLER_SEO.path, title: ISLER_SEO.title, desc: ISLER_SEO.description, keywords: ISLER_SEO.keywords, prio: '0.8', freq: 'monthly' },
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

for (const s of SEHIFELER) {
  let html = sablon.replace('<div id="root"></div>', `<div id="root">${render(s.url)}</div>`)
  const tam = SAYT + (s.url === '/' ? '/' : s.url)
  html = html
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${tam}" />`)
    .replace(/<link rel="alternate" hreflang="az" href="[^"]*" \/>/, `<link rel="alternate" hreflang="az" href="${SAYT}${s.az ?? s.url}" />${RU_CUT[s.az ?? s.url] ? `\n    <link rel="alternate" hreflang="ru" href="${SAYT}${RU_CUT[s.az ?? s.url]}" />` : ''}`)
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="${SAYT}${s.az ?? s.url}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${tam}" />`)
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
  if (s.dil === 'ru') html = html.replace('<html lang="az">', '<html lang="ru">').replace('content="az_AZ"', 'content="ru_RU"').replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g, '$1VOT Agency: digital-агентство в Баку')
    .replace('<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin />', '<link rel="preload" href="/fonts/golos-cyr.woff2" as="font" type="font/woff2" crossorigin />')
  html = html.replace('</head>', `${elaveBas(s.url)}</head>`)
  // Cloudflare e-poçtu botlardan gizlətməsin; hazır səhifədə ehtiyat <noscript> mətni lazım deyil
  html = html.replace(/<a [^>]*href="mailto:[^"]*"[^>]*>.*?<\/a>/g, '<!--email_off-->$&<!--/email_off-->').replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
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
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SEHIFELER.map(
  (s) =>
    `  <url>\n    <loc>${SAYT}${s.url}</loc>\n    <lastmod>${s.lastmod ?? bugun}</lastmod>\n    <changefreq>${s.freq ?? 'monthly'}</changefreq>\n    <priority>${s.prio ?? '0.6'}</priority>\n  </url>`,
).join('\n')}\n</urlset>\n`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), xml)
console.log('✓ sitemap.xml', SEHIFELER.length, 'səhifə')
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
Qiymətlər saytda göstərilmir: hər layihə biznesin ehtiyacına görə görüşdə müəyyən olunur.

## Xidmətlər
${xidmet.map(sətir).join('\n')}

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
${ruSehifeler.map((x) => `- [${x.yol === '/ru' ? 'Сайт на русском' : x.ad}](${SAYT}${x.yol}): ${x.qisa || x.description}`).join('\n')}

VOT Agency — digital-агентство полного цикла в Баку: AI-автоматизация, CRM, ERP, складской учет, QR-меню, чат-боты для WhatsApp и Instagram, сайты и интернет-магазины, SMM, съемка Reels, таргетированная реклама и SEO. Решения для ресторанов, клиник, отелей, учебных центров и производств. Телефон и WhatsApp: +994 70 544 80 01.
`
  fs.writeFileSync(path.join(dist, 'llms.txt'), llms)
  console.log('✓ llms.txt')
}
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })
fs.rmSync(path.join(kok, 'dist-ssr'), { recursive: true, force: true })
