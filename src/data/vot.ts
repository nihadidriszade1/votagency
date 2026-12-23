import { t } from '../dil'
// VOT Agency — yeni ana səhifənin məzmunu (2026-12-13).
// Qayda: saytda qiymət YAZILMIR. Rəqəm, rəy, loqo yalnız real və icazəli olanlar.

export const WHATSAPP = '994705448001'
export const TELEFON = '0705448001'
export const EMAIL = 'info@votagency.info.az'
export const INSTAGRAM = 'https://www.instagram.com/votagency_'
export const LINKEDIN = 'https://www.linkedin.com/company/votagency/'
export const TIKTOK = 'https://www.tiktok.com/@votmediagroup'
export const UNVAN = 'Fətəli Xan Xoyski prospekti 108, Bakı (Gənclik metrosu yaxınlığı)'
export const IS_SAATI = 'B.e – Şənbə, 09:00 – 19:00'

// "Nə ilə məşğuluq" — xidmətlər (link: SEO səhifəsi, demo və ya əlaqə)
export const xidmetler = [
  { etiket: 'SMM', ad: 'SMM xidməti', izah: 'Instagram və TikTok strategiyası, kontent planı, Reels və aylıq satış yönümlü idarəçilik.', link: '/smm-xidmeti' },
  { etiket: 'Reels', ad: 'Video və Reels çəkilişi', izah: 'Hook ssenarisi, peşəkar çəkiliş, kinematik montaj, altyazı və səs dizaynı.', link: '/video-cekilis' },
  { etiket: 'Reklam', ad: 'Target reklam', izah: 'Instagram, Facebook və Google reklamları: daha ucuz müraciət, daha çox satış.', link: '/reklam-xidmeti' },
  { etiket: 'SEO', ad: 'SEO optimizasiya', izah: 'Google axtarışında ilk səhifəyə çıxın: texniki SEO, açar söz strategiyası, yerli SEO.', link: '/seo-xidmeti' },
  { etiket: 'Sayt', ad: 'Veb-sayt hazırlanması', izah: 'Sürətli, mobilə uyğun, SEO-ya hazır korporativ saytlar və onlayn mağazalar.', link: '/veb-sayt-hazirlanmasi' },
  { etiket: 'Tanıtım', ad: 'Tanıtım videosu', izah: 'Şirkət, məkan və məhsul üçün kinematik tanıtım çarxları, 2D animasiya və diktor səsi.', link: '/tanitim-videosu' },
  { etiket: 'CRM', ad: 'CRM sistemi', izah: 'Müştəri bazası, satış hunisi, Instagram və WhatsApp inteqrasiyası, analitika bir paneldə.', link: '/crm-sistemi' },
  { etiket: 'AI', ad: 'AI avtomatlaşdırma', izah: '7/24 WhatsApp və Instagram çatbotları, satış agentləri və iş axınlarının avtomatlaşdırılması.', link: '/ai-avtomatlasdirma' },
]

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t(text))}`

export type Kateqoriya = 'veb' | 'crm' | 'ai' | 'erp'
export const kateqoriyalar: { k: Kateqoriya | 'hamisi'; ad: string }[] = [
  { k: 'hamisi', ad: 'Hamısı' }, { k: 'veb', ad: 'Veb və e-ticarət' }, { k: 'crm', ad: 'CRM və marketinq' }, { k: 'ai', ad: 'AI və analitika' }, { k: 'erp', ad: 'ERP və idarəetmə' },
]
export type Sistem = { k: Kateqoriya; ad: string; qisa: string; nedir: string; bacarir: string[]; kime: string; sekil: string; demo: string }

// Canlı demosu olan sistemlər (src/pages/demos/*) — sekil: public/isler/demo
export const sistemler: Sistem[] = [
  { k: 'crm', ad: 'CRM', qisa: 'Müştəri və satış', nedir: 'Müştəriləriniz, satışlarınız və mesajlarınız bir paneldə.',
    bacarir: ['WhatsApp və Instagram müraciətləri avtomatik müştəri kartına düşür', 'Hər satışın hansı mərhələdə olduğunu görürsünüz', 'Unudulan zəng və görüş üçün xatırlatma gəlir'],
    kime: 'Satış komandası olan hər biznesə', sekil: '/isler/demo/crm.jpg', demo: '/demo/crm' },
  { k: 'erp', ad: 'ERP', qisa: 'Bütün şirkət bir yerdə', nedir: 'Satış, anbar, işçilər və maliyyə bir-biri ilə danışır.',
    bacarir: ['Satış olanda anbar və kassa özü yenilənir', 'Hər şöbənin işini bir ekrandan izləyirsiniz', 'Əl ilə köçürmə və səhvlər yox olur'],
    kime: 'Bir neçə şöbəsi olan şirkətə, zavoda', sekil: '/isler/demo/erp.jpg', demo: '/demo/erp' },
  { k: 'erp', ad: 'Anbar', qisa: 'Qalıq və təchizat', nedir: 'Hansı maldan nə qədər qaldığını anlıq görürsünüz.',
    bacarir: ['Mal girişi və çıxışı bir kliklə qeyd olunur', 'Az qalan mal üçün xəbərdarlıq gəlir', 'Rəf və bölmə üzrə yer göstərilir'],
    kime: 'Mağaza, distribütor, istehsalat', sekil: '/isler/demo/inventory-resource.jpg', demo: '/demo/inventory-resource' },
  { k: 'erp', ad: 'Mühasibatlıq', qisa: 'Gəlir və xərc', nedir: 'Pulun hara getdiyini hər gün görürsünüz.',
    bacarir: ['Gəlir və xərc kateqoriyalarla yazılır', 'Balans və mənfəət özü hesablanır', 'Ay sonu hesabat hazır olur'],
    kime: 'Hər kiçik və orta biznesə', sekil: '/isler/demo/accounting.jpg', demo: '/demo/accounting' },
  { k: 'crm', ad: 'Rezerv və növbə', qisa: 'Onlayn qeydiyyat', nedir: 'Müştəri boş saatı özü seçir, zəng etməyə ehtiyac qalmır.',
    bacarir: ['Boş və dolu saatlar avtomatik görünür', 'Müştəriyə təsdiq və xatırlatma gedir', 'Hər işçinin öz təqvimi olur'],
    kime: 'Klinika, salon, kurs, xidmət mərkəzi', sekil: '/isler/demo/appointments-project.jpg', demo: '/demo/appointments-project' },
  { k: 'ai', ad: 'AI çatbot', qisa: '7/24 cavab verən köməkçi', nedir: 'Müştəriyə gecə də, bayramda da saniyələr içində cavab verir.',
    bacarir: ['WhatsApp, Instagram və saytda yazışır', 'Sifariş və rezervasiya qəbul edir', 'Çətin sualı menecerə ötürür'],
    kime: 'Çox mesaj alan hər biznesə', sekil: '/isler/demo/ai-automation.jpg', demo: '/demo/ai-automation' },
  { k: 'veb', ad: 'Onlayn mağaza', qisa: 'Satış saytı', nedir: 'Məhsullarınız internetdə 24 saat satılır.',
    bacarir: ['Kataloq, səbət və onlayn ödəniş', 'Sifariş birbaşa anbar və CRM-ə düşür', 'Mobil telefonda rahat işləyir'],
    kime: 'Məhsul satan mağaza və brendlərə', sekil: '/isler/demo/ecommerce.jpg', demo: '/demo/ecommerce' },
  { k: 'crm', ad: 'Marketinq avtomatlaşdırma', qisa: 'Özü işləyən kampaniya', nedir: 'Müştəriyə doğru anda doğru mesaj özü gedir.',
    bacarir: ['Qeydiyyatdan sonra salamlama mesajı', 'Yarımçıq qalan sifariş üçün xatırlatma', 'Köhnə müştəriyə təkrar təklif'],
    kime: 'Müştəri bazası olan hər biznesə', sekil: '/isler/demo/marketing-automation.jpg', demo: '/demo/marketing-automation' },
  { k: 'ai', ad: 'Analitika paneli', qisa: 'Rəqəmlər bir ekranda', nedir: 'Satış, gəlir və sayt trafiki bir dashboard-da.',
    bacarir: ['Gündəlik və həftəlik qrafiklər', 'Hansı kanal daha çox gəlir gətirir', 'Rəhbər üçün qısa xülasə'],
    kime: 'Qərarı rəqəmlə vermək istəyən rəhbərə', sekil: '/isler/demo/analytics-bi.jpg', demo: '/demo/analytics-bi' },
  { k: 'veb', ad: 'Veb-sayt', qisa: 'Sayt və landing', nedir: 'Sürətli, mobilə uyğun və Google-da tapılan sayt.',
    bacarir: ['Landing, korporativ sayt və onlayn mağaza', 'SEO və sürət optimallaşdırması', 'Müraciət formu birbaşa CRM-ə'],
    kime: 'İnternetdə görünmək istəyən hər biznesə', sekil: '/isler/demo/website-builder.jpg', demo: '/demo/website-builder' },
]

// Demosu olmayan, sifarişlə qurulan AI həlləri (qiymətsiz)
export const aiHeller = [
  'AI səsli resepşn: zənglərə cavab, rezervasiya qəbulu',
  'AI sənəd emalı: müqavilə, faktura, PDF-dən məlumat çıxarma',
  'Şirkət üçün AI bilik bazası və daxili köməkçi',
  'Görüntü analizi: obyekt tanıma, sayma, monitorinq',
  'n8n və Make ilə iş axınlarının avtomatlaşdırılması',
  'Fərdi AI proqram və inteqrasiyalar',
]

export type Sahe = {
  ad: string
  sehife?: string // ətraflı SEO səhifəsi
  problem: string
  hell: string
  sistemler: string[]
  video?: { src: string; poster: string; izah: string }
  media?: { tip: 'video' | 'sekil' | 'slayd'; src: string; poster?: string; izah: string; slaydlar?: string[] }
}

export const saheler: Sahe[] = [
  {
    ad: 'Sənaye və zavodlar',
    sehife: '/zavod-ucun-erp',
    problem: 'Növbə dəyişəndə məlumat itir, anbar və istehsal ayrı-ayrı cədvəllərdə aparılır.',
    hell: 'A-dan Z-yə sistem: ERP, anbar, növbə təhvili, işçi və avadanlıq uçotu.',
    sistemler: ['ERP', 'Anbar', 'Növbə təhvili', 'Analitika'],
    media: { tip: 'slayd', src: '/isler/tehvil/s01.jpg', izah: 'TƏHVİL: zavodlar üçün ağıllı növbə təhvili (Sənaye 4.0 hakatonu)', slaydlar: ['/isler/tehvil/s01.jpg', '/isler/tehvil/s02.jpg', '/isler/tehvil/s05.jpg', '/isler/tehvil/s09.jpg', '/isler/tehvil/s13.jpg', '/isler/tehvil/s14.jpg', '/isler/tehvil/s15.jpg', '/isler/tehvil/s23.jpg'] },
  },
  {
    ad: 'Klinika və laboratoriya',
    sehife: '/klinika-ucun-crm',
    problem: 'Zənglər və mesajlar cavabsız qalır, qəbul cədvəli əl ilə aparılır.',
    hell: 'AI qəbul köməkçisi, onlayn növbə, pasiyent bazası və nəticə bildirişləri.',
    sistemler: ['AI çatbot', 'Görüş və növbə', 'CRM'],
    media: { tip: 'slayd', src: '/isler/klinika/s01.jpg', izah: 'Klinika üçün AI sistem təqdimatı', slaydlar: ['/isler/klinika/s01.jpg', '/isler/klinika/s02.jpg', '/isler/klinika/s03.jpg', '/isler/klinika/s04.jpg', '/isler/klinika/s05.jpg', '/isler/klinika/s06.jpg', '/isler/klinika/s07.jpg', '/isler/klinika/s08.jpg', '/isler/klinika/s09.jpg', '/isler/klinika/s10.jpg'] },
    video: { src: '/isler/sistem-laboratoriya.mp4', poster: '/isler/sistem-laboratoriya.jpg', izah: 'Laboratoriya: nəticə hazır olan kimi pasiyentə avtomatik göndərilir' },
  },
  {
    ad: 'Otel',
    sehife: '/otel-ucun-proqram',
    problem: 'Rezervasiyaların böyük hissəsi komissiya alan platformalardan gəlir.',
    hell: 'WhatsApp və saytda birbaşa rezervasiya qəbul edən AI bot, otaq və qonaq idarəsi.',
    sistemler: ['AI çatbot', 'Rezervasiya', 'CRM'],
    media: { tip: 'slayd', src: '/isler/otel/s01.jpg', izah: 'Otel üçün AI sistem təqdimatı: 15 həll', slaydlar: ['/isler/otel/s01.jpg', '/isler/otel/s02.jpg', '/isler/otel/s03.jpg', '/isler/otel/s04.jpg', '/isler/otel/s05.jpg', '/isler/otel/s06.jpg', '/isler/otel/s07.jpg', '/isler/otel/s08.jpg', '/isler/otel/s09.jpg', '/isler/otel/s10.jpg', '/isler/otel/s11.jpg', '/isler/otel/s12.jpg', '/isler/otel/s13.jpg', '/isler/otel/s14.jpg', '/isler/otel/s15.jpg'] },
  },
  {
    ad: 'Restoran və kafe',
    sehife: '/restoran-ucun-proqram',
    problem: 'Sifariş, masa rezervi və anbar ayrı-ayrı yerlərdə izlənir.',
    hell: 'Sifariş və rezerv sistemi, anbar qalığı, müştəri bazası, avtomatik cavab.',
    sistemler: ['Sifariş', 'Anbar', 'AI çatbot'],
    media: { tip: 'video', src: '/isler/sistem-avto-cavab.mp4', poster: '/isler/sistem-avto-cavab.jpg', izah: 'Müştəri mesajlarına avtomatik cavab' },
  },
  {
    ad: 'Tədris mərkəzi',
    sehife: '/tedris-merkezi-ucun-proqram',
    problem: 'Müraciətlər Instagram-da itir, qeydiyyat və ödəniş dəftərdə aparılır.',
    hell: 'İmtahan, davamiyyət, qəbul, ödəniş və sertifikat bir platformada. Müəllim, tələbə və rəhbər hər biri öz panelində.',
    sistemler: ['Prisma', 'Davamiyyət', 'İmtahan', 'SMM'],
    media: { tip: 'sekil', src: '/isler/prisma.jpg', izah: 'Prisma: kurs və tədris mərkəzləri üçün idarəetmə sistemi (prisma.az)' },
  },
  {
    ad: 'Şəhər və ictimai xidmətlər',
    problem: 'Vətəndaş rəyi və şəhər göstəriciləri toplanmır.',
    hell: 'Rəqəmsal reytinq və rəy platforması, analitika paneli.',
    sistemler: ['Platforma', 'Analitika'],
    media: { tip: 'sekil', src: '/isler/cityrate.jpg', izah: 'CityRate: şəhərin rəqəmsal güzgüsü' },
  },
]

export const evezEdir = [
  { kohne: 'Excel cədvəlləri və dəftər', yeni: 'Hər şey bir paneldə, hər işçi öz hissəsini görür' },
  { kohne: 'WhatsApp-da itən müştəri mesajları', yeni: 'AI 7/24 cavab verir, müraciət CRM-ə düşür' },
  { kohne: 'Kağız qaimə və anbar sayımı', yeni: 'Qalıq anlıq görünür, az qalanda xəbərdarlıq gəlir' },
  { kohne: '"Bu ay nə qədər satdıq?" sualı', yeni: 'Gəlir və satış hər gün dashboard-da' },
]

// Əməkdaşlıq etdiyimiz şirkətlər — saytdakı köhnə siyahı + yeni əlavələr.
export const musteriler = [
  'Monc Group', 'Samor.az', 'Saner Plaza', 'Lumera Boutique', 'Nexus Mind', 'Karagöz Cafe',
  'Formachi Business', 'Baloğlan Şadlıq Sarayı', 'Talant Tədris Mərkəzi', 'KOLYA',
  'Decoria', 'Güllərim', 'Wood Glow', 'Fosfor Lüstürlər', 'Hoxmed', 'Sika Holding',
  'Sibtal', 'Wave Solutions',
]
// İstifadəçinin göndərəcəyi əlavə loqolar üçün yer (boş qaldıqca göstərilmir).
export const elaveMusteriler: string[] = []

// Yığdığımız saytlar
export type Sayt = { ad: string; ne: string; sekil: string; url?: string }
export const saytlar: Sayt[] = [
  { ad: 'Samor.az', ne: 'Suşi restoranı: menyu və onlayn sifariş', sekil: '/isler/sayt/samor.webp', url: 'https://www.samor.az' },
  { ad: 'Saner Plaza', ne: 'Biznes mərkəzinin korporativ saytı', sekil: '/isler/sayt/saner.webp', url: 'https://www.sanerplaza.com' },
  { ad: 'Formachi', ne: 'Futbol formaları mağazası', sekil: '/isler/sayt/formachi.webp', url: 'https://formachi.com' },
  { ad: 'Nexus Mind', ne: 'Onlayn psixoloq konsultasiyası platforması', sekil: '/isler/sayt/nexus.webp', url: 'https://www.nexusmind.az' },
  { ad: 'Decoria', ne: 'Dekor və interyer məhsulları mağazası', sekil: '/isler/sayt/decoria.webp', url: 'https://decoria.az' },
  { ad: 'Güllərim', ne: 'Gül, bitki və ağac mağazası', sekil: '/isler/sayt/gullerim.webp', url: 'https://gullerim.az' },
  { ad: 'Monc Agency', ne: 'Rəqəmsal agentliyin saytı', sekil: '/isler/sayt/monc.webp', url: 'https://monc-agency.vercel.app' },
  { ad: 'Lumera', ne: 'Butik üçün onlayn mağaza', sekil: '/isler/sayt/lumera.webp' },
  { ad: 'Karagöz.az', ne: 'Kafe saytı', sekil: '/isler/sayt/karagoz.webp' },
]

export type Is = { src: string; poster: string; musteri: string; ne: string; uf?: boolean; genis?: boolean }

// SMM və video işləri (public/isler)
export const smmIsler: Is[] = [
  { src: '/isler/baloglan.mp4', poster: '/isler/baloglan-2.jpg', musteri: 'Baloğlan Şadlıq Sarayı', ne: 'Məkan turu, Reels', genis: true },
  { src: '/isler/kolya.mp4', poster: '/isler/kolya.jpg', musteri: 'KOLYA', ne: 'Zinət brendi, reklam videosu' },
  { src: '/isler/talant-qisa-film.mp4', poster: '/isler/talant-qisa-film.jpg', musteri: 'Talant Tədris Mərkəzi', ne: 'Qısa metrajlı tanıtım filmi', uf: true },
  { src: '/isler/codementor.mp4', poster: '/isler/codementor-2.jpg', musteri: 'Codementor', ne: 'Xidmət tanıtımı, motion' },
  { src: '/isler/talant-pese-kurslari.mp4', poster: '/isler/talant-pese-kurslari.jpg', musteri: 'Talant Tədris Mərkəzi', ne: 'Peşə kursları tanıtımı' },
  { src: '/isler/tecrube-proqrami.mp4', poster: '/isler/tecrube-proqrami.jpg', musteri: 'Tədris proqramı', ne: '8–15 yaşlı uşaqlar üçün tanıtım' },
  { src: '/isler/video-1024.mp4', poster: '/isler/video-1024.jpg', musteri: 'VOT', ne: 'SMM xidmətimizin tanıtımı' },
  { src: '/isler/sesli.mp4', poster: '/isler/sesli.jpg', musteri: 'Qısa reklam çarxı', ne: 'Reels' },
  { src: '/isler/tanitim-2.mp4', poster: '/isler/tanitim-2.jpg', musteri: 'Aparıcı ilə tanıtım', ne: 'Sosial media videosu' },
]

// Bütün video işlərimiz (xidmət səhifələrində hamısı göstərilir). Son 4-ü Nihadın reposundakı public/portfel-dəndir.
export const butunIsler: Is[] = [
  ...smmIsler,
  { src: '/portfel/talant-reqemsal-bacariq.mp4', poster: '/portfel/talant-reqemsal-bacariq.jpg', musteri: 'Talant Tədris Mərkəzi', ne: 'Şəkidə rəqəmsal bacarıqlar' },
  { src: '/portfel/gitara-cekilis.mp4', poster: '/portfel/gitara-cekilis.jpg', musteri: 'Çəkiliş', ne: 'Gitara ifası, Reels' },
  { src: '/portfel/vot-backstage.mp4', poster: '/portfel/vot-backstage.jpg', musteri: 'VOT', ne: 'Backstage, motion qrafika' },
  { src: '/portfel/vot-kofe-karikatura.mp4', poster: '/portfel/vot-kofe-karikatura.jpg', musteri: 'VOT', ne: 'Karikatura animasiyası' },
]

export type Uzv = { ad: string; vezife: string; sahe: string; foto?: string }

export const komanda: Uzv[] = [
  { ad: 'Tamerlan Nəsrullayev', vezife: 'Təsisçi, marketoloq', sahe: 'Strategiya, satış və marketinq planı' },
  { ad: 'Rafiq Safarov', vezife: 'CTO', sahe: 'Veb platformalar, CRM və ERP sistemləri' },
  { ad: 'Nihat İdriszadə', vezife: 'CTO', sahe: 'AI agentlər, çatbotlar, avtomatlaşdırma' },
  { ad: 'Vüsalə Əliyeva', vezife: 'Marketoloq, targetoloq', sahe: 'Meta reklam, hədəf kütlə, analitika' },
  { ad: 'Səbinə Nəbiyeva', vezife: 'Satış meneceri, model', sahe: 'Müştəri ilə ilk görüş, çəkilişlər' },
  { ad: 'Turqut Mustafayev', vezife: 'Kameraman', sahe: 'Çəkiliş, işıq, Reels kadrları' },
  { ad: 'Səma Şəldiyeva', vezife: 'Aparıcı, model', sahe: 'Kamera qarşısı, tanıtım videoları' },
  { ad: 'Rəhimə Rəhimova', vezife: 'Aparıcı, influenser', sahe: 'Kamera qarşısı, sosial media' },
]

export const proses = [
  { ad: 'Görüş', izah: 'Biznesinizi dinləyirik: hansı iş əl ilə gedir, harada müştəri itir.' },
  { ad: 'Analiz və plan', izah: 'Hansı sistem lazımdır, hansı lazım deyil: aydın plan və müddət.' },
  { ad: 'Qurulum', izah: 'Sistemi sizin işinizə uyğun qururuq, köhnə məlumatı köçürürük.' },
  { ad: 'Təlim və dəstək', izah: 'Komandanızı öyrədirik, sonra da yanınızda qalırıq.' },
]

// Müştəri rəyləri: yalnız müştərinin özünün yazdığı və icazə verdiyi rəy əlavə olunur. Boş qaldıqca saytda bölmə görünmür.
export const reyler: { ad: string; sirket: string; rey: string }[] = []
