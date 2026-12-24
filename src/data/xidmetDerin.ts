import type { Rehber } from './rehberler'

// Xidmət səhifələrinin ətraflı hissəsi (Search Console: "erp" və "target reklam" birinci səhifəyə yaxındır). Uydurma rəqəm yoxdur.
export const xidmetDerin: Record<string, Rehber['bolmeler']> = {
  "erp-sistemi": [
    {
      "h": "ERP nədir, sadə dillə?",
      "p": [
        "ERP elə bir proqramdır ki, şirkətin hər şöbəsi eyni məlumatla işləyir. Satıcı qaiməni yazanda anbardar qalığın azaldığını, mühasib isə ödənişi həmin an görür. Heç kim eyni rəqəmi ikinci dəfə yazmır.",
        "Adı ingiliscə Enterprise Resource Planning sözlərindən gəlir, yəni müəssisənin ehtiyatlarının planlanması: pul, mal, avadanlıq və insanların vaxtı."
      ]
    },
    {
      "h": "Bir sifariş ERP-də hansı yolu keçir?",
      "siyahi": [
        {
          "b": "1. Satış",
          "t": "Menecer müştərini və malı seçir. Sistem qalığı və müştərinin borcunu elə həmin ekranda göstərir."
        },
        {
          "b": "2. Anbar",
          "t": "Anbardara yığım siyahısı düşür. Mal çıxanda qalıq özü azalır, limitdən aşağı düşən mal üçün xəbərdarlıq gəlir."
        },
        {
          "b": "3. İstehsal və ya təchizat",
          "t": "Mal çatmırsa, istehsal tapşırığı və ya alış sorğusu yaranır."
        },
        {
          "b": "4. Maliyyə",
          "t": "Qaimə və ödəniş mühasibin panelinə düşür, borc qalığı yenilənir."
        },
        {
          "b": "5. Rəhbər",
          "t": "Gün sonunda satış, qalıq və borc bir ekranda görünür, şöbələrdən ayrıca hesabat yığmaq lazım olmur."
        }
      ]
    },
    {
      "h": "Excel, anbar proqramı, CRM və ERP: hansı nə vaxt?",
      "cedvel": {
        "bas": [
          "",
          "Nəyi həll edir",
          "Nə vaxt bəs edir"
        ],
        "setir": [
          [
            "Excel",
            "Sadə siyahı və hesablama",
            "Bir-iki nəfər işləyirsə və mal çeşidi azdırsa"
          ],
          [
            "Anbar proqramı",
            "Mal girişi, çıxışı və qalığı",
            "Əsas problem qalığın düz çıxmamasıdırsa"
          ],
          [
            "CRM",
            "Müraciət, danışıq və satış",
            "Müştəri itirsə, anbar isə sadədirsə"
          ],
          [
            "ERP",
            "Bütün şöbələrin birgə işi",
            "Satış, anbar və maliyyə bir-birindən xəbərsizdirsə"
          ]
        ]
      }
    },
    {
      "h": "ERP proqramı seçəndə nəyi soruşun?",
      "siyahi": [
        {
          "b": "Məlumat kimdə qalır?",
          "t": "Müqavilədə bazanın sizə məxsus olduğu və istədiyiniz vaxt çıxarıla bildiyi yazılmalıdır."
        },
        {
          "b": "Hansı şöbədən başlayırıq?",
          "t": "Hər şeyi bir gündə keçirmək vəd edilirsə, ehtiyatlı olun. Bir şöbə oturandan sonra növbəti qoşulmalıdır."
        },
        {
          "b": "Kim nəyi görür?",
          "t": "Hər işçinin icazəsi ayrıca qurulmalıdır: satıcı mənfəəti, anbardar maaşı görməməlidir."
        },
        {
          "b": "Dəyişiklik necə edilir?",
          "t": "Yeni hesabat və ya sahə lazım olanda kim edəcək və bu necə hesablanacaq, əvvəlcədən yazılsın."
        }
      ]
    }
  ],
  "reklam-xidmeti": [
    {
      "h": "Target reklam nədir?",
      "p": [
        "Target reklam Instagram, Facebook və Google-da yalnız seçdiyiniz insanlara göstərilən ödənişli reklamdır. Şəhəri, yaşı, marağı və ya axtarılan sözü siz müəyyən edirsiniz, qalan insanlara pul xərclənmir.",
        "Küçədəki lövhəni hamı görür. Target reklamı isə məsələn yalnız Bakıda yaşayan və toy hazırlığı ilə maraqlanan insan görür."
      ]
    },
    {
      "h": "Instagram, Facebook, yoxsa Google?",
      "cedvel": {
        "bas": [
          "",
          "İnsan nə edir",
          "Kimə uyğundur"
        ],
        "setir": [
          [
            "Instagram",
            "Lentə baxır, sizi axtarmır",
            "Gözlə seçilən məhsul və xidmət: geyim, yemək, gözəllik, dekor"
          ],
          [
            "Facebook",
            "Xəbər və qrupları oxuyur",
            "Yaşı bir az böyük auditoriya, ailə və ev üçün xidmətlər"
          ],
          [
            "Google",
            "Özü axtarır: \"sayt hazırlanması\", \"diş həkimi\"",
            "Təcili və ya konkret ehtiyac olan xidmətlər"
          ]
        ]
      }
    },
    {
      "h": "Target reklam necə qurulur?",
      "siyahi": [
        {
          "b": "1. Məqsəd",
          "t": "Əvvəl nə istədiyiniz seçilir: mesaj, zəng, sifariş və ya sayta keçid. Məqsəd səhv seçilsə, baxış çox, müştəri az olur."
        },
        {
          "b": "2. Auditoriya",
          "t": "Şəhər, yaş və maraq seçilir. Çox dar auditoriya reklamı bahalaşdırır, çox geniş auditoriya isə büdcəni dağıdır."
        },
        {
          "b": "3. Video və mətn",
          "t": "Eyni təklif üçün bir neçə fərqli video və ya şəkil hazırlanır, çünki hansının işləyəcəyini əvvəlcədən dəqiq bilmək olmur."
        },
        {
          "b": "4. Sınaq",
          "t": "Kiçik büdcə ilə başlanır. Zəif variant dayandırılır, pul yaxşı işləyənə keçir."
        },
        {
          "b": "5. Cavab",
          "t": "Reklam müştərini gətirir, satışı isə cavab edir. Mesaja gec cavab verilirsə, reklam pulu boşa gedir."
        }
      ]
    },
    {
      "h": "Reklam pulu niyə boşa gedir?",
      "siyahi": [
        {
          "b": "Yalnız \"boost\" basılır",
          "t": "Bu düymə bəyənmə gətirə bilər, amma müştəri üçün ayrıca kampaniya lazımdır."
        },
        {
          "b": "Səhifə hazır deyil",
          "t": "Qiymət, ünvan və ya iş nümunəsi yoxdursa, reklamdan gələn adam yazmadan çıxır."
        },
        {
          "b": "Nəticə ölçülmür",
          "t": "Baxış sayı satış demək deyil. Bir müraciətin neçəyə başa gəldiyinə baxmaq lazımdır."
        },
        {
          "b": "Tez-tez dəyişilir",
          "t": "Reklam hər gün dəyişdirilsə, sistem öyrənməyə vaxt tapmır. Sınaq üçün bir neçə gün vermək lazımdır."
        }
      ]
    }
  ]
}
