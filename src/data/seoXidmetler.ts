// Axtarış üçün xidmət səhifələri (SEO). Hər səhifə bir axtarış niyyətinə cavab verir:
// title ≤ 60 simvol, description ≤ 155 simvol, H1-də əsas açar söz, mətn və FAQ-da yaxın ifadələr (semantik sahə).
// Prerender (scripts/prerender.mjs) bu siyahıdan hər səhifəni HTML-ə çevirir, sitemap.xml-i də buradan qurur.

export interface SeoXidmet {
  slug: string
  ad: string // menyu/breadcrumb adı
  qisaTesvir: string // ana səhifə kartı və menyu üçün 1 sətirlik dəyər təklifi
  title: string
  description: string
  h1: string
  vurgu: string // H1-dən sonra kursiv serif hissə
  giris: string
  gostericiler: { deyer: string; etiket: string }[]
  daxildir: { b: string; t: string }[]
  proses: string[]
  kimler: string[]
  faq: { s: string; c: string }[]
  videolar?: string[] // public/portfel/<ad>.mp4
  demo?: string // /demo/... keçidi
  demoBasliq?: string
  demoTesvir?: string
  acarSozler: string[]
  ruQisa?: string // rusca qısa xülasə (Bakıda axtarışın bir hissəsi rusca gedir)
  cedvel?: { basliq: string; bas: string[]; setir: string[][] } // müqayisə cədvəli
  sahe?: number // data/vot.ts saheler indeksi: səhifədə həmin sahənin real nümunəsi göstərilir
}

