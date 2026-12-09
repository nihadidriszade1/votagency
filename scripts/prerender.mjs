// Build-dən sonra: dist/index.html şablonunu hər route üçün doldurur, səhifəyə öz başlığını/təsvirini/açar sözlərini/canonical-ını/hreflang-ını verir.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(kok, 'dist')
const SAYT = 'https://www.votagency.info.az'
const { render, seoXidmetler } = await import(path.join(kok, 'dist-ssr/entry-server.js'))
const sablon = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')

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
    .replace(/<link rel="alternate" hreflang="az" href="[^"]*" \/>/, `<link rel="alternate" hreflang="az" href="${tam}" />`)
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="${tam}" />`)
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
    `  <url>\n    <loc>${SAYT}${s.url}</loc>\n    <lastmod>${bugun}</lastmod>\n    <changefreq>${s.freq ?? 'monthly'}</changefreq>\n    <priority>${s.prio ?? '0.6'}</priority>\n  </url>`,
).join('\n')}\n</urlset>\n`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), xml)
console.log('✓ sitemap.xml', SEHIFELER.length, 'səhifə')
fs.rmSync(path.join(kok, 'dist-ssr'), { recursive: true, force: true })
