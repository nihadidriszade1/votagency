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
