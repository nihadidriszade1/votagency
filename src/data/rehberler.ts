// Müştərinin AI-yə və Google-a yazdığı real suallara cavab verən səhifələr (2026-12-23).
// Qayda: qiymət yoxdur, uydurma rəqəm və rəy yoxdur.

export interface Rehber {
  slug: string
  ad: string // menyu və breadcrumb adı
  h1: string
  title: string
  description: string
  cavab: string // sualın qısa, müstəqil cavabı
  derc?: string // ilk dərc tarixi (yoxdursa 2026-12-23)
  menbeler?: { ad: string; url: string }[] // rəsmi mənbələr
  tarix: string // YYYY-MM-DD, məzmun dəyişəndə yenilənir
  bolmeler: {
    h: string
    p?: string[]
    siyahi?: { b: string; t: string }[]
    cedvel?: { bas: string[]; setir: string[][] }
  }[]
  faq: { s: string; c: string }[]
  duyme?: { ad: string; link: string }
  bagli: { ad: string; link: string }[]
  acarSozler: string[]
}

export const rehberler: Rehber[] = [
  {
    slug: 'biznesi-reqemsallasdirmaq',
    ad: 'Biznesi rəqəmsallaşdırmaq',
    h1: 'Biznesi rəqəmsallaşdırmağa nədən başlamalı?',
    title: 'Biznesi rəqəmsallaşdırmağa nədən başlamalı? | VOT Agency',
    description:
      'Biznesi rəqəmsallaşdırmaq üçün addımlar: hansı problemə hansı sistem uyğundur, CRM, ERP, anbar, AI çatbot, QR menyu və saytı hansı ardıcıllıqla qurmalı.',
    cavab:
      'Ən çox pul və ya vaxt itirdiyiniz bir yerdən başlayın, hər şeyi birdən qurmayın. Müraciət itirsə, CRM və AI çatbot, qalıq səhv çıxırsa, anbar proqramı, şöbələr eyni məlumatı təkrar yazırsa, ERP lazımdır. İlk sistem işlək olandan sonra növbətini ona qoşun.',
    tarix: '2026-12-23',
    bolmeler: [
      {
        h: 'Hansı problemə hansı sistem uyğundur?',
        cedvel: {
          bas: ['Problem', 'Sistem', 'Nə dəyişir'],
          setir: [
            ['Mesaj və zənglər itir', 'CRM və AI çatbot', 'Hər müraciət qeyd olunur, təkrar suallara dərhal cavab gedir'],
            ['Mal var, ya yox, bilinmir', 'Anbar proqramı', 'Giriş, çıxış və qalıq bir yerdə görünür'],
            ['Şöbələr eyni məlumatı təkrar yazır', 'ERP', 'Satış, anbar, maliyyə və işçilər eyni bazada işləyir'],
            ['Növbə və masa dəftərdə yazılır', 'Onlayn rezervasiya', 'Müştəri boş vaxtı özü seçir'],
            ['Menyu və qiymət tez-tez dəyişir', 'QR menyu', 'Dəyişiklik dərhal görünür, yenidən çap lazım olmur'],
            ['Rəhbər rəqəmi ay sonunda görür', 'Analitika paneli', 'Satış və xərc hər gün bir ekranda olur'],
            ['Müştəri sizi internetdə tapmır', 'Sayt, SEO və reklam', 'Xidmətiniz axtarışda görünür, müraciət forması işləyir'],
          ],
        },
      },
      {
        h: 'Düzgün ardıcıllıq',
        siyahi: [
          { b: '1. İşi yazın', t: 'Sifariş gələndən pul kassaya düşənə qədər kim nə edir? Bir vərəqdə göstərin.' },
          { b: '2. Bir itki seçin', t: 'Ən bahalı problemi seçin və onu bir rəqəmlə ölçün, məsələn cavabsız qalan mesajların sayı.' },
          { b: '3. Kiçik başlayın', t: 'Bir şöbədə bir sistemlə. İşçilər alışandan sonra genişləndirin.' },
          { b: '4. Məlumatı təmizləyin', t: 'Təkrarlanan müştəriləri və köhnə məhsulları köçürməzdən əvvəl silin.' },
          { b: '5. Birləşdirin', t: 'Növbəti sistem əvvəlki ilə məlumat paylaşmalıdır, yoxsa yenə iki yerə yazacaqsınız.' },
        ],
      },
      {
        h: 'Ən çox edilən üç səhv',
        siyahi: [
          { b: 'Hər şeyi birdən almaq', t: 'İşçilər beş yeni proqramı eyni vaxtda öyrənə bilmir və köhnə dəftərə qayıdır.' },
          { b: 'Məsul adam qoymamaq', t: 'Sistemin içindəki məlumatın düzgünlüyünə bir nəfər cavabdeh olmalıdır.' },
          { b: 'Dəstəyi soruşmamaq', t: 'Problem çıxanda kimin, nə qədər vaxta cavab verəcəyi əvvəldən yazılmalıdır.' },
        ],
      },
    ],
    faq: [
      { s: 'Rəqəmsallaşma kiçik biznesə lazımdır?', c: 'Bəli, amma kiçik ölçüdə. Çox vaxt bir sistem bəs edir: müraciət çoxdursa CRM, mal çoxdursa anbar proqramı.' },
      { s: 'Bütün sistemləri bir şirkətdən almaq lazımdır?', c: 'Şərt deyil, amma sistemlər bir-biri ilə məlumat paylaşmalıdır. Bir komanda qurduqda bağlantıya cavabdeh də bir tərəf olur.' },
      { s: 'Mövcud proqramımızı atmalıyıq?', c: 'Mütləq deyil. Əvvəlcə onun məlumatı ixrac edib-etmədiyi və başqa sistemə qoşula bildiyi yoxlanılır.' },
    ],
    duyme: { ad: 'Qurduğumuz sistemlərə baxın', link: '/reqemsal-agentlik' },
    bagli: [
      { ad: 'Bütün xidmətlər və sistemlər', link: '/reqemsal-agentlik' },
      { ad: 'CRM, ERP və anbar fərqi', link: '/crm-erp-anbar-ferqi' },
      { ad: 'AI avtomatlaşdırma', link: '/ai-avtomatlasdirma' },
    ],
    acarSozler: ['biznesin rəqəmsallaşdırılması', 'rəqəmsal transformasiya', 'biznes avtomatlaşdırılması', 'biznes üçün proqram', 'rəqəmsal həllər'],
  },
  {
    slug: 'crm-erp-anbar-ferqi',
    ad: 'CRM, ERP və anbar fərqi',
    h1: 'CRM, ERP və anbar proqramının fərqi nədir?',
    title: 'CRM, ERP və anbar proqramının fərqi nədir? | VOT Agency',
    description:
      'CRM müştərini, anbar proqramı malı, ERP bütün şirkəti idarə edir. Müqayisə cədvəli, hansının nə vaxt lazım olduğu və birlikdə necə işlədikləri.',
    cavab:
      'CRM müştərini və satışı, anbar proqramı malın girişini, çıxışını və qalığını, ERP isə satış, anbar, maliyyə, işçi və istehsalı birlikdə idarə edir. Problem müştəridədirsə CRM, maldadırsa anbar proqramı, şöbələr arasındadırsa ERP seçin.',
    tarix: '2026-12-23',
    bolmeler: [
      {
        h: 'Üç sistemin müqayisəsi',
        cedvel: {
          bas: ['', 'CRM', 'Anbar proqramı', 'ERP'],
          setir: [
            ['Nəyi idarə edir', 'Müştəri, müraciət, satış mərhələsi', 'Mal, qalıq, təchizat', 'Bütün şöbələr'],
            ['Kim istifadə edir', 'Satış və dəstək', 'Anbardar, mağaza', 'Hər şöbə və rəhbər'],
            ['Cavab verdiyi sual', 'Kimə zəng etməliyəm?', 'Hansı mal bitir?', 'Şirkət bu gün nə vəziyyətdədir?'],
            ['Qurulması', 'Nisbətən tez', 'Mal siyahısı hazırdırsa, nisbətən tez', 'Mərhələlərlə, daha uzun'],
          ],
        },
      },
      {
        h: 'Sizə hansı lazımdır?',
        siyahi: [
          { b: 'Xidmət şirkəti', t: 'Malınız yoxdursa, CRM ilə başlayın.' },
          { b: 'Mağaza', t: 'Əvvəl anbar proqramı, sonra təkrar alıcılar üçün CRM.' },
          { b: 'İstehsalat', t: 'Xammal, istehsal və satış bir-birindən asılıdır, ona görə ERP daha uyğundur.' },
          { b: 'Restoran', t: 'Sifariş və anbar əsasdır, üstünə rezervasiya və QR menyu əlavə olunur.' },
        ],
      },
      {
        h: 'Sonradan birləşdirmək olur?',
        p: [
          'Olur, əgər əvvəldən düşünülübsə. Müştəri və məhsul siyahısı hər iki sistemdə eyni kodla saxlanmalıdır. Kiçik CRM-dən başlayıb, sonra anbarı və maliyyəni qoşmaqla mərhələli şəkildə ERP-yə çatmaq mümkündür.',
        ],
      },
    ],
    faq: [
      { s: 'ERP-nin içində CRM olur?', c: 'Çox vaxt bəli, satış modulu kimi. Amma yalnız müştəri ilə iş problemidirsə, bütöv ERP qurmağa ehtiyac yoxdur.' },
      { s: 'Kiçik şirkətə ERP lazımdır?', c: 'Adətən yox. Bir-iki şöbə varsa, CRM və ya anbar proqramı daha sadədir.' },
      { s: '1C varsa, CRM lazımdır?', c: '1C əsasən uçot üçündür. Müraciətlərin və danışıqların izlənməsi üçün ayrıca CRM faydalı ola bilər.' },
    ],
    duyme: { ad: 'ERP demosunu açın', link: '/demo/erp' },
    bagli: [
      { ad: 'CRM sistemi', link: '/crm-sistemi' },
      { ad: 'ERP sistemi', link: '/erp-sistemi' },
      { ad: 'Anbar proqramı', link: '/anbar-proqrami' },
    ],
    acarSozler: ['crm və erp fərqi', 'erp nədir', 'crm nədir', 'anbar proqramı', 'erp yoxsa crm'],
  },
  {
    slug: 'bakida-smm-agentliyi-nece-secilir',
    ad: 'SMM agentliyi seçmək',
    h1: 'Bakıda SMM agentliyi necə seçilir?',
    title: 'Bakıda SMM agentliyi necə seçilir? 7 sual | VOT Agency',
    description:
      'Bakıda SMM agentliyi seçəndə nəyə baxmalı: 7 sual, təhlükə işarələri, agentlik, frilanser və şirkətdaxili SMM mütəxəssisinin müqayisəsi.',
    cavab:
      'SMM agentliyini izləyici vədinə görə yox, göstərdiyi real işlərə, çəkilişi kimin etdiyinə və hesabatda nəyi ölçdüyünə görə seçin. Yaxşı agentlik ilk görüşdə biznesinizi soruşur, hesabların sizin adınızda qalmasını təmin edir və ayın sonunda zəng, mesaj və müraciət sayını göstərir.',
    tarix: '2026-12-23',
    bolmeler: [
      {
        h: 'Müqavilədən əvvəl 7 sual',
        siyahi: [
          { b: 'Son işlərinizi göstərin', t: 'Şəkil yox, işlək hesab və video istəyin.' },
          { b: 'Çəkilişi kim edir?', t: 'Öz komandasıdırsa, vaxt və üslub sabit qalır.' },
          { b: 'Ayda konkret nə alıram?', t: 'Neçə Reels, neçə post, neçə çəkiliş günü: rəqəmlə yazılsın.' },
          { b: 'Reklam büdcəsi xidmət haqqına daxildir?', t: 'Bu iki məbləğ təklifdə ayrı göstərilməlidir.' },
          { b: 'Hesablar kimin adınadır?', t: 'Instagram və reklam kabineti həmişə sizin olmalıdır.' },
          { b: 'Hesabatda nə olacaq?', t: 'Baxışla yanaşı mesaj, zəng və müraciət sayı.' },
          { b: 'Necə dayandırırıq?', t: 'Ayrılma şərti və faylların təhvili əvvəldən yazılsın.' },
        ],
      },
      {
        h: 'Agentlik, frilanser, yoxsa öz işçiniz?',
        cedvel: {
          bas: ['', 'Uyğundur', 'Nəyə diqqət etməli'],
          setir: [
            ['Agentlik', 'Çəkiliş, dizayn və reklam birlikdə lazımdırsa', 'Hesabınızla konkret kimin işlədiyini soruşun'],
            ['Frilanser', 'Az həcmli və ya tək növ iş varsa', 'Məzuniyyət və xəstəlik vaxtı əvəzi olmur'],
            ['Öz işçiniz', 'Hər gün məkanda kontent çıxırsa', 'Bir nəfərdən həm çəkiliş, həm dizayn, həm reklam gözləməyin'],
          ],
        },
      },
      {
        h: 'Bu vədləri eşidəndə ehtiyatlı olun',
        siyahi: [
          { b: '"Bir ayda 10 min izləyici"', t: 'Satın alınan izləyici müştəri olmur və səhifənin statistikasını korlayır.' },
          { b: '"Satış zəmanəti"', t: 'Satış qiymətdən, məhsuldan və cavab sürətindən də asılıdır. Agentlik yalnız öz işinə söz verə bilər.' },
          { b: '"Şifrəni verin, qalanı bizdə"', t: 'Şifrə əvəzinə Meta Business üzərindən icazə verin.' },
        ],
      },
      {
        h: 'VOT Agency necə işləyir?',
        p: [
          'Bakıda işləyirik, Şəki, Gəncə və Sumqayıtda da çəkiliş edirik. Ssenari, çəkiliş və montaj öz komandamızdadır. İşə pulsuz SWOT analizi ilə başlayırıq: səhifənizə və rəqiblərinizə baxıb nəyi dəyişəcəyimizi deyirik. Çəkdiyimiz videolar saytda açıqdır, qərardan əvvəl baxın.',
        ],
      },
    ],
    faq: [
      { s: 'SMM-in nəticəsi nə vaxt görünür?', c: 'Səhifənin görünüşü ilk ayda dəyişir. Davamlı müraciət artımı adətən 2–3 ay ardıcıl iş tələb edir, reklam bu müddəti qısalda bilər.' },
      { s: 'SMM qiyməti nədən asılıdır?', c: 'Ayda neçə video və post çıxdığından, çəkiliş günlərinin sayından və reklam büdcəsindən. İki təklifi müqayisə edəndə eyni həcmi müqayisə edin.' },
      { s: 'Bakıda ən yaxşı SMM agentliyi hansıdır?', c: 'Hamı üçün bir cavab yoxdur. Üç agentliyə eyni 7 sualı verin və sizin sahənizə yaxın real iş göstərəni seçin.' },
    ],
    duyme: { ad: 'Çəkdiyimiz işlərə baxın', link: '/gorduyumuz-isler' },
    bagli: [
      { ad: 'SMM xidməti', link: '/smm-xidmeti' },
      { ad: 'Video və Reels çəkilişi', link: '/video-cekilis' },
      { ad: 'Target reklam', link: '/reklam-xidmeti' },
    ],
    acarSozler: ['smm agentliyi bakı', 'ən yaxşı smm agentliyi', 'smm agentliyi necə seçilir', 'smm bakı', 'marketinq agentliyi bakı'],
  },
  {
    slug: 'biznese-crm-lazimdirmi',
    ad: 'Biznesə CRM lazımdırmı?',
    h1: 'Kiçik biznesə CRM lazımdırmı?',
    title: 'Kiçik biznesə CRM lazımdırmı və necə seçilir? | VOT Agency',
    description:
      'CRM nə vaxt lazımdır, nə vaxt lazım deyil: 5 əlamət, Excel, hazır CRM və fərdi CRM müqayisəsi, komandanın sistemdən istifadə etməsi üçün addımlar.',
    cavab:
      'Müştəri ilə bir nəfər danışırsa və müraciət azdırsa, CRM lazım deyil, Excel bəs edər. İki və daha çox satıcı varsa, müraciət həm Instagram, həm WhatsApp, həm zənglə gəlirsə və kimə cavab verilmədiyi bilinmirsə, CRM lazımdır. Standart satış üçün hazır CRM, özəl iş qaydası üçün fərdi CRM seçilir.',
    tarix: '2026-12-23',
    bolmeler: [
      {
        h: 'CRM vaxtının çatdığını göstərən 5 əlamət',
        siyahi: [
          { b: 'Cavabsız mesaj qalır', t: 'Müştəri ikinci dəfə yazanda birinci mesajı kimsə tapmır.' },
          { b: 'İki satıcı eyni adama zəng edir', t: 'Müştərinin kimdə olduğu heç yerdə yazılmayıb.' },
          { b: 'Satıcı gedəndə müştəri də gedir', t: 'Nömrələr şirkətin bazasında yox, şəxsi telefondadır.' },
          { b: '"Fikirləşim" deyən unudulur', t: 'Yenidən zəng tarixi qoyulmur.' },
          { b: 'Səbəb bilinmir', t: 'Neçə müraciətin niyə alınmadığını heç kim deyə bilmir.' },
        ],
      },
      {
        h: 'Excel, hazır CRM, yoxsa fərdi CRM?',
        cedvel: {
          bas: ['', 'Uyğundur', 'Zəif tərəfi'],
          setir: [
            ['Excel', 'Bir satıcı, az müraciət', 'Xatırlatma yoxdur, dəyişikliyin izi itir'],
            ['Hazır CRM', 'Standart satış: müraciət, təklif, ödəniş', 'Artıq funksiyalar çaşdırır, aylıq haqq işçi sayı ilə arta bilər'],
            ['Fərdi CRM', 'Özəl iş qaydası, başqa sistemlə bağlantı', 'Hazırlıq vaxtı tələb edir, dəstəyi əvvəldən razılaşdırılmalıdır'],
          ],
        },
      },
      {
        h: 'Komanda CRM-dən istifadə etsin deyə',
        siyahi: [
          { b: 'Az sahə ilə başlayın', t: 'Ad, nömrə, mərhələ və növbəti zəng tarixi bəs edir.' },
          { b: 'Bir qayda qoyun', t: 'Sistemdə olmayan müştəri yoxdur.' },
          { b: 'Hesabatı oradan istəyin', t: 'Rəhbər WhatsApp-da hesabat istəyirsə, heç kim CRM-i doldurmayacaq.' },
          { b: 'İki həftədən sonra düzəldin', t: 'Doldurulmayan sahələri silin, çatışmayanı əlavə edin.' },
        ],
      },
      {
        h: 'Biz nə təklif edirik?',
        p: [
          'VOT Agency hər biznesə öz iş qaydasına görə CRM qurur. Əvvəlcə satışın necə getdiyini öyrənirik. Hazır proqram və ya Excel sizə bəs edirsə, bunu da deyirik. Saytdakı demo nümunədir: interfeysi görmək üçün sınaya bilərsiniz.',
        ],
      },
    ],
    faq: [
      { s: 'CRM nədir?', c: 'CRM müştərilərin əlaqə məlumatını, danışıq tarixçəsini və satış mərhələsini bir yerdə saxlayan sistemdir. Kimin nə vaxt zəng etməli olduğunu göstərir.' },
      { s: 'Excel-dəki müştəri bazasını CRM-ə köçürmək olur?', c: 'Bəli. Köçürməzdən əvvəl təkrarlanan nömrələri silmək və sütunları eyni formaya salmaq lazımdır.' },
      { s: 'CRM satışı artırır?', c: 'Öz-özünə yox. Unudulan müraciəti və gecikən zəngi görünən edir, satışı isə komanda edir.' },
    ],
    duyme: { ad: 'CRM demosunu açın', link: '/demo/crm' },
    bagli: [
      { ad: 'CRM sistemi', link: '/crm-sistemi' },
      { ad: 'AI avtomatlaşdırma', link: '/ai-avtomatlasdirma' },
      { ad: 'ERP sistemi', link: '/erp-sistemi' },
    ],
    acarSozler: ['kiçik biznes üçün crm', 'crm nədir', 'crm necə seçilir', 'crm azərbaycan', 'müştəri bazası proqramı'],
  },
  {
    slug: 'whatsapp-instagram-catbot-nece-qurulur',
    ad: 'WhatsApp və Instagram çatbotu',
    h1: 'WhatsApp və Instagram üçün AI çatbot necə qurulur?',
    title: 'WhatsApp və Instagram AI çatbot necə qurulur? | VOT Agency',
    description:
      'Biznes üçün AI çatbotun qurulması: hansı suallara cavab verməli, nəyi insana ötürməli, nə hazırlamaq lazımdır və ilk ay nəyi yoxlamalı.',
    cavab:
      'AI çatbot qurmaq üçün ən çox verilən sualları və dəqiq cavabları yığmaq, botun nəyə cavab verməyəcəyini müəyyən etmək, sonra onu WhatsApp Business və ya Instagram-ın rəsmi API-si ilə qoşmaq lazımdır. Bot təkrar sualları götürür, şikayəti, razılaşmanı və qeyri-adi sualı işçiyə ötürür.',
    tarix: '2026-12-23',
    bolmeler: [
      {
        h: 'Bot nəyi etməli, nəyi etməməlidir?',
        cedvel: {
          bas: ['Bota verin', 'İnsanda saxlayın'],
          setir: [
            ['İş saatı, ünvan, çatdırılma şərti', 'Şikayət və narazılıq'],
            ['Məhsul və xidmət haqqında təkrar suallar', 'Fərdi endirim və danışıqlar'],
            ['Ad, nömrə və istəyin qeyd edilməsi', 'Tibbi və hüquqi məsləhət'],
            ['İş saatından sonra ilk cavab', 'Botun əmin olmadığı hər sual'],
          ],
        },
      },
      {
        h: 'Qurmaq üçün sizdən nə lazımdır?',
        siyahi: [
          { b: 'Real yazışmalar', t: 'Son ayın mesajlarından ən çox təkrarlanan 20–30 sual.' },
          { b: 'Təsdiqlənmiş cavablar', t: 'Qiymət və şərtlər yazılı olsun ki, bot öz-özündən uydurmasın.' },
          { b: 'Məsul işçi', t: 'Botun ötürdüyü yazışmaya kimin baxacağı bəlli olmalıdır.' },
          { b: 'Biznes hesabı', t: 'WhatsApp Business və Instagram biznes hesabı şirkətin adında olmalıdır.' },
        ],
      },
      {
        h: 'İlk ay nəyi yoxlamalı?',
        siyahi: [
          { b: 'Səhv cavablar', t: 'Hər həftə yazışmalardan bir hissəni oxuyub cavabları düzəldin.' },
          { b: 'Ötürülən yazışmalar', t: 'İşçi onlara nə qədər vaxta cavab verir?' },
          { b: 'İtən müştəri', t: 'Botla danışıb dayanan adamlar hansı sualda dayanır?' },
        ],
      },
      {
        h: 'Rəsmi API niyə vacibdir?',
        p: [
          'Telefondakı WhatsApp-ı qeyri-rəsmi proqramla idarə edən botlar nömrənin bloklanmasına səbəb ola bilər. Rəsmi API-də isə qaydalar aydındır: şirkətin müştəriyə özü yazdığı mesajlar üçün təsdiqlənmiş şablon tələb olunur və WhatsApp ayrıca haqq tuta bilər. Bu xərci təklifdə ayrıca soruşun.',
        ],
      },
    ],
    faq: [
      { s: 'Çatbot Azərbaycan dilində danışa bilir?', c: 'Bəli, müasir AI modelləri Azərbaycan dilini başa düşür və cavab verir. Yenə də cavabları öz yazışmalarınızla yoxlamaq lazımdır.' },
      { s: 'Çatbot işçini əvəz edir?', c: 'Xeyr. Təkrar sualları götürür, danışıqları və şikayətləri işçiyə ötürür.' },
      { s: 'Botu əvvəlcədən sınamaq olar?', c: 'Saytımızdakı AI demosu yazışmanın necə getdiyini göstərən nümunədir. Real bot isə sizin suallarınız və cavablarınızla qurulur.' },
    ],
    duyme: { ad: 'AI demosunu açın', link: '/demo/ai-automation' },
    bagli: [
      { ad: 'AI avtomatlaşdırma', link: '/ai-avtomatlasdirma' },
      { ad: 'CRM sistemi', link: '/crm-sistemi' },
      { ad: 'Klinika üçün CRM', link: '/klinika-ucun-crm' },
    ],
    acarSozler: ['ai çatbot', 'whatsapp bot azərbaycan', 'instagram çatbot', 'whatsapp avtomatik cavab', 'çatbot necə qurulur'],
  },
  {
    slug: 'veb-sayt-qiymeti-neden-asilidir',
    ad: 'Veb-sayt qiyməti',
    h1: 'Veb-sayt qiyməti nədən asılıdır?',
    title: 'Veb-sayt qiyməti nədən asılıdır? 2027 bələdçisi | VOT Agency',
    description: 'Eyni sayt üçün niyə fərqli qiymət deyirlər? Qiyməti dəyişən altı amil, sayt növlərinin müqayisəsi, gizli xərclər və təklifləri düzgün müqayisə etmək qaydası.',
    cavab: 'Veb-saytın qiymətini səhifələrin sayı yox, görəcəyi iş müəyyən edir. Yalnız məlumat verən sayt ucuzdur, ödəniş qəbul edən, anbarla danışan və ya şəxsi kabineti olan sayt bahalıdır. Təklifləri müqayisə etmək üçün hamıya eyni yazılı tapşırığı göndərin və nəyin daxil olmadığını soruşun.',
    derc: '2026-12-24',
    tarix: '2026-12-24',
    bolmeler: [
      { h: 'Qiyməti dəyişən altı amil', siyahi: [
        { b: 'Saytın işi', t: 'Vizit kart kimi sayt, müraciət toplayan sayt və satış edən sayt üç ayrı işdir.' },
        { b: 'Dizayn', t: 'Hazır şablon ucuzdur və tez hazır olur. Sizin üçün çəkilən dizayn daha çox vaxt aparır, amma rəqibinizə bənzəmir.' },
        { b: 'Mətn və şəkil', t: 'Materialı siz verirsiniz, yoxsa mətn yazılmalı və çəkiliş edilməlidir? Bu hissə çox vaxt unudulur.' },
        { b: 'Bağlantılar', t: 'Ödəniş, CRM, anbar, WhatsApp və ya mühasibatlıq qoşulursa, hər biri ayrıca işdir.' },
        { b: 'Dillər', t: 'İkinci dil yalnız tərcümə deyil, həm də ayrıca səhifələr və axtarış ayarlarıdır.' },
        { b: 'Sonrakı dəstək', t: 'Yeniləmə, qoruma və kiçik dəyişikliklər daxildirmi, yoxsa hər dəfə ayrıca ödənir?' } ] },
      { h: 'Hansı sayt növü sizə bəs edir?', cedvel: { bas: ['Növ', 'Nə edir', 'Kimə uyğundur'], setir: [
        ['Landing', 'Bir təklif, bir forma', 'Reklam verən və bir xidmət satan biznesə'],
        ['Korporativ sayt', 'Xidmətlər, işlər, əlaqə, məqalələr', 'Etibar və axtarışda görünmək istəyən şirkətə'],
        ['Onlayn mağaza', 'Kataloq, səbət, ödəniş, çatdırılma', 'Məhsul satan biznesə'],
        ['Veb platforma', 'Şəxsi kabinet, rezervasiya, hesablamalar', 'Xidməti internetdə göstərən biznesə'] ] } },
      { h: 'Əvvəlcədən soruşulmayan xərclər', siyahi: [
        { b: 'Domen və hostinq', t: 'Hər il yenilənir. Domen mütləq sizin adınıza qeydiyyatda olmalıdır.' },
        { b: 'Ödəniş xidmətinin faizi', t: 'Kartla ödənişdə bank və ya ödəniş şirkəti hər satışdan faiz tutur.' },
        { b: 'Pullu şrift və şəkillər', t: 'Lisenziyası olmayan şəkil sonradan problem yarada bilər.' },
        { b: 'Axtarış və reklam', t: 'Sayt hazır olanda müştəri özü gəlmir. SEO və reklam ayrıca plandır.' } ] },
      { h: 'Təklifləri necə müqayisə etməli?', p: ['Üç şirkətə eyni bir səhifəlik tapşırıq göndərin. Orada saytın məqsədi, səhifələrin siyahısı, bəyəndiyiniz iki nümunə və son tarix yazılsın. Sonra cavablarda bu beş şeyə baxın.'], siyahi: [
        { b: 'Mərhələlər', t: 'Nə vaxt nə göstəriləcək və hər mərhələdə neçə düzəliş var.' },
        { b: 'Daxil olmayanlar', t: 'Yaxşı təklifdə bu siyahı açıq yazılır.' },
        { b: 'Mülkiyyət', t: 'Kod, dizayn, domen və hesablar sizə təhvil verilirmi?' },
        { b: 'Sürət və telefon', t: 'Şirkətin öz işlərini telefonunuzda açın.' },
        { b: 'Dəstək', t: 'Sayt açılmasa, kim, nə qədər vaxta cavab verir?' } ] },
    ],
    faq: [
      { s: 'Niyə bir şirkət digərindən qat-qat ucuz deyir?', c: 'Çox vaxt müqayisə olunan iş eyni deyil: birində şablon, digərində fərdi dizayn, mətn və bağlantılar var. Eyni yazılı tapşırıq göndərəndə fərq aydınlaşır.' },
      { s: 'Ucuz saytla başlayıb sonra böyütmək olar?', c: 'Olar, əgər sayt genişlənə bilən sistemdə qurulubsa və kod sizdədirsə. Bunu başlamazdan əvvəl soruşun.' },
      { s: 'VOT-da qiymət necə hesablanır?', c: 'Əvvəl nə lazım olduğunu dinləyirik, sonra mərhələləri və qiyməti yazılı göndəririk. Hansı hissənin artıq olduğunu da deyirik.' } ],
    duyme: { ad: 'Yığdığımız saytlara baxın', link: '/gorduyumuz-isler' },
    bagli: [{ ad: 'Veb-sayt hazırlanması', link: '/veb-sayt-hazirlanmasi' }, { ad: 'Onlayn mağaza hazırlanması', link: '/onlayn-magaza-hazirlanmasi' }, { ad: 'UI/UX dizayn', link: '/ui-ux-dizayn' }, { ad: 'Onlayn ödəniş necə qoşulur?', link: '/onlayn-magazaya-odenis-sistemi' }],
    acarSozler: ['veb sayt qiyməti', 'sayt hazırlanması qiymətləri', 'sayt sifarişi', 'landing qiyməti', 'onlayn mağaza qiyməti'],
  },
  {
    slug: 'whatsapp-business-tetbiqi-yoxsa-api',
    ad: 'WhatsApp tətbiqi, yoxsa API?',
    h1: 'WhatsApp Business tətbiqi, yoxsa API: biznesə hansı lazımdır?',
    title: 'WhatsApp Business tətbiqi, yoxsa API? Fərqi və xərci | VOT Agency',
    description: 'WhatsApp Business tətbiqi ilə rəsmi API-nin fərqi, 24 saat qaydası, 2026-cı ilin oktyabrından dəyişən ödəniş qaydası və hansını nə vaxt seçməli.',
    cavab: 'Mesajlara bir-iki nəfər cavab verirsə, pulsuz WhatsApp Business tətbiqi bəs edir. Bir neçə işçi, çatbot, CRM bağlantısı və ya avtomatik xatırlatma lazımdırsa, rəsmi API seçin. API-də mesaj haqqı var: 1 oktyabr 2026-dan adi cavablar da ödənişlidir, hər nömrəyə ayda 1 000 cavab pulsuzdur.',
    derc: '2026-12-24',
    tarix: '2026-12-24',
    bolmeler: [
      { h: 'Tətbiq və API-nin müqayisəsi', cedvel: { bas: ['', 'WhatsApp Business tətbiqi', 'WhatsApp Business API'], setir: [
        ['Harada işləyir', 'Telefonda və kompüterdə', 'CRM, çatbot və ya mesaj panelinin içində'],
        ['Kim cavab verir', 'Bir neçə nəfər, eyni hesabdan', 'Komanda və bot, hər kəs öz adı ilə'],
        ['Avtomatik cavab', 'Sadə salamlama və hazır cavablar', 'Suala görə cavab verən AI çatbot'],
        ['Xatırlatma', 'Əl ilə', 'Təsdiqlənmiş şablonla avtomatik'],
        ['Mesaj haqqı', 'Yoxdur', 'Var, mesajın növünə və ölkəyə görə'] ] } },
      { h: '24 saat qaydası nədir?', p: [
        'Müştəri sizə yazanda və ya zəng edəndə 24 saatlıq pəncərə açılır. Bu müddətdə ona sərbəst mətnlə cavab verə bilərsiniz. Müştəri yenidən yazanda vaxt sıfırdan başlayır.',
        'Pəncərə bağlıdırsa, yalnız Meta-nın təsdiqlədiyi şablon göndərmək olur. Şablonlar üç növdür: marketinq, xidmət və təsdiq kodu.' ] },
      { h: '2026-cı ilin oktyabrında nə dəyişdi?', p: [
        'Əvvəl 24 saatlıq pəncərədəki adi cavablar pulsuz idi. 1 oktyabr 2026-dan Meta onlar üçün də hər mesaja görə haqq tutur.',
        'Hər nömrənin ayda 1 000 pulsuz cavabı var, istifadə olunmayanlar növbəti aya keçmir. Hesabda ödəniş üsulu yoxdursa, pulsuz limit bitəndən sonra cavablar çatdırılmır.' ], siyahi: [
        { b: 'Botu qısa danışdırın', t: 'Beş kiçik mesaj əvəzinə bir aydın mesaj göndərin.' },
        { b: 'Ödəniş üsulunu əlavə edin', t: 'Limit bitəndə söhbət yarımçıq qalmasın.' },
        { b: 'Köhnə hesablamalara güvənməyin', t: 'Oktyabrdan əvvəl yazılan məqalələrdə "cavablar pulsuzdur" yazılıb, bu artıq düz deyil.' } ] },
      { h: 'Hansını seçməli?', siyahi: [
        { b: 'Tətbiqdə qalın', t: 'Gündə az mesaj gəlirsə və bir nəfər çatdırırsa.' },
        { b: 'API-yə keçin', t: 'Mesajlar itirsə, gecə cavabsız qalırsa və ya bir neçə işçi eyni telefonu ötürürsə.' },
        { b: 'İkisi bir yerdə', t: 'Meta eyni nömrəni həm tətbiqdə, həm API-də işlətməyə imkan verir. Şərtlər seçdiyiniz xidmət şirkətindən asılıdır, əvvəlcədən soruşun.' } ] },
    ],
    faq: [
      { s: 'Qeyri-rəsmi botlar niyə risklidir?', c: 'Onlar rəsmi yol ilə yox, adi hesabı idarə etməklə işləyir. WhatsApp qaydalarını pozan hesab bağlana bilər və müştəri yazışmaları da onunla gedər.' },
      { s: 'Çatbot müştəriyə özü reklam yaza bilər?', c: 'Yalnız razılıq vermiş müştəriyə və təsdiqlənmiş marketinq şablonu ilə. Bu mesajlar ödənişlidir.' },
      { s: 'Dəqiq qiymət haradadır?', c: 'Meta-nın rəsmi qiymət səhifəsində, ölkə və mesaj növü üzrə. Qiymətlər vaxtaşırı dəyişir, ona görə burada rəqəm yazmırıq.' } ],
    menbeler: [{ ad: 'Meta: WhatsApp Business Platform qiymət qaydaları', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing' }],
    duyme: { ad: 'Botumuzla danışın', link: '/demo/ai-automation' },
    bagli: [{ ad: 'AI avtomatlaşdırma', link: '/ai-avtomatlasdirma' }, { ad: 'Çatbot necə qurulur?', link: '/whatsapp-instagram-catbot-nece-qurulur' }, { ad: 'CRM sistemi', link: '/crm-sistemi' }, { ad: 'Zənglərə AI cavabı', link: '/ai-zeng-cavablandirma' }],
    acarSozler: ['whatsapp business api', 'whatsapp api qiyməti', 'whatsapp business fərqi', 'whatsapp çatbot', 'whatsapp 24 saat qaydası'],
  },
  {
    slug: 'onlayn-magazaya-odenis-sistemi',
    ad: 'Onlayn ödəniş qoşmaq',
    h1: 'Onlayn mağazaya kartla ödəniş necə qoşulur?',
    title: 'Onlayn mağazaya kartla ödəniş necə qoşulur? | VOT Agency',
    description: 'Azərbaycanda saytda kart ödənişi qəbul etmək üçün nə lazımdır: VÖEN, müqavilə, bank rekvizitləri, inteqrasiya yolları, sınaq siyahısı və tez-tez edilən səhvlər.',
    cavab: 'Saytda kartla ödəniş qəbul etmək üçün fərdi sahibkar və ya hüquqi şəxs olmalı, ödəniş xidməti ilə müqavilə bağlamalı və onu sayta qoşmalısınız. Adətən ad, VÖEN və bank rekvizitləri tələb olunur. Kart məlumatı sizin saytda yox, ödəniş xidmətinin qorunan səhifəsində yazılmalıdır.',
    derc: '2026-12-24',
    tarix: '2026-12-24',
    bolmeler: [
      { h: 'Addım-addım qoşulma', siyahi: [
        { b: '1. Xidməti seçin', t: 'Bank və ya ödəniş şirkəti. Müqayisə edin: faiz, pulun hesaba düşmə vaxtı, taksit və dəstək.' },
        { b: '2. Qeydiyyat və müqavilə', t: 'Məsələn, Epoint qeydiyyatdan sonra müqavilə üçün ad, soyad, ata adı, VÖEN və bank rekvizitlərini istəyir. Həm fərdi sahibkar, həm hüquqi şəxs qoşula bilir.' },
        { b: '3. Saytı hazırlayın', t: 'Əlaqə məlumatı, qiymətlər, çatdırılma və geri qaytarma şərtləri açıq yazılmalıdır.' },
        { b: '4. Texniki qoşulma', t: 'Ödəniş xidməti API sənədi və açarlar verir, proqramçı onu səbətə bağlayır.' },
        { b: '5. Sınaq və açılış', t: 'Əvvəl sınaq rejimində, sonra kiçik məbləğli real ödənişlə yoxlanır.' } ] },
      { h: 'Ödəniş almağın üç yolu', cedvel: { bas: ['Yol', 'Necə işləyir', 'Kimə uyğundur'], setir: [
        ['Saytda ödəniş', 'Müştəri səbətdən ödəniş səhifəsinə keçir', 'Onlayn mağazaya'],
        ['Ödəniş linki və QR', 'Link mesajla göndərilir və ya kod oxudulur', 'Instagram-da satana, xidmət sahəsinə'],
        ['Çatdırılmada ödəniş', 'Kuryer nağd və ya terminalla alır', 'Etibar hələ yaranmayan yeni mağazaya'] ] } },
      { h: 'Açılışdan əvvəl yoxlayın', siyahi: [
        { b: 'Uğursuz ödəniş', t: 'Kart rədd ediləndə müştəri aydın mesaj görür və səbəti itmir.' },
        { b: 'İki dəfə basmaq', t: 'Düyməyə iki dəfə basanda iki dəfə pul çıxmır.' },
        { b: 'Sifariş vəziyyəti', t: 'Ödəniş keçən kimi sifariş "ödənilib" olur, anbar yenilənir.' },
        { b: 'Bağlanan səhifə', t: 'Müştəri ödəyib səhifəni bağlasa da, sifariş yazılır.' },
        { b: 'Geri qaytarma', t: 'Pulu kimin, haradan qaytardığı bəllidir.' } ] },
      { h: 'Təhlükəsizlik', p: ['Kart nömrəsini heç vaxt öz bazanızda, Excel-də və ya WhatsApp-da saxlamayın. Etibarlı xidmətlərdə kart məlumatı mağazaya göstərilmir. Epoint öz səhifəsində yazır ki, kart məlumatı platformada saxlanılmır, təkrar ödəniş üçün partnyor bankda qalır.'] },
    ],
    faq: [
      { s: 'VÖEN olmadan kart ödənişi qəbul etmək olar?', c: 'Ödəniş xidmətləri müqavilə üçün VÖEN istəyir. Fərdi sahibkar kimi qeydiyyat bəs edir, şirkət açmaq şərt deyil. Vergi sualları üçün mühasibinizə müraciət edin.' },
      { s: 'Hansı ödəniş xidməti ən yaxşısıdır?', c: 'Hamı üçün bir cavab yoxdur. Satış həcminizə, taksitə ehtiyacınıza və pulun hesaba düşmə vaxtına görə ən azı iki təklifi müqayisə edin.' },
      { s: 'Instagram-da satıram, saytım yoxdur. Mümkündür?', c: 'Bəli, bir sıra xidmətlərdə ödəniş linki və QR var. Sifarişlər çoxalanda sayt sizi əl ilə yazışmadan azad edir.' } ],
    menbeler: [{ ad: 'Epoint: tez-tez verilən suallar', url: 'https://epoint.az/az/faq' }],
    duyme: { ad: 'Mağaza demosunu açın', link: '/demo/ecommerce' },
    bagli: [{ ad: 'Onlayn mağaza hazırlanması', link: '/onlayn-magaza-hazirlanmasi' }, { ad: 'Veb-sayt qiyməti', link: '/veb-sayt-qiymeti-neden-asilidir' }, { ad: 'Anbar proqramı', link: '/anbar-proqrami' }, { ad: 'Sistem inteqrasiyası', link: '/sistem-inteqrasiyasi' }],
    acarSozler: ['onlayn ödəniş sistemi', 'saytda kartla ödəniş', 'ödəniş sistemi inteqrasiyası', 'onlayn mağaza ödəniş', 'ödəniş linki'],
  },
  {
    slug: 'restoranda-qr-sifaris-ve-odenis',
    ad: 'Restoranda QR sifariş',
    h1: 'Restoranda QR ilə sifariş və ödəniş necə işləyir?',
    title: 'Restoranda QR ilə sifariş və ödəniş necə işləyir? | VOT Agency',
    description: 'QR menyu, QR sifariş və QR ödənişin fərqi, qonaq və mətbəx üçün addımlar, hansı restorana uyğun olduğu və qurmazdan əvvəl yoxlanacaq bəndlər.',
    cavab: 'Qonaq masadakı kodu telefonla oxudur, menyudan yemək seçir və sifariş masa nömrəsi ilə birbaşa mətbəx ekranına düşür. Sonda hesabı telefonda görüb ödəyə bilir. Ən sadə başlanğıc yalnız QR menyudur, sifariş və ödəniş sonra əlavə olunur.',
    derc: '2026-12-24',
    tarix: '2026-12-24',
    bolmeler: [
      { h: 'QR menyu, QR sifariş və QR ödəniş', cedvel: { bas: ['Səviyyə', 'Qonaq nə edir', 'Restoran nə qazanır'], setir: [
        ['QR menyu', 'Menyuya baxır, ofisianta deyir', 'Qiymət və yemək dərhal dəyişir, çap xərci azalır'],
        ['QR sifariş', 'Yeməyi özü seçib göndərir', 'Sifariş səhv eşidilmir, mətbəxə tez çatır'],
        ['QR ödəniş', 'Hesabı görür, bölür, ödəyir', 'Masa tez boşalır, ofisiant kassaya qaçmır'] ] } },
      { h: 'Bir sifarişin yolu', siyahi: [
        { b: '1. Kod', t: 'Hər masanın öz kodu var, ona görə qonaq masa nömrəsini yazmır.' },
        { b: '2. Seçim', t: 'Yeməyin şəkli, tərkibi və qiyməti görünür. Bitən yemək menyudan gizlənir.' },
        { b: '3. Mətbəx', t: 'Sifariş ekrana düşür, aşpaz hazır olanda işarələyir.' },
        { b: '4. Ofisiant', t: 'Hazır yeməyin hansı masaya getdiyini görür.' },
        { b: '5. Hesab', t: 'Qonaq hesabı telefonda açır, istəsə dostları ilə bölür.' } ] },
      { h: 'Hansı məkana uyğundur?', siyahi: [
        { b: 'Yaxşı işləyir', t: 'Kafe, fast-food, terras, otel hovuzu, dolu saatları çox olan məkan.' },
        { b: 'Diqqətlə', t: 'Ofisiantın tövsiyəsi xidmətin bir hissəsi olan restoranlarda QR yalnız əlavə seçim olmalıdır.' },
        { b: 'Hər yerdə', t: 'Kağız menyu da qalsın. Telefonu boşalmış və ya QR istəməyən qonaq kənarda qalmamalıdır.' } ] },
      { h: 'Qurmazdan əvvəl yoxlayın', siyahi: [
        { b: 'İnternet', t: 'Zalın hər küncündə Wi-Fi və ya mobil internet işləyirmi?' },
        { b: 'Mətbəx ekranı', t: 'Ekran istidən və sudan qorunan yerdədirmi, sifariş gələndə səs eşidilirmi?' },
        { b: 'Menyu məlumatı', t: 'Tərkib və allergiya yaradan məhsullar düzgün yazılıbmı?' },
        { b: 'Kassa', t: 'Sifariş mövcud kassa proqramına özü düşəcək, yoxsa iki yerə yazılacaq?' },
        { b: 'Ehtiyat plan', t: 'İnternet kəsiləndə sifariş necə götürüləcək?' } ] },
    ],
    faq: [
      { s: 'Qonaq proqram yükləməlidir?', c: 'Xeyr. Kod telefonun kamerası ilə oxunur və menyu adi brauzerdə açılır.' },
      { s: 'QR sifariş ofisiantı əvəz edir?', c: 'Yox. Sifariş yazmaq və hesab gətirmək işini azaldır, ofisiant qonaqla və xidmətlə məşğul olur.' },
      { s: 'Yalandan sifariş göndərilsə?', c: 'Masa kodu, sifarişin ofisiant tərəfindən təsdiqi və ya əvvəlcədən ödəniş kimi qaydalar qoyula bilər. Hansının lazım olduğu məkandan asılıdır.' } ],
    duyme: { ad: 'QR sifarişi özünüz sınayın', link: '/restoran-ucun-proqram' },
    bagli: [{ ad: 'Restoran üçün proqram', link: '/restoran-ucun-proqram' }, { ad: 'QR menyu', link: '/qr-menyu' }, { ad: 'Onlayn ödəniş qoşmaq', link: '/onlayn-magazaya-odenis-sistemi' }, { ad: 'Anbar proqramı', link: '/anbar-proqrami' }],
    acarSozler: ['qr sifariş', 'qr menyu restoran', 'qr ödəniş restoran', 'restoran avtomatlaşdırma', 'mətbəx ekranı'],
  },
  {
    slug: 'chatgpt-ve-google-ai-cavablarinda-cixmaq',
    ad: 'ChatGPT və Google AI-də çıxmaq',
    h1: 'ChatGPT və Google AI cavablarında necə çıxmaq olar?',
    title: 'ChatGPT və Google AI cavablarında necə çıxmalı? | VOT Agency',
    description: 'Biznesiniz AI cavablarında niyə görünmür? Google və OpenAI-nin rəsmi qaydaları, yoxlama siyahısı, işə yaramayan üsullar və nəticəni ölçmək yolu.',
    cavab: 'Əvvəl saytınız Google-da indekslənməli və AI axtarış botlarına açıq olmalıdır. Sonra müştərinin sualına səhifədə birbaşa, açıq mətnlə cavab verin və biznes məlumatınızı hər yerdə eyni saxlayın. Xüsusi "AI faylı" tələb olunmur. Çıxmağa heç kim zəmanət verə bilməz.',
    derc: '2026-12-24',
    tarix: '2026-12-24',
    bolmeler: [
      { h: 'Rəsmi qaydalar nə deyir?', cedvel: { bas: ['Harada', 'Əsas şərt', 'Nəyi yoxlayın'], setir: [
        ['Google AI cavabları', 'Səhifə indekslənib və axtarışda göstərilə bilir', 'Search Console, noindex və nosnippet qadağaları'],
        ['ChatGPT axtarışı', 'OAI-SearchBot sayta girə bilir', 'robots.txt və serverin qoruma ayarları'],
        ['Hər ikisi', 'Məlumat mətnlə yazılıb', 'Qiymət, saat və xidmət şəklin içində qalmasın'] ] } },
      { h: 'Nə etmək lazımdır?', siyahi: [
        { b: '1. Sualı başlıq edin', t: 'Müştəri necə soruşursa, elə yazın: "Bakıda klinika üçün hansı CRM uyğundur?"' },
        { b: '2. Cavabı əvvəldə verin', t: 'İlk iki-üç cümlə sualı tam cavablandırsın, izah sonra gəlsin.' },
        { b: '3. Öz təcrübənizi yazın', t: 'Hamının yazdığını təkrar etməyin. Gördüyünüz iş, şəkil və şərtlər başqa saytda yoxdur.' },
        { b: '4. Məlumatı eyni saxlayın', t: 'Ad, ünvan və telefon saytda, Google xəritədə və sosial hesablarda eyni olsun.' },
        { b: '5. Başqaları da sizdən yazsın', t: 'Müştəri rəyi, kataloq və xəbər saytları AI üçün müstəqil təsdiqdir.' } ] },
      { h: 'İşə yaramayan üsullar', siyahi: [
        { b: 'Yalnız llms.txt əlavə etmək', t: 'Google axtarış üçün bu faylı nəzərə almadığını yazır. Zərəri yoxdur, amma nəticə gözləməyin.' },
        { b: 'Açar sözü təkrarlamaq', t: 'Mətni oxunmaz edir və oxucunu qaçırır.' },
        { b: 'Yüzlərlə boş səhifə', t: 'Bir-birinə bənzəyən zəif səhifələr saytın etibarını azaldır.' },
        { b: 'Zəmanət almaq', t: '"Sizi ChatGPT-də birinci edəcəyik" deyən adam idarə edə bilmədiyi şeyi satır.' } ] },
      { h: 'Nəticəni necə ölçməli?', p: ['Müştərinin verə biləcəyi 10–20 sual yazın. Ayda bir dəfə onları ChatGPT, Gemini və Google-da soruşub cədvələ qeyd edin: adınız çıxdımı, düzgün təsvir olunubmu, kimə istinad edilib. Cavablar hər dəfə bir az fərqli olur, ona görə hər sualı bir neçə dəfə verin. Google Search Console-da AI cavablarındakı göstərimlər üçün ayrıca hesabat da var.'] },
    ],
    faq: [
      { s: 'Nə vaxt nəticə görünür?', c: 'Texniki düzəlişlər tez görünə bilər: OpenAI robots.txt dəyişikliyinin təxminən 24 saata nəzərə alındığını yazır. Etibar və tövsiyə isə aylarla yığılır.' },
      { s: 'GPTBot-u bağlasam, ChatGPT-də itərəm?', c: 'OpenAI bunları ayırır: GPTBot öyrənmə üçün, OAI-SearchBot axtarış üçündür. Axtarışda qalmaq üçün OAI-SearchBot açıq olmalıdır.' },
      { s: 'AI mənim haqqımda səhv deyir, nə edim?', c: 'Səhvin mənbəsini tapın. Çox vaxt köhnə ünvan və ya başqa saytdakı yanlış məlumatdır. Əvvəl öz saytınızda düzgün məlumatı açıq yazın, sonra mənbəni düzəltdirin.' } ],
    menbeler: [
      { ad: 'Google: AI axtarış üçün optimallaşdırma bələdçisi', url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' },
      { ad: 'OpenAI: botların siyahısı', url: 'https://developers.openai.com/api/docs/bots' } ],
    duyme: { ad: 'SEO xidmətinə baxın', link: '/seo-xidmeti' },
    bagli: [{ ad: 'B2A: biznes AI üçün', link: '/b2a-xidmeti' }, { ad: 'SEO xidməti', link: '/seo-xidmeti' }, { ad: 'Veb-sayt hazırlanması', link: '/veb-sayt-hazirlanmasi' }],
    acarSozler: ['chatgpt-də çıxmaq', 'google ai overviews', 'ai axtarış optimizasiyası', 'geo optimizasiya', 'aeo'],
  },
]
