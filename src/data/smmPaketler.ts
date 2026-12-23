// SMM paketləri. Qiyməti yalnız Tamerlan təyin edir: bütün qiymətlər yazılmayınca bölmə saytda görünmür
// (qaralama və qiymət paneli: npx vite build -c paket-alet/vite.config.ts).
export interface SmmPaket {
  id: string
  yol: string // ətraflı səhifə
  ad: string
  kime: string
  soz: string
  fiqur: string // public/seher/r/<ad>.webp
  reels: number
  post: number
  story: number
  platforma: string
  say: number // neçə platforma
  cekilis: string
  daxildir: string[]
}

export const smmPaketler: SmmPaket[] = [
  {
    id: 'mehelle', yol: '/smm-paketi-mehelle', ad: 'Məhəllə', kime: 'Yeni açılan və kiçik biznes', soz: 'Səhifəniz səliqəyə düşür və hər həftə işləyir.', fiqur: 'p-xoruz',
    reels: 4, post: 8, story: 8, platforma: 'Instagram', say: 1, cekilis: '1 çəkiliş günü',
    daxildir: ['Səhifənin analizi və aylıq kontent planı', 'Ssenari, çəkiliş, montaj və altyazı', 'Bio, kapaklar və vahid dizayn', 'Paylaşım və aylıq hesabat'],
  },
  {
    id: 'prospekt', yol: '/smm-paketi-prospekt', ad: 'Prospekt', kime: 'Mesaj və sifariş istəyən biznes', soz: 'Kontentin üstünə reklam gəlir: məqsəd mesaj və sifarişdir.', fiqur: 'p-dovsan',
    reels: 8, post: 12, story: 16, platforma: 'Instagram, Facebook və TikTok', say: 3, cekilis: '2 çəkiliş günü',
    daxildir: ['Məhəllə paketində olan hər şey', 'Instagram və Facebook reklamının qurulması və idarəsi', 'Reklam üçün 2 fərqli video variantı', 'Şərhlərə cavab', 'Hər iki həftədən bir hesabat'],
  },
  {
    id: 'seher', yol: '/smm-paketi-seher', ad: 'Şəhər', kime: 'Filialı və ya satış komandası olan şirkət', soz: 'Hər gün görünürsünüz, reklama hər həftə baxırıq.', fiqur: 'p-beber',
    reels: 12, post: 16, story: 30, platforma: 'Instagram, Facebook, TikTok və LinkedIn', say: 4, cekilis: '3 çəkiliş günü',
    daxildir: ['Prospekt paketində olan hər şey', 'Ayda 1 animasiyalı video', 'Saytınıza və səhifənizə baxanlara təkrar reklam', 'Həftəlik hesabat və aylıq görüş'],
  },
  {
    id: 'paytaxt', yol: '/smm-paketi-paytaxt', ad: 'Paytaxt', kime: 'Böyük şirkət və tanınmış brend', soz: 'Beş platformada hər gün varsınız, mesajlara isə çatbot cavab verir.', fiqur: 'p-at',
    reels: 16, post: 24, story: 30, platforma: 'Instagram, Facebook, TikTok, LinkedIn və YouTube', say: 5, cekilis: '4 çəkiliş günü',
    daxildir: ['Şəhər paketində olan hər şey', 'Ayda 2 film üslublu və 2 animasiyalı video', 'Instagram və WhatsApp üçün AI çatbot', 'Hər həftə görüş'],
  },
]

export const sexsiBrend: SmmPaket = {
  id: 'sexsi-brend', yol: '/sexsi-brend-paketi', ad: 'Şəxsi brend', kime: 'Həkim, ekspert, təlimçi və şirkət rəhbəri', soz: 'Burada səhifə yox, siz tanınırsınız. Mövzunu və ssenarini biz hazırlayırıq, siz öz işinizdən danışırsınız.', fiqur: 'p-bayqus',
  reels: 8, post: 8, story: 12, platforma: 'Instagram və TikTok', say: 2, cekilis: '2 çəkiliş günü',
  daxildir: ['Mövqe: hansı mövzuda xatırlanacağınız', 'Hər video üçün hazır ssenari', 'Kamera qarşısında yönləndirmə', 'Profilin müraciətə hazırlanması'],
}