export const seoXidmetler: SeoXidmet[] = [
  {
    slug: 'smm-xidmeti',
    ad: 'SMM xidməti',
    qisaTesvir: 'Instagram və TikTok strategiyası, kontent planı, Reels və aylıq satış yönümlü idarəçilik.',
    title: 'SMM xidməti Bakıda: paketlər və qiymətlər | VOT Agency',
    description:
      'Bakıda SMM paketləri ayda 800 ₼-dan: Reels çəkilişi, post, story, reklam. Hazır paket seçin və ya öz paketinizi yığın, qiyməti dərhal görün.',
    h1: 'SMM xidməti',
    vurgu: 'Instagram və TikTok üçün',
    giris:
      'VOT Agency biznesinizin sosial media hesablarını başdan-ayağa idarə edir: strategiya, kontent planı, çəkiliş, montaj, paylaşım, şərhlərə cavab və reklam. Məqsəd izləyici saymaq deyil — səhifədən gələn zəng, mesaj və satışdır.',
    gostericiler: [
      { deyer: '13 video', etiket: 'real işlərimiz bu səhifədə' },
      { deyer: '100%', etiket: 'öz çəkiliş və montaj heyəti' },
      { deyer: '24 saat', etiket: 'pulsuz SWOT analiz təhvil' },
    ],
    daxildir: [
      { b: 'SWOT analizi və strategiya', t: 'Rəqiblərinizə, auditoriyanıza və səhifənizin indiki vəziyyətinə baxıb aylıq yol xəritəsi (roadmap) hazırlayırıq.' },
      { b: 'Kontent planı', t: 'Ayın hər günü üçün nə, nə vaxt və hansı formatda paylaşılacağı əvvəlcədən təsdiqlənir.' },
      { b: 'Reels və post çəkilişi', t: 'Komandamız məkana gəlib məhsulu, ustanı, prosesi çəkir; montajı, altyazısı və səsi bizdədir.' },
      { b: 'Dizayn və vizual üslub', t: 'Brend rənglərinizlə vahid görünüş: kapaklar, story şablonları, karusel postlar.' },
      { b: 'Target reklam', t: 'Instagram və Facebook reklamı yaşa, şəhərə və maraqlara görə hədəflənir, büdcə hər həftə optimallaşdırılır.' },
      { b: 'Hesabat', t: 'Hər ay baxış, qarşılıqlı əlaqə, mesaj və müraciət sayı ilə sadə hesabat.' },
    ],
    proses: ['Pulsuz SWOT analizi', 'Strategiya və kontent planı', 'Çəkiliş və montaj', 'Paylaşım və reklam', 'Aylıq hesabat və düzəliş'],
    kimler: ['Restoran, kafe, şadlıq sarayı', 'Klinika, gözəllik salonu', 'Tədris mərkəzi və kurslar', 'Mağaza, butik, onlayn satış', 'Avtosalon, icarə, xidmət şirkətləri'],
    faq: [
      { s: 'SMM xidmətinə nələr daxildir?', c: 'Strategiya, kontent planı, Reels və post çəkilişi, montaj, dizayn, paylaşım, şərh və mesajların idarəsi, target reklam və aylıq hesabat. Paket biznesinizin ehtiyacına görə qurulur.' },
      { s: 'Nəticəni nə vaxt görmək olar?', c: 'Səhifənin görünüşü ilk ayda dəyişir. Davamlı izləyici və müraciət artımı adətən 2–3 aylıq ardıcıl işdən sonra görünür; reklamla bu müddət qısalır.' },
      { s: 'Yalnız Bakıda işləyirsiniz?', c: 'Xeyr. Bakıdan əlavə Şəki, Gəncə, Sumqayıt və digər bölgələrdə də çəkiliş edirik; idarəçilik isə bütün Azərbaycan üzrə uzaqdan aparılır.' },
      { s: 'Qiymət necə müəyyən olunur?', c: 'Hazır paketlər Bakıda ayda 800 ₼-dan başlayır, öz paketinizi də bu səhifədə yığıb qiymətini görə bilərsiniz. Ssenari, çəkiliş, montaj və paylaşım daxildir, model haqqı və reklam büdcəsi daxil deyil. Rayonlar üçün qiymət fərqlidir.' },
    ],
    videolar: ['vot-backstage', 'baloglan-sadliq-sarayi', 'kolya-zinet'],
    acarSozler: ['smm xidməti', 'smm bakı', 'smm agentliyi', 'sosial media idarəçiliyi', 'instagram idarəçiliyi', 'smm qiymətləri'],
  },
  {
    slug: 'video-cekilis',
    ad: 'Video və Reels çəkilişi',
    qisaTesvir: 'Hook ssenarisi, 4K mobiloqrafiya, kinematik montaj, altyazı və səs dizaynı.',
    title: 'Reels və video çəkilişi, mobiloqrafiya — Bakı | VOT Agency',
    description:
      'Instagram Reels, TikTok və reklam videosu çəkilişi: ssenari, 4K çəkiliş, montaj, altyazı və səs dizaynı. Bakı və bölgələrdə peşəkar mobiloqrafiya.',
    h1: 'Reels və video çəkilişi',
    vurgu: 'ssenaridən montaja qədər',
    giris:
      'Qısa video bu gün satışın əsas yoludur. Biz videonu təkcə çəkmirik: ilk 3 saniyəni tutan hook yazırıq, kadrı qururuq, montajı ritmə uyğun edir, altyazı və səs effektləri ilə tamamlayırıq. Nəticə — sona qədər izlənən və müraciət gətirən video.',
    gostericiler: [
      { deyer: '4K 60fps', etiket: 'peşəkar mobiloqrafiya və kamera' },
      { deyer: '1–3 gün', etiket: 'sürətli montaj və təhvil' },
      { deyer: '3 san.', etiket: 'diqqət tutan hook ssenarisi' },
    ],
    daxildir: [
      { b: 'Ssenari və hook', t: 'Videonun ilk saniyələrini auditoriyanın dilində yazırıq — izləyici keçib getməsin.' },
      { b: '4K mobiloqrafiya və kamera çəkilişi', t: 'Stabilizatorla axıcı kadrlar, işıq və səs avadanlığı, məkanda peşəkar çəkiliş.' },
      { b: 'Montaj və rəng', t: 'Ritmə uyğun kəsim, keçidlər, kinematik rəng korreksiyası.' },
      { b: 'Altyazı və qrafika', t: 'Azərbaycanca altyazı, açar sözlər, loqo və motion qrafika.' },
      { b: 'Səs dizaynı', t: 'Səs təmizləmə, effektlər, lisenziyalı musiqi.' },
      { b: 'Platformaya uyğun format', t: 'Instagram Reels, TikTok, YouTube Shorts və reklam üçün ayrıca versiyalar.' },
    ],
    proses: ['Brif və ssenari', 'Çəkiliş günü', 'Montaj, altyazı, səs', 'Düzəlişlər', 'Hazır fayllar və paylaşım'],
    kimler: ['Brendini tanıtmaq istəyən bizneslər', 'Məkan turu (restoran, saray, otel)', 'Ekspert və həkim videoları', 'Məhsul və xidmət reklamı', 'Kamera arxası və komanda videoları'],
    faq: [
      { s: 'Bir Reels videosunun hazırlanması nə qədər çəkir?', c: 'Çəkiliş adətən 1–3 saat, montaj isə 1–3 iş günü çəkir. Bir çəkiliş günündə bir neçə video üçün material toplanır.' },
      { s: 'Mobiloqrafiya nədir?', c: 'Müasir telefon və stabilizatorla peşəkar səviyyədə çəkilişdir. Sosial media üçün çevik və sürətlidir; lazım olanda kamera ilə də çəkirik.' },
      { s: 'Ssenarini kim yazır?', c: 'Ssenarini və hook-u biz yazırıq, siz təsdiqləyirsiniz. İstəsəniz öz fikrinizi də əsas götürürük.' },
      { s: 'Bölgələrə gəlirsiniz?', c: 'Bəli. Bakıdan əlavə Şəki və digər bölgələrdə çəkilişlərimiz olub; yol xərci təklifdə ayrıca göstərilir.' },
    ],
    videolar: ['baloglan-sadliq-sarayi', 'talant-reqemsal-bacariq', 'gitara-cekilis'],
    acarSozler: ['reels çəkilişi', 'video çəkiliş', 'mobiloqrafiya', 'instagram video çəkilişi', 'tiktok video', 'video montaj'],
  },
  {
    slug: 'reklam-xidmeti',
    ad: 'Target reklam',
    qisaTesvir: 'Instagram, Facebook və Google Ads performans reklamları — daha ucuz müraciət, daha yüksək satış.',
    title: 'Target reklam nədir, necə qurulur? Instagram, Facebook, Google | VOT Agency',
    description:
      'Bakıda Instagram, Facebook (Meta) və Google Ads target reklamı: dəqiq auditoriya, A/B test, retargeting və şəffaf müraciət hesabatı. Büdcənizi ağılla idarə edin.',
    h1: 'Target reklam',
    vurgu: 'Instagram, Meta və Google-da',
    giris:
      'Reklam "boost" düyməsi deyil. Kimə göstəriləcəyini, hansı videonun işləyəcəyini və bir müraciətin neçəyə başa gəldiyini əvvəlcədən hesablayırıq. Hər həftə nəticəyə baxıb büdcəni ən çox satış gətirən reklama yönəldirik.',
    gostericiler: [
      { deyer: 'Meta + Google', etiket: 'Instagram, Facebook və Google bir planda' },
      { deyer: 'A/B test', etiket: 'hər kampaniyada bir neçə kreativ yoxlanır' },
      { deyer: 'Həftəlik', etiket: 'şəffaf ROI və xərc hesabatı' },
    ],
    daxildir: [
      { b: 'Auditoriya araşdırması', t: 'Şəhər, yaş, maraq, axtarış niyyəti və davranışa görə dəqiq hədəf qrupları.' },
      { b: 'Reklam kreativi', t: 'Reklam üçün ayrıca çəkilmiş video və vizuallar — 2–3 variantla A/B test.' },
      { b: 'Meta & Google Ads qurulması', t: 'Ads Manager və Google Search-də müraciət, mesaj, zəng və satış məqsədli kampaniyalar.' },
      { b: 'Büdcə optimallaşdırması', t: 'Zəif reklamlar dayandırılır, ən yüksək dönüşüm gətirən elanlara büdcə artırılır.' },
      { b: 'Retargeting', t: 'Səhifənizə və ya saytınıza baxıb, amma yazmayan insanlara təkrar göstərmə.' },
      { b: 'Şəffaf hesabat', t: 'Xərclənən məbləğ, baxış, klik, mesaj və bir müraciətin dəqiq qiyməti.' },
    ],
    proses: ['Hədəf və büdcə müəyyənləşir', 'Auditoriya və kreativ', 'Test kampaniyaları', 'Optimallaşdırma', 'Həftəlik hesabat'],
    kimler: ['Yeni açılan bizneslər', 'Kampaniya və endirim elan edənlər', 'Kurs və tədbir qeydiyyatı', 'Klinika və xidmət sahələri', 'Onlayn mağazalar'],
    faq: [
      { s: 'Minimum reklam büdcəsi nə qədər olmalıdır?', c: 'Test üçün kiçik büdcə ilə başlamaq olar; dəqiq məbləğ hədəfə və şəhərə görə dəyişir. Analizdən sonra real rəqəmlə təklif veririk.' },
      { s: 'Boost etməklə target reklamın fərqi nədir?', c: 'Boost postu sadəcə daha çox insana göstərir. Target reklamda auditoriya, məqsəd (mesaj, zəng, satış) və kreativ ayrıca qurulur və hər manatın nəticəsi ölçülür.' },
      { s: 'Reklam hesabı kimin adına olur?', c: 'Hesab və səhifə sizin adınıza qalır; biz idarəçi kimi qoşuluruq.' },
      { s: 'Nəticəni necə izləyirəm?', c: 'Hər həftə qısa hesabat göndəririk: xərc, baxış, mesaj sayı və bir müraciətin qiyməti.' },
    ],
    videolar: ['kolya-zinet', 'vot-kofe-karikatura', 'baloglan-sadliq-sarayi'],
    acarSozler: ['instagram reklam', 'target reklam', 'facebook reklam', 'google reklam', 'reklam xidməti bakı', 'meta reklam'],
  },
  {
    slug: 'seo-xidmeti',
    ad: 'SEO optimizasiya',
    qisaTesvir: 'Google axtarışında ilk səhifəyə çıxın — texniki SEO, açar söz strategiyası və yerli SEO.',
    title: 'SEO xidməti Bakıda — Google-da ön sıralara çıxın | VOT Agency',
    description:
      'Bakıda peşəkar SEO xidməti və axtarış motoru optimizasiyası: açar söz analizi, texniki SEO, Core Web Vitals, Google Business və orqanik müştəri axını.',
    h1: 'SEO optimizasiya',
    vurgu: 'Google-da ön sıralar üçün',
    giris:
      'Müştəriləriniz sizi Google-da axtaranda rəqiblərinizi deyil, sizin saytınızı görsün. Texniki SEO, açar söz arxitekturası, strukturlu məlumatlar (Schema.org), sürət optimizasiyası və yüksək konversiyalı məzmunla daimi orqanik trafik qururuq.',
    gostericiler: [
      { deyer: 'TOP 3', etiket: 'hədəf açar sözlərdə Google mövqeyi' },
      { deyer: '95+', etiket: 'PageSpeed & Core Web Vitals hədəfi' },
      { deyer: '0 ₼', etiket: 'orqanik kliklərə reklam xərci' },
    ],
    daxildir: [
      { b: 'Tam SEO audit və rəqib analizi', t: 'Saytınızın texniki səhvlərini, indekslənmə problemlərini və rəqiblərin hansı açar sözlərdən müştəri aldığını çıxarırıq.' },
      { b: 'Açar söz strategiyası (Azərbaycan bazarı)', t: 'Yüksək alış niyyətli lokal açar sözlər (Bakı, Azərbaycan üzrə) qruplaşdırılır və səhifələrə paylanır.' },
      { b: 'Texniki SEO və Core Web Vitals', t: 'SSR/prerender, sürət optimizasiyası, mobil uyğunluq, canonical, sitemap.xml, robots.txt və təmiz URL strukturu.' },
      { b: 'Strukturlu məlumatlar (JSON-LD)', t: 'Google-da zəngin nəticələr (FAQ, LocalBusiness, Service, Breadcrumb) üçün Schema.org inteqrasiyası.' },
      { b: 'On-Page SEO və məzmun', t: 'Title, meta description, H1–H3 iyerarxiyası, daxili keçid şəbəkəsi və satış gətirən SEO mətnləri.' },
      { b: 'Yerli SEO və Google Maps', t: 'Google Business Profile optimizasiyası — Bakıda "yaxınlıqda" axtarışlarında öndə çıxmaq üçün.' },
    ],
    proses: ['Pulsuz SEO və texniki audit', 'Açar söz və semantik xəritə', 'Texniki və On-Page optimizasiya', 'Məzmun, Schema və yerli SEO', 'Aylıq Search Console hesabatı'],
    kimler: ['Xidmət şirkətləri və klinikalar', 'E-ticarət və onlayn mağazalar', 'Korporativ brendlər və B2B', 'Təhsil mərkəzləri və kurslar', 'Turizm, otel və restoranlar'],
    faq: [
      { s: 'SEO optimizasiya nə qədər müddətə nəticə verir?', c: 'Texniki düzəlişlər və indekslənmə ilk 2–4 həftədə təsirini göstərir. Rəqabətli açar sözlərdə Google-un ilk səhifəsinə çıxmaq adətən 2–4 ay ardıcıl iş tələb edir.' },
      { s: 'SEO ilə Google Ads arasındakı fərq nədir?', c: 'Google Ads ödəniş dayanan kimi yox olur. SEO isə saytınızda qalıcı aktiv yaradır — reklam büdcəsi xərcləmədən hər ay davamlı və etibarlı müştəri axını gətirir.' },
      { s: 'Mövcud saytımı dəyişmədən SEO etmək olar?', c: 'Bəli, saytınızın dizaynını saxlayaraq kod, sürət, meta teqlər, strukturlu məlumatlar və məzmun üzərində optimizasiya aparırıq.' },
      { s: 'Nəticələri necə izləyirəm?', c: 'Google Search Console və GA4 üzərindən açar söz sıralamaları, orqanik kliklər və müraciətlər üzrə aylıq şəffaf hesabat təqdim edirik.' },
    ],
    demo: '/demo/analytics-bi',
    demoBasliq: 'Analitika və performans panelinə baxın',
    demoTesvir: 'SEO və marketinq göstəricilərinizi real vaxt qrafikləri ilə izləyən BI dashboard demosunu sınayın.',
    acarSozler: ['seo xidməti', 'seo optimizasiya', 'seo bakı', 'google-da önə çıxmaq', 'axtarış motoru optimizasiyası', 'veb sayt seo'],
  },
  {
    slug: 'veb-sayt-hazirlanmasi',
    ad: 'Veb-sayt hazırlanması',
    qisaTesvir: 'Ultra-sürətli, mobil uyğun, SEO hazır korporativ veb-saytlar və onlayn mağazalar.',
    title: 'Veb-sayt hazırlanması Bakıda — korporativ və e-ticarət | VOT Agency',
    description:
      'Bakıda peşəkar veb-sayt hazırlanması: müasir UI/UX dizayn, mobil uyğunluq, daxili SEO, sürətli yüklənmə və CRM inteqrasiyası. Canlı demoya baxın.',
    h1: 'Veb-sayt hazırlanması',
    vurgu: 'sürətli, müasir və SEO hazır',
    giris:
      'Şablon və ağır açılan saytlar müştəri itirir. Biz sıfırdan, brendinizə özəl UI/UX dizaynlı, Google-da sürətlə indekslənən, mobil cihazlarda qüsursuz işləyən və birbaşa satışa yönəlmiş korporativ saytlar və onlayn mağazalar qururuq.',
    gostericiler: [
      { deyer: '<1 san', etiket: 'sürətli açılış və SSR performansı' },
      { deyer: '100%', etiket: 'mobil (responsive) və SEO hazır' },
      { deyer: '5–15 gün', etiket: 'layihəyə görə təhvil müddəti' },
    ],
    daxildir: [
      { b: 'Fərdi UI/UX dizayn', t: 'Şablon yoxdur — brend kimliyinizə və konversiya qaydalarına uyğun müasir interfeys.' },
      { b: 'Mobil-first və sürətli kod', t: 'React, TypeScript və müasir veb arxitekturası ilə telefon və kompüterdə ani açılış.' },
      { b: 'Daxili SEO arxitekturası', t: 'Semantik HTML, meta teqlər, sitemap.xml, Open Graph və JSON-LD ilk gündən hazır qurulur.' },
      { b: 'E-ticarət və onlayn ödəniş', t: 'Məhsul kataloqu, səbət, bank kartı ödəniş inteqrasiyası və sifariş paneli.' },
      { b: 'CRM, WhatsApp və Analitika', t: 'Saytdan gələn hər müraciət anında CRM-ə, WhatsApp-a və Google Analytics-ə ötürülür.' },
      { b: 'Domen, SSL və texniki dəstək', t: 'Təhlükəsizlik sertifikatı, server yerləşdirilməsi və təhvildən sonra texniki müşayiət.' },
    ],
    proses: ['Brif və struktur (Wireframe)', 'UI/UX dizayn təsdiqi', 'Proqramlaşdırma və SEO', 'Test və sürət optimizasiyası', 'Yayımlama və təlim'],
    kimler: ['Korporativ şirkətlər', 'Onlayn mağaza və butiklər', 'Klinikalar və tədris mərkəzləri', 'Tikinti, əmlak və otel sektoru', 'Startaplar və şəxsi brendlər'],
    faq: [
      { s: 'Veb-sayt hazırlanması neçəyə başa gəlir?', c: 'Qiymət saytın tipindən (landing, korporativ, onlayn mağaza), səhifə sayından və inteqrasiyalardan asılıdır. Qısa brifdən sonra sabit qiymət və müddət təqdim edirik.' },
      { s: 'Sayt Google-da görünəcək?', c: 'Bəli. Hər saytı SEO tələblərinə tam uyğun (sürət, mobil uyğunluq, strukturlu məlumatlar, sitemap, Google Search Console bağlantısı) şəkildə təhvil veririk.' },
      { s: 'Sonradan mətn və şəkilləri özüm dəyişə bilərəm?', c: 'İstəyinizə uyğun rahat idarəetmə paneli (CMS) əlavə edirik ki, məhsul, xəbər və şəkilləri rahatlıqla yeniləyə biləsiniz.' },
      { s: 'Hazır işlərinizə necə baxa bilərəm?', c: 'Saytımızdakı interaktiv veb-sayt və e-ticarət demolarına dərhal baxa, həmçinin WhatsApp-dan sektorunuza uyğun nümunələr istəyə bilərsiniz.' },
    ],
    demo: '/demo/website-builder',
    demoBasliq: 'Veb-sayt qurucusu demosunu sınayın',
    demoTesvir: 'Korporativ sayt və onlayn mağaza bloklarının real interfeysini canlı olaraq yoxlayın.',
    acarSozler: ['veb sayt hazırlanması', 'sayt hazırlanması bakı', 'korporativ sayt', 'onlayn mağaza hazırlanması', 'sayt yaratmaq', 'e-ticarət saytı'],
  },
  {
    slug: 'tanitim-videosu',
    ad: 'Tanıtım videosu',
    qisaTesvir: 'Şirkət, məkan və məhsul üçün kinematik tanıtım çarxları, 2D animasiya və diktor səsi.',
    title: 'Tanıtım videosu və reklam çarxı hazırlanması | VOT Agency',
    description:
      'Şirkət, məkan və məhsul üçün tanıtım videosu: ssenari, çəkiliş, montaj, animasiya və diktor səsi. Sayt, sosial media və təqdimatlar üçün hazır video.',
    h1: 'Tanıtım videosu',
    vurgu: 'biznesinizi bir videoda',
    giris:
      'Tanıtım videosu müştəriyə 30–90 saniyədə kim olduğunuzu, nə etdiyinizi və niyə sizi seçməli olduğunu göstərir. Məkan turu, komanda, məhsul və ya animasiya — formatı biznesinizə görə seçirik.',
    gostericiler: [
      { deyer: '30–90 s', etiket: 'yüksək dönüşümlü ideal format' },
      { deyer: '5–10 gün', etiket: 'ssenaridən hazır təhvilə' },
      { deyer: '3 format', etiket: 'sayt, Reels və reklam versiyaları' },
    ],
    daxildir: [
      { b: 'Konsepsiya və ssenari', t: 'Əsas mesaj, səhnə planı və diktor mətni.' },
      { b: 'Peşəkar çəkiliş', t: 'Məkan, komanda və prosesin kinematik çəkilişi.' },
      { b: 'Animasiya və karikatura', t: 'Çəkiliş mümkün olmayanda — 2D animasiya və karikatura üslubunda izah videosu.' },
      { b: 'Diktor səsi və musiqi', t: 'Azərbaycanca diktor, səs dizaynı və lisenziyalı musiqi.' },
      { b: 'Bir neçə format', t: 'Sayt üçün üfüqi, sosial media üçün şaquli, reklam üçün qısa versiya.' },
    ],
    proses: ['Brif və konsepsiya', 'Ssenari təsdiqi', 'Çəkiliş və ya animasiya', 'Montaj, səs, rəng', 'Təhvil və formatlar'],
    kimler: ['Şirkət və korporativ tanıtım', 'Şadlıq sarayı, otel, restoran', 'Tədris mərkəzi və klinika', 'Yeni məhsul təqdimatı', 'Sərgi və təqdimatlar'],
    faq: [
      { s: 'Tanıtım videosu nə qədər uzun olmalıdır?', c: 'Sosial media üçün 30–60 saniyə, sayt və təqdimat üçün 1–2 dəqiqə ən yaxşı işləyir.' },
      { s: 'Çəkiliş olmadan video hazırlamaq olar?', c: 'Bəli — animasiya, karikatura və ya mövcud şəkillərdən motion video hazırlayırıq.' },
      { s: 'Video neçə günə hazır olur?', c: 'Adətən 5–10 iş günü: ssenari, çəkiliş və montaj mərhələləri daxil.' },
      { s: 'Diktor səsi Azərbaycancadır?', c: 'Bəli, Azərbaycan dilində diktor səsi; lazım olsa rus və ingilis dilində versiya da hazırlanır.' },
    ],
    videolar: ['talant-reqemsal-bacariq', 'vot-kofe-karikatura', 'baloglan-sadliq-sarayi'],
    acarSozler: ['tanıtım videosu', 'reklam çarxı', 'korporativ video', 'tanıtım videosu hazırlanması', 'animasiya video'],
  },
  {
    slug: 'crm-sistemi',
    ad: 'CRM sistemi',
    qisaTesvir: 'Müştəri bazası, satış hunisi, Instagram/WhatsApp inteqrasiyası və analitika bir paneldə.',
    title: 'CRM sistemi nədir? Biznes üçün CRM qurulması — Bakı | VOT Agency',
    description:
      'Biznesiniz üçün CRM sistemi: müştəri bazası, satış hunisi, Instagram və WhatsApp müraciətləri bir paneldə, AI ilə avtomatik cavab. Canlı demoya baxın.',
    h1: 'CRM sistemi',
    vurgu: 'satış bir paneldə',
    giris:
      'Instagram-dan, WhatsApp-dan və saytdan gələn müraciətlər itməsin. Qurduğumuz CRM sistemi hər müştərini bir kartda saxlayır, satış mərhələsini göstərir, menecerə tapşırıq verir və təkrarlanan işləri avtomatlaşdırır.',
    gostericiler: [
      { deyer: '0 itki', etiket: 'bütün müraciətlər bir bazada' },
      { deyer: 'Canlı demo', etiket: 'qurmadan əvvəl özünüz sınayın' },
      { deyer: '1–4 həftə', etiket: 'qurulum və komanda təlimi' },
    ],
    daxildir: [
      { b: 'Müştəri bazası', t: 'Hər müştərinin əlaqə məlumatı, tarixçəsi və qeydləri bir yerdə.' },
      { b: 'Satış hunisi', t: 'Müraciət → danışıq → təklif → satış mərhələləri vizual lövhədə.' },
      { b: 'Kanalların birləşdirilməsi', t: 'Instagram DM, WhatsApp, sayt formu və zənglər bir paneldə.' },
      { b: 'AI avtomatlaşdırma', t: 'Tez-tez verilən suallara avtomatik cavab, müraciətin avtomatik bölüşdürülməsi.' },
      { b: 'Hesabat və analitika', t: 'Satış, menecer performansı və kanal effektivliyi qrafiklərlə.' },
      { b: 'Təlim və dəstək', t: 'Komandanıza istifadə təlimi və qurulumdan sonra texniki dəstək.' },
    ],
    proses: ['Biznes proseslərinin analizi', 'Sistem dizaynı', 'Qurulum və inteqrasiya', 'Komandaya təlim', 'Dəstək və inkişaf'],
    kimler: ['Satış komandası olan şirkətlər', 'Klinika və xidmət mərkəzləri', 'Tədris mərkəzləri', 'Onlayn mağazalar', 'Agentlik və konsaltinq'],
    faq: [
      { s: 'CRM sistemi nədir və mənə niyə lazımdır?', c: 'CRM müştəri və satış məlumatlarını bir yerdə saxlayan sistemdir. Müraciətlər itmir, menecerlər nə edəcəyini bilir, rəhbər isə satışı rəqəmlərlə görür.' },
      { s: 'Instagram və WhatsApp ilə inteqrasiya olur?', c: 'Bəli. Instagram DM, WhatsApp, sayt formu və digər kanallardan gələn müraciətlər avtomatik CRM-ə düşür.' },
      { s: 'Sistemi əvvəlcə görmək olar?', c: 'Bəli, saytımızda canlı CRM demosu var — real interfeysə baxıb sınaya bilərsiniz.' },
      { s: 'Qurulum nə qədər çəkir?', c: 'Sadə qurulum 1–2 həftə, inteqrasiya və avtomatlaşdırmalarla 3–6 həftə çəkir.' },
    ],
    demo: '/demo/crm',
    demoBasliq: 'Canlı CRM demosuna baxın',
    demoTesvir: 'Qurduğumuz CRM sisteminin real interfeysini sınayın — müştəri kartları, satış hunisi və hesabatlar.',
    acarSozler: ['crm sistemi', 'crm proqramı', 'satış idarəetmə sistemi', 'müştəri idarəetmə proqramı', 'crm azərbaycan'],
  },
  {
    slug: 'ai-avtomatlasdirma',
    ad: 'AI avtomatlaşdırma',
    qisaTesvir: '24/7 WhatsApp və Instagram AI çatbotları, ağıllı satış agentləri və iş axını avtomatlaşdırması.',
    title: 'AI çatbot və WhatsApp bot — biznes avtomatlaşdırma, Bakı | VOT Agency',
    description:
      'Biznesiniz üçün süni intellekt (AI) avtomatlaşdırması: 24/7 WhatsApp və Instagram AI agentləri, n8n/Make axınları və CRM inteqrasiyası. Canlı demoya baxın.',
    h1: 'AI avtomatlaşdırma',
    vurgu: '24/7 işləyən rəqəmsal komanda',
    giris:
      'Gecə saat 02:00-da yazan müştəri səhəri gözləmir. Süni intellekt əsaslı WhatsApp, Instagram və veb-sayt agentlərimiz müştərilərlə Azərbaycan dilində təbii ünsiyyət qurur, qiymət verir, rezervasiya edir və məlumatı birbaşa CRM-ə ötürür.',
    gostericiler: [
      { deyer: '24/7', etiket: 'fasiləsiz ani cavablama' },
      { deyer: '<5 san', etiket: 'ortalama cavab müddəti' },
      { deyer: 'Azərbaycanca', etiket: 'müştəri ilə təbii yazışma' },
    ],
    daxildir: [
      { b: 'WhatsApp & Instagram AI agentləri', t: 'Məhsul kataloqunuzu bilən, sualları Azərbaycanca cavablandıran və sifariş toplayan AI köməkçilər.' },
      { b: 'Avtomatik görüş və rezervasiya', t: 'Klinika, salon və restoranlar üçün boş saatları yoxlayıb avtomatik qeydiyyat edən sistem.' },
      { b: 'n8n & Make iş axınları', t: 'CRM, Google Sheets, Telegram, e-poçt və mühasibatlıq arasında sıfır əl işi ilə məlumat axını.' },
      { b: 'Lead kvalifikasiyası', t: 'AI isti müştərini seçir, ehtiyacını qeyd edir və satış menecerinə hazır xülasə göndərir.' },
      { b: 'Avtomatik hesabat və bildirişlər', t: 'Gündəlik satış, reklam və müraciət xülasələri avtomatik Telegram/WhatsApp-a gəlir.' },
      { b: 'Təhlükəsizlik və nəzarət', t: 'İstənilən an canlı operator söhbətə qoşula bilir; bütün yazışmalar bazada saxlanır.' },
    ],
    proses: ['Proseslərin auditi', 'AI ssenari və bilik bazası', 'Bot və API inteqrasiyası', 'Real suallarla test', 'Canlı işə salma və təkmilləşdirmə'],
    kimler: ['Çox mesaj alan onlayn mağazalar', 'Klinikalar və gözəllik mərkəzləri', 'Tədris mərkəzləri və kurslar', 'Turizm və əmlak agentlikləri', 'B2B satış və xidmət şirkətləri'],
    faq: [
      { s: 'AI çatbot Azərbaycan dilində səhvsiz yazır?', c: 'Bəli. Müasir dil modellərini biznesinizin tonuna, qiymət siyahısına və tez-tez verilən suallarına uyğunlaşdırırıq — robot kimi deyil, peşəkar satış meneceri kimi danışır.' },
      { s: 'Mövcud WhatsApp nömrəmizə qoşulur?', c: 'Bəli, rəsmi WhatsApp Business API və Instagram Messaging inteqrasiyası ilə təhlükəsiz şəkildə qoşulur.' },
      { s: 'AI səhv cavab versə necə qarşısı alınır?', c: 'AI yalnız təsdiqlənmiş bilik bazanız əsasında cavab verir; qeyri-standart vəziyyətlərdə isə dərhal canlı meneceri xəbərdar edib söhbəti ötürür.' },
      { s: 'Canlı nümunəni görmək mümkündür?', c: 'Bəli, saytımızda interaktiv AI avtomatlaşdırma demosu var — elə indi sınaya bilərsiniz.' },
    ],
    demo: '/demo/ai-automation',
    demoBasliq: 'AI avtomatlaşdırma demosunu sınayın',
    demoTesvir: 'Ağıllı AI agentlərinin və avtomatik iş axınlarının real işləmə prinsipini canlı yoxlayın.',
    acarSozler: ['ai avtomatlaşdırma', 'süni intellekt avtomatlaşdırması', 'whatsapp bot', 'instagram avtocavab', 'ai çatbot bakı', 'biznes avtomatlaşdırılması'],
  },
]

// Sahə və əlavə xidmət səhifələri (açar söz analizi, 2026-12-13)
import { seoSaheler } from './seoSaheler'
seoXidmetler.push(...seoSaheler)
