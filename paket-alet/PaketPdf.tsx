import { Loqo } from '../src/components/yeni/Loqo'
import { waLink } from '../src/data/vot'
import { smmPaketler, sexsiBrend, qiymetler, DAXIL_DEYIL } from '../src/data/smmPaketler'

// Hər paketin 2 səhifəlik PDF-i. scripts/paket-pdf.mjs bu səhifəni çap edir.
const pul = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
const RENG: Record<string, [string, string]> = { mehelle: ['#F7C948', '#17132A'], prospekt: ['#5B2EE5', '#FFFFFF'], seher: ['#17132A', '#FFFFFF'], paytaxt: ['#4FD8E0', '#17132A'], 'sexsi-brend': ['#7A1F35', '#FFFFFF'] }
export default function PaketPdf({ id }: { id: string }) {
  const p = [...smmPaketler, sexsiBrend].find((x) => x.id === id)!, q = qiymetler.paket[id], [fon, yazi] = RENG[id]
  const var_ = id !== 'mehelle' && id !== 'sexsi-brend'
  // 28 günə bərabər payla: əvvəl Reels, sonra boş günlərə post
  const gun: string[] = Array(28).fill('')
  for (let i = 0; i < p.reels; i++) gun[Math.floor((i * 28) / p.reels)] = 'Reels'
  const bos = gun.map((g, i) => (g ? -1 : i)).filter((i) => i >= 0)
  const tek = Math.min(p.post, bos.length), qos = p.post - tek, r = gun.map((g, i) => (g ? i : -1)).filter((i) => i >= 0)
  for (let i = 0; i < tek; i++) gun[bos[Math.floor((i * bos.length) / tek)]] = 'Post'
  for (let i = 0; i < qos; i++) gun[r[Math.floor((i * r.length) / qos)]] = 'Reels və post'
  const hefte = ['Görüş, səhifənin analizi, kontent planı', 'Çəkiliş, montaj və dizayn', var_ ? 'Paylaşım və reklam başlayır' : 'Paylaşım başlayır', 'Hesabat və növbəti ayın planı']
  const qiy = <b>{q === null ? 'Qiyməti soruşun' : `${pul(q)} ₼`}</b>
  return (
    <div className="vy p">
      <section className="p-1" style={{ background: fon, color: yazi }}>
        <header><Loqo acik={yazi === '#FFFFFF'} /><span>SMM paketi</span></header>
        <h1>{p.ad}</h1><p className="p-soz">{p.soz}</p>
        <img src={`/seher/r/${p.fiqur}.webp`} alt="" />
        <dl><div><dd>{p.reels}</dd><dt>Reels</dt></div><div><dd>{p.post}</dd><dt>post</dt></div><div><dd>{p.story}</dd><dt>story</dt></div><div className="p-q"><dd>{qiy}</dd><dt>{q === null ? '' : 'ayda'}</dt></div></dl>
      </section>
      <section className="p-2">
        <div className="p-iki"><div><h2>Paketə nə daxildir</h2><ul>{[p.cekilis, p.platforma, ...p.daxildir].map((d) => <li key={d}>{d}</li>)}</ul></div>
          <div><h2>İlk ay</h2><ol>{hefte.map((h, i) => <li key={h}><b>{['1-ci', '2-ci', '3-cü', '4-cü'][i]} həftə</b>{h}</li>)}</ol></div></div>
        <h2>Adi bir ayınız belə görünür</h2>
        <div className="p-ay">{gun.map((g, i) => <span key={i} data-g={g}><i>{i + 1}</i>{g}</span>)}</div>
        <p className="p-qeyd">Nümunə düzülüşdür, dəqiq günləri kontent planında birlikdə seçirik. Bunlardan əlavə ayda {p.story} story çıxır.</p>
        <div className="p-iki p-son"><div><h2>Sizdən nə lazımdır</h2><ul><li>Çəkiliş üçün məkan və vaxt</li><li>Səhifəyə giriş icazəsi, parol lazım deyil</li><li>Kontent planına bir dəfə təsdiq</li></ul></div>
          <div><h2>Qiymətə daxil olmayan</h2><ul>{DAXIL_DEYIL.map((d) => <li key={d}>{d}</li>)}</ul></div></div>
        <footer><div><b>070 544 80 01</b><span>zəng və WhatsApp</span></div><div><a href={waLink(`Salam, VOT! "${p.ad}" SMM paketi haqqında danışmaq istəyirəm.`)}>WhatsApp-da yazın</a><span>www.votagency.info.az</span></div><div className="p-fq">{qiy}<span>{q === null ? 'hər ekspert üçün fərdi' : 'ayda, Bakı üçün. Rayonlar üçün fərqlidir'}</span></div></footer>
      </section>
    </div>
  )
}