// Qurucunun hissələri: hər seçim şəhərdə pəncərə yandırır, personaj gətirir
export const videolar = [
  { id: 'danisiq', ad: 'Danışıq videosu', t: 'Siz və ya komandanız kameraya danışır' },
  { id: 'mehsul', ad: 'Məhsul və proses', t: 'Məhsul necə hazırlanır, necə işləyir' },
  { id: 'film', ad: 'Film üslublu video', t: 'Məkanı və brendi kino kimi göstərir' },
  { id: 'animasiya', ad: 'Animasiya', t: 'Çəkilişsiz, hərəkətli qrafika' },
]
export const platformalar = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube']
export const elaveler = [
  { id: 'reklam', ad: 'Reklamın idarəsi', t: 'Instagram və Facebook reklamını qururuq, büdcəsini siz ödəyirsiniz' },
  { id: 'cavab', ad: 'Şərhlərə cavab', t: 'Şərhlər cavabsız qalmır' },
  { id: 'catbot', ad: 'AI çatbot', t: 'Instagram və WhatsApp mesajlarına gecə də cavab verir' },
]

// Bütün paketlər və qurucu üçün eynidir
export const DAXIL = ['Ssenari və kontent planı', 'Çəkiliş və montaj', 'Post və story dizaynı', 'Paylaşım və aylıq hesabat']
export const DAXIL_DEYIL = ['Model haqqı: videoda model lazımdırsa, ayrıca razılaşdırılır', 'Reklam büdcəsi: birbaşa Instagram və Facebook-a siz ödəyirsiniz']

// ₼, Bakı üçün. Paket qiymətlərini Tamerlan yazıb (24.12.2026), hisse qiymətləri ona uyğunlaşdırılıb. null = hələ yazılmayıb. hisse: bir ədədin qiyməti (story bir ədəd, platforma birincidən sonra hər biri, əlavələr aylıq)
export interface Qiymetler { paket: Record<string, number | null>; hisse: Record<string, number | null>; endirim: Record<'3' | '6', number | null> }
export const qiymetler: Qiymetler = {
  paket: { mehelle: 800, prospekt: 1800, seher: 2800, paytaxt: 4800, 'sexsi-brend': null },
  hisse: { danisiq: 140, mehsul: 140, film: 300, animasiya: 250, post: 40, story: 10, platforma: 40, reklam: 250, cavab: 100, catbot: 300 },
  endirim: { 3: null, 6: null }, // faiz; boşdursa müddət seçimi görünmür
}
export const tamdir = (q: Qiymetler) => [...smmPaketler.map((p) => q.paket[p.id]), ...Object.values(q.hisse)].every((x) => x !== null) // şəxsi brendin qiyməti yazılmayanda «Qiyməti soruşun» görünür

// Paketin video tərkibi (qurucu və ətraflı səhifə üçün)
export const videoTerkibi = (p: SmmPaket) => {
  const animasiya = { seher: 1, paytaxt: 2 }[p.id] ?? 0, film = p.id === 'paytaxt' ? 2 : 0, danisiq = p.id === 'sexsi-brend' ? p.reels : Math.ceil((p.reels - animasiya - film) / 2)
  return { danisiq, mehsul: p.reels - animasiya - film - danisiq, film, animasiya } as Record<string, number>
}
// Şəxsi brend: sayları müştəri seçir, qiymət bir ədədin qiymətindən yığılır
export type Sechim = { reels: number; post: number; story: number }
export const SEXSI_HEDD: Record<keyof Sechim, [number, number, number]> = { reels: [2, 16, 1], post: [0, 20, 1], story: [0, 30, 2] }
export const sexsiQiymet = (s: Sechim, q: Qiymetler = qiymetler) => {
  const h = q.hisse
  return h.danisiq === null || h.post === null || h.story === null || h.platforma === null ? null : h.danisiq * s.reels + h.post * s.post + h.story * s.story + h.platforma * (sexsiBrend.say - 1)
}
// 28 günə bərabər payla: əvvəl Reels, sonra boş günlərə post, artıq qalan post Reels gününə düşür
export const ayDuzulusu = (reels: number, post: number) => {
  const g: string[] = Array(28).fill('')
  for (let i = 0; i < reels; i++) g[Math.floor((i * 28) / reels)] = 'r'
  const bos = g.flatMap((x, i) => (x ? [] : [i])), dolu = g.flatMap((x, i) => (x ? [i] : [])), tek = Math.min(post, bos.length), qos = Math.min(post - tek, dolu.length)
  for (let i = 0; i < tek; i++) g[bos[Math.floor((i * bos.length) / tek)]] = 'p'
  for (let i = 0; i < qos; i++) g[dolu[Math.floor((i * dolu.length) / qos)]] = 'rp'
  return g
}
