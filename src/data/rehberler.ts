// Müştərinin AI-yə və Google-a yazdığı real suallara cavab verən səhifələr (2026-12-23).
// Qayda: qiymət yoxdur, uydurma rəqəm və rəy yoxdur.

export interface Rehber {
  slug: string
  ad: string // menyu və breadcrumb adı
  h1: string
  title: string
  description: string
  cavab: string // sualın qısa, müstəqil cavabı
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
]

// Real işlər: yalnız saytda olan video və canlı saytlardan görünən faktlar. Rəqəm yalnız müştəri təsdiqləyəndə əlavə olunur.
export interface Numune {
  ad: string
  nov: string
  tapsiriq: string
  is: string[]
  tehvil: string
  video?: { src: string; poster: string; izah: string; uf?: boolean }
  link?: { ad: string; url: string }
}

export const numuneler: Numune[] = [
  {
    ad: 'Talant Tədris Mərkəzi',
    nov: 'Tanıtım filmi və Reels',
    tapsiriq: 'Mərkəzi və kurslarını valideynə və tələbəyə başa düşülən dildə tanıtmaq.',
    is: [
      'Ailənin gündəlik həyatından başlayan qısa metrajlı film: ssenari, çəkiliş və montaj.',
      'Peşə kursları üçün ayrı səhnələr: aparıcı hər peşəni öz geyimi və alətləri ilə göstərir.',
      'Rəqəmsal bacarıqlar videosu: JavaScript, Python, C#, Canva, robototexnika və AI istiqamətləri.',
    ],
    tehvil: '3 video: 4 dəqiqəlik film və sosial media üçün altyazılı iki qısa video.',
    video: { src: '/isler/talant-qisa-film.mp4', poster: '/isler/talant-qisa-film.jpg', izah: 'Talant Tədris Mərkəzi: qısa metrajlı tanıtım filmi', uf: true },
  },
  {
    ad: 'Baloğlan Şadlıq Sarayı',
    nov: 'Məkan turu, Reels',
    tapsiriq: 'Məkanı görməyə gəlməmiş ailəyə zalı, səhnəni və işıqlandırmanı göstərmək.',
    is: [
      'Binanın yuxarıdan çəkilmiş girişi ilə başlayan məkan turu.',
      'Zal, səhnə, gəlin masası və real tədbirdən kadrlar.',
      'Telefonda izləmək üçün şaquli format.',
    ],
    tehvil: '49 saniyəlik şaquli video.',
    video: { src: '/isler/baloglan.mp4', poster: '/isler/baloglan.jpg', izah: 'Baloğlan Şadlıq Sarayı: məkan turu' },
  },
  {
    ad: 'KOLYA Accessories',
    nov: 'Motion reklam videosu',
    tapsiriq: 'Bijuteriya brendini çəkilişsiz, yalnız qrafika ilə tanıtmaq və Instagram profilinə yönləndirmək.',
    is: [
      'Alıcının gündəlik sualı ilə başlayan ssenari: "Nə taxım?"',
      'Brendin öz rəngləri və loqosu ilə kağız üslublu animasiya.',
      'Kataloq bölmələri, çatdırılma məlumatı və sonda profilə keçid çağırışı.',
    ],
    tehvil: '25 saniyəlik animasiyalı şaquli video.',
    video: { src: '/isler/kolya.mp4', poster: '/isler/kolya.jpg', izah: 'KOLYA Accessories: animasiyalı reklam videosu' },
  },
  {
    ad: 'Decoria',
    nov: 'Onlayn mağaza',
    tapsiriq: 'Dekor, mebel və hədiyyə məhsullarını internetdə kateqoriyalarla satmaq.',
    is: [
      'Dekor, mebel, işıqlandırma, hədiyyə və korporativ dəstlər üçün çoxsəviyyəli kataloq.',
      'Səbət, istək siyahısı, məhsul müqayisəsi və müştəri hesabı.',
      'Bloq və xidmət səhifələri.',
    ],
    tehvil: 'İşlək onlayn mağaza.',
    link: { ad: 'decoria.az', url: 'https://decoria.az' },
  },
  {
    ad: 'Güllərim',
    nov: 'Onlayn mağaza',
    tapsiriq: 'Bitki, ağac, dibçək və bağ məhsullarını bir kataloqda toplamaq.',
    is: [
      'Ağac, iç və çöl bitkisi, dibçək, qazon və bağ aləti üçün kateqoriyalar.',
      'Səbət, istək siyahısı, müqayisə və müştəri hesabı.',
      'Endirim kampaniyaları üçün ana səhifə bölməsi.',
    ],
    tehvil: 'İşlək onlayn mağaza.',
    link: { ad: 'gullerim.az', url: 'https://gullerim.az' },
  },
]
