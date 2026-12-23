// SMM paketləri. Qiyməti yalnız Tamerlan təyin edir: bütün qiymətlər yazılmayınca bölmə saytda görünmür
// (qaralama baxışı: VITE_ONBAXIS=1 npm run build).
export interface SmmPaket {
  id: string
  ad: string
  kime: string
  soz: string
  fiqur: string // public/seher/r/<ad>.webp
  qiymet: number | null // ₼, aylıq
  reels: number
  post: number
  story: number
  platforma: string
  cekilis: string
  daxildir: string[]
}

export const smmPaketler: SmmPaket[] = [
  {
    id: 'mehelle', ad: 'Məhəllə', kime: 'Yeni açılan və kiçik biznes', soz: 'Səhifəniz səliqəyə düşür və hər həftə işləyir.', fiqur: 'p-xoruz', qiymet: null,
    reels: 4, post: 8, story: 8, platforma: 'Instagram', cekilis: '1 çəkiliş günü',
    daxildir: ['Səhifənin analizi və aylıq kontent planı', 'Ssenari, çəkiliş, montaj və altyazı', 'Bio, kapaklar və vahid dizayn', 'Paylaşım və aylıq hesabat'],
  },
  {
    id: 'rayon', ad: 'Rayon', kime: 'Mesaj və sifariş istəyən biznes', soz: 'Kontentin üstünə reklam gəlir: məqsəd mesaj və sifarişdir.', fiqur: 'p-dovsan', qiymet: null,
    reels: 8, post: 12, story: 16, platforma: 'Instagram, Facebook və TikTok', cekilis: '2 çəkiliş günü',
    daxildir: ['Məhəllə paketində olan hər şey', 'Instagram və Facebook reklamının qurulması və idarəsi', 'Reklam üçün 2 fərqli video variantı', 'Şərhlərə cavab', 'Hər iki həftədən bir hesabat'],
  },
  {
    id: 'seher', ad: 'Şəhər', kime: 'Filialı və ya satış komandası olan şirkət', soz: 'Hər gün görünürsünüz, reklama hər həftə baxırıq.', fiqur: 'p-beber', qiymet: null,
    reels: 12, post: 16, story: 30, platforma: 'Instagram, Facebook, TikTok və LinkedIn', cekilis: '3 çəkiliş günü',
    daxildir: ['Rayon paketində olan hər şey', 'Videolarda peşəkar aparıcı', 'Ayda 1 animasiyalı video', 'Saytınıza və səhifənizə baxanlara təkrar reklam', 'Həftəlik hesabat və aylıq görüş'],
  },
]

export const sexsiBrend: SmmPaket = {
  id: 'sexsi-brend', ad: 'Şəxsi brend', kime: 'Həkim, ekspert, təlimçi və şirkət rəhbəri', soz: 'Burada səhifə yox, siz tanınırsınız. Mövzunu və ssenarini biz hazırlayırıq, siz öz işinizdən danışırsınız.', fiqur: 'p-bayqus', qiymet: null,
  reels: 8, post: 8, story: 12, platforma: 'Instagram və TikTok', cekilis: '2 çəkiliş günü',
  daxildir: ['Mövqe: hansı mövzuda xatırlanacağınız', 'Hər video üçün hazır ssenari', 'Kamera qarşısında yönləndirmə', 'Profilin müraciətə hazırlanması'],
}
