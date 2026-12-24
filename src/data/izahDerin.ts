import type { Rehber } from './rehberler'

// "Bu nə deməkdir?" səhifələrinin ətraflı hissəsi: mərhələlər, müqayisə, yoxlama siyahısı. Uydurma rəqəm və rəy yoxdur.
export interface IzahDerin { bolmeler: Rehber['bolmeler']; faq: Rehber['faq']; bagli: Rehber['bagli'] }

export const izahDerin: Record<string, IzahDerin> = {
  'loqo-ve-brend-dizayni': {
    bolmeler: [
      { h: 'Loqo hansı mərhələlərdən keçir?', siyahi: [
        { b: '1. Sual və cavab', t: 'Kimə satırsınız, rəqibləriniz necə görünür, insanlar sizi görəndə nə hiss etməlidir. Bu cavablar olmadan dizayn zövq mübahisəsinə çevrilir.' },
        { b: '2. Ağ-qara istiqamətlər', t: 'Fərqli ideyalar əvvəl rəngsiz göstərilir. Zəif loqo rənglə yaxşılaşmır, sadəcə gizlənir.' },
        { b: '3. Sınaq', t: 'Seçilən loqo telefon ikonu ölçüsündə, lövhədə, tünd fonda və bir rənglə çapda yoxlanır.' },
        { b: '4. Qayda və fayllar', t: 'Rəng kodları, şrift, boş sahə və yol verilməyən hallar bir sənəddə yığılır.' } ] },
      { h: 'Yalnız loqo, yoxsa brend dizaynı?', cedvel: { bas: ['', 'Yalnız loqo', 'Brend dizaynı'], setir: [
        ['Nə alırsınız', 'İşarə və onun variantları', 'Loqo, rənglər, şrift və tətbiq qaydası'],
        ['Kimə bəs edir', 'Yeni açılan kiçik biznesə', 'Filialı, qablaşdırması və ya reklamı olan biznesə'],
        ['Yeni dizayn lazım olanda', 'Hər dizayner öz üslubunda edir', 'Hamı eyni qaydaya baxır'] ] } },
      { h: 'Loqonu təhvil alanda nəyi yoxlayın?', siyahi: [
        { b: 'Vektor fayl', t: 'SVG və ya PDF olmalıdır. Yalnız PNG və ya JPG alsanız, böyük lövhədə şəkil dağılacaq.' },
        { b: 'Azərbaycan hərfləri', t: 'Seçilən şriftdə ə, ğ, ş və ı düzgün görünməlidir. Bir çox xarici şriftdə ə hərfi yoxdur.' },
        { b: 'İstifadə hüququ', t: 'Loqonun və şriftin kommersiya istifadəsi hüququ yazılı şəkildə sizə keçməlidir.' },
        { b: 'Oxşarlıq', t: 'Əmtəə nişanı kimi qeydiyyat planlaşdırırsınızsa, oxşar nişanı əvvəlcədən yoxlatdırın.' } ] },
    ],
    faq: [
      { s: 'Loqonu AI ilə özüm düzəldə bilərəm?', c: 'İdeya tapmaq üçün olar. Hazır loqo kimi isə risklidir: fayl çox vaxt vektor olmur, hərflər səhv çıxır və oxşarı başqasında ola bilər.' },
      { s: 'Loqo dəyişəndə köhnə müştərilər itir?', c: 'Tanınan element, məsələn rəng və ya işarə saxlanılanda keçid rahat olur. Ona görə əvvəl nəyin tanındığını ayırırıq.' } ],
    bagli: [{ ad: 'UI/UX dizayn', link: '/ui-ux-dizayn' }, { ad: 'Kontent planı', link: '/kontent-plani' }, { ad: 'Veb-sayt hazırlanması', link: '/veb-sayt-hazirlanmasi' }],
  },
  'ui-ux-dizayn': {
    bolmeler: [
      { h: 'UX ilə UI arasında fərq nədir?', cedvel: { bas: ['', 'UX', 'UI'], setir: [
        ['Cavab verdiyi sual', 'Adam istədiyini tapa bilirmi?', 'Ekran aydın və səliqəli görünürmü?'],
        ['Nə ilə işləyir', 'Səhifələrin ardıcıllığı, menyu, addımların sayı', 'Rəng, şrift, düymə, boşluq'],
        ['Səhv olanda', 'Müştəri yarı yolda çıxır', 'Müştəri düyməni görmür və ya sayta inanmır'] ] } },
      { h: 'İş necə gedir?', siyahi: [
        { b: '1. Əsas yol', t: 'Müştərinin ən vacib işi seçilir: sifariş, qəbul və ya zəng. Bütün səhifələr bu işə xidmət edir.' },
        { b: '2. Eskiz', t: 'Rəngsiz sxem üzərində yerləşmə razılaşdırılır. Bu mərhələdə dəyişiklik ucuz və tezdir.' },
        { b: '3. Dizayn', t: 'Əvvəl telefon, sonra kompüter ekranları hazırlanır.' },
        { b: '4. Sınaq', t: 'Saytı görməyən bir neçə adama tapşırıq verilir: "qiyməti tap", "masa tut". Harada dayanırlarsa, ora düzəldilir.' } ] },
      { h: 'Saytınızın dizaynı müştəri itirirmi?', p: ['Telefonunuzu götürün və saytınızı ilk dəfə görən adam kimi bu dörd suala cavab axtarın.'], siyahi: [
        { b: 'İlk ekran', t: 'Beş saniyəyə nə satdığınız aydın olurmu?' },
        { b: 'Əlaqə', t: 'Zəng və ya yazma düyməsi hər ekranda bir toxunuş məsafəsindədirmi?' },
        { b: 'Forma', t: 'Yalnız lazım olan xanalar varmı? Hər artıq xana adamı yorur.' },
        { b: 'Oxunaqlılıq', t: 'Günəş işığında, böyük barmaqla rahat istifadə etmək olurmu?' } ] },
    ],
    faq: [
      { s: 'Dizayn hazır olandan sonra saytı kim yığır?', c: 'Biz yığa bilərik və ya faylları proqramçınıza təhvil veririk. Ölçülər, rənglər və düymələrin davranışı faylda göstərilir.' },
      { s: 'Hazır şablon götürmək olmaz?', c: 'Olar və bəzən bəs edir. Şablon standart sayta uyğundur. Sifariş, qəbul və ya şəxsi kabinet kimi öz addımlarınız varsa, ayrıca dizayn lazım olur.' } ],
    bagli: [{ ad: 'Veb-sayt qiyməti nədən asılıdır?', link: '/veb-sayt-qiymeti-neden-asilidir' }, { ad: 'Veb-sayt hazırlanması', link: '/veb-sayt-hazirlanmasi' }, { ad: 'Loqo və brend dizaynı', link: '/loqo-ve-brend-dizayni' }],
  },
  'kontent-plani': {
    bolmeler: [
      { h: 'Kontent planı necə yığılır?', siyahi: [
        { b: '1. Suallar', t: 'Son bir ayın mesajlarına baxırıq. Müştərinin təkrar verdiyi hər sual bir mövzudur.' },
        { b: '2. Məqsəd', t: 'Hər paylaşımın bir işi olur: tanıtmaq, izah etmək, etibar yaratmaq və ya satmaq.' },
        { b: '3. Format', t: 'Hərəkət göstərmək lazımdırsa Reels, siyahı və müqayisə üçün karusel, gündəlik xəbər üçün story seçilir.' },
        { b: '4. Təsdiq', t: 'Ay başlamazdan əvvəl plan bir cədvəldə göndərilir, siz qeydlərinizi yazırsınız.' } ] },
      { h: 'Hansı mövzu nə iş görür?', cedvel: { bas: ['Mövzu növü', 'Nümunə', 'Nəyə kömək edir'], setir: [
        ['Göstərmək', 'Məhsul necə hazırlanır', 'Yeni adamlar sizi tanıyır'],
        ['İzah etmək', 'Hansı ölçünü seçməli', 'Təkrar suallar azalır'],
        ['Sübut', 'Görülən işin əvvəli və sonu', 'Etibar yaranır'],
        ['Təklif', 'Bu həftə nə var, necə sifariş etməli', 'Müraciət gəlir'] ] } },
      { h: 'Planı işlədən üç qayda', siyahi: [
        { b: 'Hər gün paylaşmaq şərt deyil', t: 'Həftədə üç yaxşı paylaşım, yeddi tələsik paylaşımdan faydalıdır.' },
        { b: 'Boş yer saxlayın', t: 'Planın bir hissəsi gözlənilməz xəbər və müştəri hadisəsi üçün açıq qalmalıdır.' },
        { b: 'Ay sonu baxın', t: 'Baxış sayından əlavə, neçə adamın yazdığına baxın. Mesaj gətirən mövzu növbəti ay təkrarlanır.' } ] },
    ],
    faq: [
      { s: 'Planı özüm tuta bilərəm?', c: 'Bəli. Sadə cədvəl kifayətdir: tarix, mövzu, format, mətn və məsul adam. Çətin olan planı tutmaq yox, hər ay davam etdirməkdir.' },
      { s: 'Bayram günləri planda olmalıdır?', c: 'Yalnız müştərinizə aidiyyəti olanlar. Hər bayrama təbrik şəkli paylaşmaq səhifəni doldurur, amma müraciət gətirmir.' } ],
    bagli: [{ ad: 'SMM paketləri', link: '/smm-xidmeti' }, { ad: 'Video və Reels', link: '/video-cekilis' }, { ad: 'SMM agentliyi necə seçilir?', link: '/bakida-smm-agentliyi-nece-secilir' }],
  },
  'ai-zeng-cavablandirma': {
    bolmeler: [
      { h: 'Zəng gələndə nə baş verir?', siyahi: [
        { b: '1. Salamlama', t: 'Köməkçi biznesin adını deyir və AI olduğunu bildirir.' },
        { b: '2. Anlama', t: 'Danışıq mətnə çevrilir, köməkçi adamın nə istədiyini təyin edir: qəbul, qiymət, ünvan və ya şikayət.' },
        { b: '3. İş', t: 'Cədvəldə boş vaxtı tapır, adı və nömrəni təkrar edib dəqiqləşdirir, qeydiyyatı yazır.' },
        { b: '4. Ötürmə', t: 'Sual qaydadan kənardırsa, zəngi işçiyə verir və ya geri zəng üçün qeyd saxlayır.' } ] },
      { h: 'Zəngi kim cavablandırsın?', cedvel: { bas: ['Vəziyyət', 'AI köməkçi', 'İşçi'], setir: [
        ['İş saatı, ünvan, boş vaxt', 'Uyğundur', 'Vaxtını alır'],
        ['Gecə və bayram zəngləri', 'Uyğundur', 'Çox vaxt cavabsız qalır'],
        ['Şikayət və həssas söhbət', 'İşçiyə ötürür', 'Uyğundur'],
        ['Böyük sifariş, danışıqlar', 'Məlumatı toplayır', 'Uyğundur'] ] } },
      { h: 'Başlamazdan əvvəl nə hazır olmalıdır?', siyahi: [
        { b: 'Sual siyahısı', t: 'Ən çox verilən 20–30 sual və onların düzgün cavabı.' },
        { b: 'Sərhəd', t: 'Köməkçinin heç vaxt deməməli olduğu şeylər. Klinikada bu, diaqnoz və dərman məsləhətidir.' },
        { b: 'Cədvəl', t: 'Boş vaxtlar kağızda yox, sistemdə olmalıdır, əks halda köməkçi onları görə bilməz.' },
        { b: 'Qeyd qaydası', t: 'Zəng yazılırsa, bunu zəng edənə bildirmək və yazını kimin dinlədiyini müəyyən etmək lazımdır.' } ] },
    ],
    faq: [
      { s: 'Səs-küylü yerdən zəng gələndə nə olur?', c: 'Köməkçi başa düşmədiyini təkrar soruşur. İki dəfə alınmasa, zəngi işçiyə verir və ya mesajla davam etməyi təklif edir.' },
      { s: 'Mövcud nömrəmiz qalır?', c: 'Çox vaxt bəli, zənglər yönləndirmə ilə köməkçiyə ötürülür. Bu, operatorunuzdan və telefon sisteminizdən asılıdır, əvvəlcədən yoxlayırıq.' } ],
    bagli: [{ ad: 'AI avtomatlaşdırma', link: '/ai-avtomatlasdirma' }, { ad: 'Klinika üçün CRM', link: '/klinika-ucun-crm' }, { ad: 'Onlayn rezervasiya sistemi', link: '/rezervasiya-sistemi' }],
  },
  'ferdi-ai-proqram': {
    bolmeler: [
      { h: 'Hazır proqram, yoxsa fərdi?', cedvel: { bas: ['', 'Hazır proqram', 'Fərdi proqram'], setir: [
        ['Başlamaq', 'Tez', 'Əvvəl təhlil və sınaq lazımdır'],
        ['İşinizə uyğunluq', 'Siz proqrama uyğunlaşırsınız', 'Proqram sizin addımlara uyğun yığılır'],
        ['Xərc forması', 'Adətən aylıq abunə', 'Qurulma və dəstək'],
        ['Nə vaxt seçilir', 'İşiniz standartdırsa', 'Hazır proqramda olmayan addım varsa'] ] } },
      { h: 'AI hansı işdə həqiqətən kömək edir?', siyahi: [
        { b: 'Sənəd oxumaq', t: 'Qaimə, müqavilə və ərizədən lazım olan sahələri çıxarıb cədvələ yazmaq.' },
        { b: 'Saymaq və görmək', t: 'Kamera görüntüsündə məhsul, maşın və ya boş yer saymaq.' },
        { b: 'Daxili sual-cavab', t: 'İşçinin sualına şirkətin öz sənədlərindən cavab tapmaq.' },
        { b: 'Çeşidləmək', t: 'Gələn mesaj və müraciətləri mövzuya görə bölüb uyğun şöbəyə göndərmək.' } ] },
      { h: 'Nə vaxt AI lazım deyil?', p: ['Qayda sadədirsə, adi proqram daha ucuz və daha etibarlıdır. Məsələn, "qalıq 10-dan az olanda xəbər ver" üçün AI lazım deyil. Biz əvvəl bunu yoxlayırıq və artıqdırsa, açıq deyirik.'] },
      { h: 'Sınaq mərhələsində nə ölçülür?', siyahi: [
        { b: 'Düzgünlük', t: 'Sizin real sənədlərinizin bir hissəsində AI-nin cavabı işçinin cavabı ilə tutuşdurulur.' },
        { b: 'Vaxt', t: 'İş əvvəl neçə dəqiqə çəkirdi, indi neçə dəqiqə çəkir.' },
        { b: 'Səhvin qiyməti', t: 'Səhv olanda nə baş verir? Risk böyükdürsə, son təsdiq insanda qalır.' } ] },
    ],
    faq: [
      { s: 'Proqramın kodu kimə məxsus olur?', c: 'Bunu müqavilədə yazırıq. Sifariş verməzdən əvvəl hər kəsdən soruşun: kod, məlumat və hesablar kimin adınadır.' },
      { s: 'İnternet olmadan işləyər?', c: 'Bəzi işlər öz serverinizdə qurula bilər. Bu, işin ağırlığından asılıdır, təhlil mərhələsində dəqiqləşir.' } ],
    bagli: [{ ad: 'AI avtomatlaşdırma', link: '/ai-avtomatlasdirma' }, { ad: 'Sistem inteqrasiyası', link: '/sistem-inteqrasiyasi' }, { ad: 'Zavod üçün ERP', link: '/zavod-ucun-erp' }],
  },
  'sistem-inteqrasiyasi': {
    bolmeler: [
      { h: 'Proqramlar hansı yollarla birləşir?', cedvel: { bas: ['Yol', 'Necə işləyir', 'Nə vaxt uyğundur'], setir: [
        ['API', 'Proqramlar bir-birinə birbaşa sorğu göndərir', 'Hər iki proqram buna icazə verirsə'],
        ['Webhook', 'Hadisə olan kimi xəbər gedir', 'Sifariş və ödəniş kimi ani işlər üçün'],
        ['Fayl mübadiləsi', 'Cədvəl müəyyən saatda ötürülür', 'Köhnə proqramın başqa yolu yoxdursa'],
        ['Aralıq alət', 'n8n və ya Make kimi alət proqramları bağlayır', 'Bir neçə sadə proqram üçün'] ] } },
      { h: 'Ən çox birləşdirilən işlər', siyahi: [
        { b: 'Sayt və anbar', t: 'Məhsul bitəndə saytda da "yoxdur" yazılır, olmayan mal satılmır.' },
        { b: 'WhatsApp və CRM', t: 'Hər yazışma müştərinin kartında qalır, işçi dəyişəndə tarixçə itmir.' },
        { b: 'Satış və mühasibatlıq', t: 'Satılan mal ikinci dəfə əl ilə yazılmır.' },
        { b: 'Forma və reklam', t: 'Müraciətin hansı reklamdan gəldiyi görünür.' } ] },
      { h: 'Başlamazdan əvvəl beş sual', siyahi: [
        { b: 'Hansı proqramda düz məlumat var?', t: 'İki yerdə fərqli qiymət varsa, hansının əsas olduğu seçilməlidir.' },
        { b: 'Proqramın API-si varmı?', t: 'Bunu proqramı satan şirkətdən yazılı soruşun, bəzən ayrıca haqq tələb olunur.' },
        { b: 'Hansı istiqamətdə?', t: 'Məlumat bir tərəfə, yoxsa hər iki tərəfə getməlidir?' },
        { b: 'Bağlantı kəsilsə?', t: 'Məlumat gözləyib sonra getməlidir, itməməlidir.' },
        { b: 'Kimin girişi var?', t: 'Hər bağlantı üçün ayrıca açar olmalıdır ki, işçi gedəndə hamısını dəyişmək lazım gəlməsin.' } ] },
    ],
    faq: [
      { s: 'İnteqrasiya nə qədər vaxt aparır?', c: 'Proqramların API-si hazırdırsa, qısa çəkir. Köhnə proqramda sənəd yoxdursa, əvvəl araşdırma lazımdır. Ona görə müddəti proqramlara baxandan sonra yazırıq.' },
      { s: 'Proqramlardan biri yenilənəndə bağlantı pozulur?', c: 'Bəzən olur. Buna görə xəta xəbəri qurulur və dəstəkdə kimin cavabdeh olduğu əvvəlcədən yazılır.' } ],
    bagli: [{ ad: 'n8n avtomatlaşdırma', link: '/n8n-avtomatlasdirma' }, { ad: 'ERP sistemi', link: '/erp-sistemi' }, { ad: 'CRM, ERP və anbar fərqi', link: '/crm-erp-anbar-ferqi' }],
  },
  'n8n-avtomatlasdirma': {
    bolmeler: [
      { h: 'n8n, Make və Zapier: hansını seçməli?', cedvel: { bas: ['', 'n8n', 'Make', 'Zapier'], setir: [
        ['Harada işləyir', 'Buludda və ya öz serverinizdə', 'Buludda', 'Buludda'],
        ['Kimə uyğundur', 'Məlumatı özündə saxlamaq istəyənə', 'Vizual quruluş sevənə', 'Tez və sadə bağlantı istəyənə'],
        ['Texniki bilik', 'Server üçün mütəxəssis lazımdır', 'Orta', 'Az'] ] } },
      { h: 'İlk hansı işi avtomatlaşdırmalı?', siyahi: [
        { b: 'Yeni müraciət', t: 'Formadan gələn müraciət cədvələ yazılır, menecerin Telegram-ına xəbər gedir.' },
        { b: 'Cavabsız qalan müştəri', t: 'Müəyyən vaxt keçib cavab verilməyibsə, xatırlatma gəlir.' },
        { b: 'Gündəlik hesabat', t: 'Axşam satış və müraciət sayı bir mesajda gəlir.' },
        { b: 'Rəy istəmək', t: 'Xidmətdən bir gün sonra müştəriyə qısa mesaj gedir.' } ] },
      { h: 'Yaxşı axının dörd əlaməti', siyahi: [
        { b: 'Adı aydındır', t: 'Bir il sonra açan adam nə etdiyini başa düşür.' },
        { b: 'Xəta xəbər verir', t: 'Axın dayananda sakit qalmır, məsul adama yazır.' },
        { b: 'Təkrar etmir', t: 'Eyni sifariş iki dəfə gələndə ikinci dəfə yazılmır.' },
        { b: 'Açarlar qorunur', t: 'Parollar mətnin içində yox, alətin qorunan bölməsində saxlanır.' } ] },
    ],
    faq: [
      { s: 'n8n pulsuzdur?', c: 'Öz serverinizdə qurulan variantı şirkət daxilində pulsuz istifadə etmək olur, server xərci qalır. Bulud variantı abunə ilədir. Şərtlər dəyişə bilər, qurmazdan əvvəl rəsmi səhifəyə baxırıq.' },
      { s: 'Axın dayansa, məlumat itir?', c: 'Düzgün qurulanda itmir: uğursuz addım qeyd olunur və yenidən işə salına bilir.' } ],
    bagli: [{ ad: 'Sistem inteqrasiyası', link: '/sistem-inteqrasiyasi' }, { ad: 'AI avtomatlaşdırma', link: '/ai-avtomatlasdirma' }, { ad: 'WhatsApp tətbiqi, yoxsa API?', link: '/whatsapp-business-tetbiqi-yoxsa-api' }],
  },
  'b2a-xidmeti': {
    bolmeler: [
      { h: 'AI köməkçisi biznesinizi necə görür?', p: ['AI köməkçisi saytınıza insan kimi baxmır. O, mətni oxuyur: nə satırsınız, haradasınız, neçəyədir, bu gün açıqsınızmı. Bu məlumat şəklin içindədirsə və ya yalnız zənglə deyilirsə, köməkçi başqa biznesi göstərir.'] },
      { h: 'SEO ilə B2A-nın fərqi', cedvel: { bas: ['', 'SEO', 'B2A'], setir: [
        ['Kim axtarır', 'İnsan Google-da', 'AI köməkçisi insanın adından'],
        ['Nəticə', 'Linklər siyahısı', 'Bir neçə tövsiyə və ya hazır iş'],
        ['Nə vacibdir', 'Səhifə, sürət, mövzu', 'Açıq fakt, aydın qiymət, işləyən forma'],
        ['Ortaq təməl', 'İndekslənən sayt', 'Eyni indekslənən sayt'] ] } },
      { h: 'Biznesiniz hazırdırmı? Özünüz yoxlayın', siyahi: [
        { b: 'Qiymət', t: 'Heç olmasa əsas xidmətlərin qiyməti və ya necə hesablandığı mətnlə yazılıbmı?' },
        { b: 'Saat və ünvan', t: 'Saytda, Google xəritədə və Instagram-da eynidirmi?' },
        { b: 'Suallar', t: 'Müştərinin zənglə soruşduğu suallar saytda cavablanıbmı?' },
        { b: 'Botlara icazə', t: 'robots.txt və qoruma sistemi AI axtarış botlarını bağlamırmı?' },
        { b: 'Sınaq', t: 'ChatGPT-yə adınızı yazıb nə bildiyini soruşun. Səhv varsa, mənbəsini tapıb düzəltmək lazımdır.' } ] },
    ],
    faq: [
      { s: 'AI mənim üçün artıq sifariş verir?', c: 'Bəzi köməkçilər saytda addım ata bilir, amma bu hələ yeni sahədir. Bu gün əsas fayda köməkçinin sizi düzgün tapması və təsvir etməsidir.' },
      { s: 'llms.txt faylı kifayətdir?', c: 'Xeyr. Google bu faylı nəzərə almadığını yazır. Fayl köməkçi ola bilər, amma əsas iş saytdakı açıq və düzgün məlumatdır.' } ],
    bagli: [{ ad: 'ChatGPT və Google AI-də necə çıxmalı?', link: '/chatgpt-ve-google-ai-cavablarinda-cixmaq' }, { ad: 'SEO xidməti', link: '/seo-xidmeti' }, { ad: 'Veb-sayt hazırlanması', link: '/veb-sayt-hazirlanmasi' }],
  },
}
