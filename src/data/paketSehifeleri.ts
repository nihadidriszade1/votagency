// Hər SMM paketinin ətraflı səhifəsi. Say, qiymət və tərkib data/smmPaketler.ts-dən gəlir, burada yalnız izah var.
// Qayda: satış artımı faizi, zəmanət və uydurma rəqəm yazılmır.
export interface PaketSehife {
  id: string
  slug: string
  title: string
  description: string
  giris: string
  uygun: string[]
  deyil: { t: string; bax?: string }[] // bax: başqa paketin id-si
  deyisir: { b: string; t: string }[]
  hefte: { b: string; t: string }[]
  faq: { s: string; c: string }[]
  isler: string[] // data/vot.ts butunIsler → src-nin fayl adı
  acarSozler: string[]
}

export const paketSehifeleri: PaketSehife[] = [
  {
    id: 'mehelle', slug: 'smm-paketi-mehelle',
    title: 'Məhəllə SMM paketi: kiçik biznes üçün, 800 ₼ | VOT Agency',
    description: 'Kiçik və yeni biznes üçün SMM paketi: ayda 4 Reels, 8 post, 8 story, 1 çəkiliş günü. Bakıda ayda 800 ₼. Ayınızın necə keçəcəyinə baxın.',
    giris: 'Kafe, salon, atelye və ya mağaza açmısınız, amma səhifəyə vaxt çatmır. Bu paketdə ayda bir gün gəlib çəkirik, qalan günlər səhifəniz özü işləyir.',
    uygun: ['Biznesiniz yenidir və ya səhifəniz çoxdan boş qalıb', 'Müştərilərinizin çoxu yaxın küçələrdən gəlir', 'Instagram sizə bəs edir', 'Əvvəl kiçik büdcə ilə yoxlamaq istəyirsiniz'],
    deyil: [{ t: 'Hər gün yeni sifariş və mesaj lazımdırsa, reklam da olmalıdır', bax: 'prospekt' }, { t: 'TikTok və Facebook-da da görünmək istəyirsinizsə', bax: 'prospekt' }],
    deyisir: [{ b: 'Səhifə susmur', t: 'Həftədə orta hesabla 3 paylaşım çıxır: 1 Reels və 2 post.' }, { b: 'Görünüş eyniləşir', t: 'Bio, kapaklar, rəng və şrift bir üslubda olur.' }, { b: 'Siz işinizlə məşğul olursunuz', t: 'Mövzunu, mətni, çəkilişi və paylaşımı biz edirik.' }],
    hefte: [{ b: 'Tanış oluruq', t: 'Biznesinizi dinləyirik, səhifəyə və rəqiblərə baxırıq, ayın mövzularını yazırıq.' }, { b: 'Çəkirik', t: 'Bir gün məkanınıza gəlib 4 Reels və post üçün material çəkirik.' }, { b: 'Paylaşım başlayır', t: 'Planı bir dəfə təsdiqləyirsiniz, videolar və postlar öz günündə çıxır.' }, { b: 'Baxırıq', t: 'Nə işlədi, nə işləmədi: sadə hesabat və növbəti ayın planı.' }],
    faq: [
      { s: 'Reklam bu paketə daxildir?', c: 'Xeyr. Məhəllə paketi səhifəni qurur və canlı saxlayır. Reklamın idarəsini əlavə seçim kimi qoşa və ya Prospekt paketinə keçə bilərsiniz.' },
      { s: 'Sonra böyük paketə keçmək olar?', c: 'Bəli. Növbəti aydan Prospekt və ya Şəhər paketinə keçirik, hazır üslub və plan itmir.' },
      { s: 'Çəkilişə hazırlaşmalıyam?', c: 'Ssenarini əvvəlcədən göndəririk. Sizdən məkanın səliqəsi və məhsulun hazır olması lazımdır.' },
    ],
    isler: ['sesli', 'baloglan', 'kolya', 'tecrube-proqrami'], acarSozler: ['smm paketi', 'kiçik biznes üçün smm', 'ucuz smm paketi', 'instagram idarəçiliyi qiyməti'],
  },
  {
    id: 'prospekt', slug: 'smm-paketi-prospekt',
    title: 'Prospekt SMM paketi: Reels və reklam, 1 800 ₼ | VOT Agency',
    description: 'Mesaj və sifariş üçün SMM paketi: ayda 8 Reels, 12 post, 16 story və reklamın idarəsi. Instagram, Facebook, TikTok. Bakıda ayda 1 800 ₼.',
    giris: 'Səhifəniz var, baxan da var, amma yazan azdır. Bu paketdə kontentin üstünə reklam gəlir: düzgün adama göstəririk ki, sizə yazsın.',
    uygun: ['Sizə izləyici yox, mesaj və sifariş lazımdır', 'Mesajlara cavab verən adamınız var', 'Üç platformada görünmək istəyirsiniz', 'Reklama ayrıca aylıq büdcə ayıra bilirsiniz'],
    deyil: [{ t: 'Səhifəni əvvəl səliqəyə salmaq istəyirsinizsə, reklama tələsməyin', bax: 'mehelle' }, { t: 'Bir neçə filialınız varsa və hər gün paylaşım lazımdırsa', bax: 'seher' }],
    deyisir: [{ b: 'Reklam boş yerə getmir', t: 'Hər ay 2 fərqli video variantını yoxlayır, yaxşı işləyənə büdcə veririk.' }, { b: 'Üç yerdə görünürsünüz', t: 'Eyni çəkiliş Instagram, Facebook və TikTok üçün ayrıca hazırlanır.' }, { b: 'Şərh cavabsız qalmır', t: 'Sual verən adam gözləmir, sizə yönləndirilir.' }],
    hefte: [{ b: 'Tanış oluruq', t: 'Kimə satırsınız, müştəri necə yazır, kim cavab verir: bunları öyrənib planı yazırıq.' }, { b: 'Çəkirik', t: 'İki çəkiliş günündə 8 Reels və reklam üçün 2 video variantı hazırlanır.' }, { b: 'Paylaşım və reklam başlayır', t: 'Auditoriyanı qururuq, reklamı açırıq, ilk mesajlara birlikdə baxırıq.' }, { b: 'Düzəldirik', t: 'Zəif reklamı dayandırırıq, yaxşısını gücləndiririk, hesabatı göndəririk.' }],
    faq: [
      { s: 'Reklam büdcəsi 1 800 ₼-a daxildir?', c: 'Xeyr. 1 800 ₼ bizim işimizin haqqıdır. Reklam pulunu birbaşa Instagram və Facebook-a siz ödəyirsiniz, məbləği birlikdə seçirik.' },
      { s: 'Neçə mesaj gələcək?', c: 'Əvvəlcədən say vəd etmirik: nəticə məhsuldan, qiymətdən, büdcədən və cavab sürətinizdən asılıdır. İlk iki həftədən sonra real rəqəmlərlə danışırıq.' },
      { s: 'Mesajlara siz cavab verirsiniz?', c: 'Şərhlərə biz cavab veririk. Şəxsi mesajlara siz cavab verirsiniz və ya əlavə seçim kimi AI çatbot qoşulur.' },
    ],
    isler: ['kolya', 'codementor', 'talant-pese-kurslari', 'video-1024'], acarSozler: ['smm və reklam paketi', 'instagram reklam paketi', 'smm qiymətləri bakı', 'targetinq və smm'],
  },
  {
    id: 'seher', slug: 'smm-paketi-seher',
    title: 'Şəhər SMM paketi: hər gün paylaşım, 2 800 ₼ | VOT Agency',
    description: 'Böyüyən şirkət üçün SMM paketi: ayda 12 Reels, 16 post, 30 story, 4 platforma, təkrar reklam və həftəlik hesabat. Bakıda ayda 2 800 ₼.',
    giris: 'Müştəriniz var, satışınız gedir. İndi iş ardıcıllıqdadır: hər gün görünmək və bir dəfə baxıb gedən adamı geri qaytarmaq.',
    uygun: ['Bir neçə filialınız və ya satış komandanız var', 'Hər gün paylaşım lazımdır', 'Saytınıza və ya səhifənizə baxıb getmiş adamları qaytarmaq istəyirsiniz', 'Nəticəyə hər həftə baxmaq istəyirsiniz'],
    deyil: [{ t: 'Müraciətlərə cavab verən ayrıca adam yoxdursa, əvvəl bunu həll edin', bax: 'prospekt' }, { t: 'Mesajlar gecə-gündüz gəlirsə və YouTube da lazımdırsa', bax: 'paytaxt' }],
    deyisir: [{ b: 'Hər gün varsınız', t: '12 Reels və 16 post birlikdə 28 günü tam doldurur, üstəgəl gündə 1 story.' }, { b: 'Gedən geri qayıdır', t: 'Sizə baxıb almayan adama reklamı yenidən göstəririk.' }, { b: 'Qərar rəqəmlə verilir', t: 'Hər həftə qısa hesabat, ayda bir dəfə görüş.' }],
    hefte: [{ b: 'Araşdırırıq', t: 'Rəqibləri, filialları və müştərinin sizə gəldiyi yolu öyrənib planı qururuq.' }, { b: 'Çəkirik', t: 'Üç çəkiliş günü: filiallar, məhsul, komanda və 1 animasiyalı video.' }, { b: 'Hər gün paylaşım', t: 'Dörd platformada plan işə düşür, yeni və təkrar reklam açılır.' }, { b: 'Görüşürük', t: 'Ayın rəqəmlərinə birlikdə baxır, növbəti ayı dəqiqləşdiririk.' }],
    faq: [
      { s: 'Təkrar reklam nədir?', c: 'Səhifənizə və ya saytınıza baxıb yazmayan adama reklamı yenidən göstəririk. Sizi artıq tanıdığı üçün onu inandırmaq daha asandır.' },
      { s: 'Hər filial üçün ayrıca kontent olur?', c: 'Bəli, çəkiliş günlərini filiallar arasında bölürük. Filial çoxdursa, sayı görüşdə razılaşdırırıq.' },
      { s: 'LinkedIn nə üçün lazımdır?', c: 'Şirkətlərə satırsınızsa və ya işçi axtarırsınızsa. Lazım deyilsə, həmin gücü başqa platformaya veririk.' },
    ],
    isler: ['talant-qisa-film', 'baloglan', 'talant-pese-kurslari'], acarSozler: ['şirkət üçün smm', 'korporativ smm paketi', 'gündəlik paylaşım', 'retargetinq reklam'],
  },
  {
    id: 'paytaxt', slug: 'smm-paketi-paytaxt',
    title: 'Paytaxt SMM paketi: 5 platforma və çatbot, 4 800 ₼ | VOT Agency',
    description: 'Ən böyük SMM paketi: ayda 16 Reels, 24 post, 30 story, 5 platforma, film üslublu video və AI çatbot. Bakıda ayda 4 800 ₼.',
    giris: 'Marketinq şöbəsi qurmaq əvəzinə hazır komanda: çəkiliş, dizayn, reklam və mesajlara gecə-gündüz cavab verən çatbot bir yerdə.',
    uygun: ['Adınız tanınır və birinci ağla gələn olmaq istəyirsiniz', 'Gündə çoxlu mesaj gəlir və cavab gecikir', 'YouTube və LinkedIn də daxil 5 platforma lazımdır', 'Hər həftə görüşüb qərar vermək istəyirsiniz'],
    deyil: [{ t: 'Mesajlarınız azdırsa, çatbota hələ ehtiyac yoxdur', bax: 'seher' }, { t: 'Ayda 4 çəkiliş gününə vaxt ayıra bilmirsinizsə', bax: 'seher' }],
    deyisir: [{ b: 'Mesaj gecə də cavab alır', t: 'Çatbot sadə suala dərhal cavab verir, çətinini adamınıza ötürür.' }, { b: 'Brend kino kimi görünür', t: 'Ayda 2 film üslublu və 2 animasiyalı video adi Reels-dən seçilir.' }, { b: 'Ayrıca şöbə saxlamırsınız', t: 'Kameraman, dizayner, reklam və AI mütəxəssisi bir komandadadır.' }],
    hefte: [{ b: 'Strategiya', t: 'Hər platformanın rolunu yazırıq, çatbot üçün sual və cavabları toplayırıq.' }, { b: 'Çəkirik və qururuq', t: 'Dörd çəkiliş gününün ilk ikisi keçir, çatbot sınaqdan çıxır.' }, { b: 'Hamısı işə düşür', t: 'Beş platforma, reklam və çatbot birlikdə başlayır.' }, { b: 'Gücləndiririk', t: 'Rəqəmlərə baxıb zəif platformanın gücünü yaxşı işləyənə veririk.' }],
    faq: [
      { s: 'Çatbot nə edir?', c: 'Instagram və WhatsApp-da qiymət, ünvan, iş saatı kimi sualları cavablandırır, müraciəti yazır və çətin sualı adamınıza ötürür.' },
      { s: 'Çatbotu öz saytınızda görmək olar?', c: 'Bəli, saytımızda AI çatbotun açıq demosu var. Yazıb necə cavab verdiyini yoxlaya bilərsiniz.' },
      { s: 'CRM də daxildir?', c: 'Xeyr. CRM ayrıca sistemdir. İstəsəniz, müraciətlərin birbaşa CRM-ə düşməsini ayrıca qururuq.' },
    ],
    isler: ['talant-qisa-film', 'vot-kofe-karikatura', 'codementor'], acarSozler: ['tam smm xidməti', 'böyük şirkət üçün smm', 'smm və çatbot', 'marketinq şöbəsi autsors'],
  },
  {
    id: 'sexsi-brend', slug: 'sexsi-brend-paketi',
    title: 'Şəxsi brend paketi: Reels sayını özünüz seçin | VOT Agency',
    description: 'Həkim, ekspert və rəhbər üçün şəxsi brend paketi: Reels, post və story sayını özünüz seçin, qiyməti dərhal görün. Ssenari və çəkiliş bizdən.',
    giris: 'İnsanlar tanıdığı adama müraciət edir. Mövzunu və ssenarini biz hazırlayırıq, siz kamera qarşısında öz işinizdən danışırsınız.',
    uygun: ['Öz adınızla işləyirsiniz: həkim, vəkil, müəllim, məsləhətçi', 'Şirkətin üzü olan rəhbərsiniz', 'Bir mövzunu yaxşı bilirsiniz, amma necə danışacağınızı bilmirsiniz', 'Ayda 1–2 gün çəkilişə vaxt ayıra bilirsiniz'],
    deyil: [{ t: 'Adamı yox, məkanı və ya məhsulu tanıtmaq istəyirsinizsə', bax: 'mehelle' }, { t: 'Əsas məqsəd reklamdan sifarişdirsə', bax: 'prospekt' }],
    deyisir: [{ b: 'Bir mövzu ilə xatırlanırsınız', t: 'Əvvəl mövqeyi yazırıq: insanlar sizi nəyə görə axtarsın.' }, { b: 'Nə deyəcəyinizi bilirsiniz', t: 'Hər video üçün hazır ssenari gəlir, özünüz mövzu axtarmırsınız.' }, { b: 'Kamera rahatlaşır', t: 'Çəkilişdə yanınızda olub cümlə-cümlə yönləndiririk.' }],
    hefte: [{ b: 'Mövqe', t: 'Söhbət edirik: nəyi yaxşı bilirsiniz, sizə kim müraciət etməlidir.' }, { b: 'Ssenari və çəkiliş', t: 'Mətnləri təsdiqləyirsiniz, bir gündə bir neçə video çəkirik.' }, { b: 'Paylaşım başlayır', t: 'Videolar, postlar və story-lər seçdiyiniz sayda çıxır.' }, { b: 'Dinləyirik', t: 'Hansı mövzuya daha çox yazdılar: növbəti ay ondan danışırsınız.' }],
    faq: [
      { s: 'Neçə Reels seçim?', c: 'Başlamaq üçün ayda 8 Reels yaxşıdır: həftədə 2 video çıxır və 2 qısa çəkiliş günü bəs edir. Az vaxtınız varsa, 4-dən başlayın.' },
      { s: 'Kameradan çəkinirəm, alınar?', c: 'Bəli. İlk çəkilişdə qısa cümlələrlə başlayırıq, alınmayanı yenidən çəkirik. Heç nə təsdiqiniz olmadan paylaşılmır.' },
      { s: 'Sayı sonra dəyişmək olar?', c: 'Bəli, hər ay başlamazdan əvvəl sayı artırıb azalda bilərsiniz, qiymət də ona görə dəyişir.' },
    ],
    isler: ['tanitim-2', 'talant-pese-kurslari', 'talant-reqemsal-bacariq', 'tecrube-proqrami'], acarSozler: ['şəxsi brend', 'şəxsi brendinq', 'ekspert üçün smm', 'həkim üçün smm'],
  },
]
