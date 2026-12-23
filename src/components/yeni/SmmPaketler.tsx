import { Fiqur } from './Fiqur'
import { waLink } from '../../data/vot'
import { smmPaketler, sexsiBrend, type SmmPaket } from '../../data/smmPaketler'

const hamisi = [...smmPaketler, sexsiBrend]
const ONBAXIS = import.meta.env.VITE_ONBAXIS === '1'
// eslint-disable-next-line react-refresh/only-export-components
export const PAKET_GORUNUR = ONBAXIS || hamisi.every((p) => p.qiymet !== null)
const pul = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
const wa = (p: SmmPaket) => waLink(`Salam, VOT! "${p.ad}" SMM paketi haqqında danışmaq istəyirəm.`)

function Qiymet({ p }: { p: SmmPaket }) {
  return <p className="v-pk-q">{p.qiymet !== null ? <b>{pul(p.qiymet)} ₼</b> : <b className="v-pk-bos">Qiymət</b>}<span>/ ay</span></p>
}
function Say({ p }: { p: SmmPaket }) {
  return <dl className="v-pk-say"><div><dt>Reels</dt><dd>{p.reels}</dd></div><div><dt>post</dt><dd>{p.post}</dd></div><div><dt>story</dt><dd>{p.story}</dd></div></dl>
}
const Siyahi = ({ p }: { p: SmmPaket }) => <ul className="v-pk-s">{[p.cekilis, p.platforma, ...p.daxildir].map((d) => <li key={d}>{d}</li>)}</ul>

const setir: [string, (p: SmmPaket) => string][] = [
  ['Reels', (p) => `${p.reels}`], ['Post', (p) => `${p.post}`], ['Story', (p) => `${p.story}`], ['Çəkiliş günü', (p) => p.cekilis[0]], ['Platforma', (p) => p.platforma],
  ['Reklamın idarəsi', (p) => (p.id === 'rayon' || p.id === 'seher' ? 'Var' : 'Əlavə seçim')], ['Peşəkar aparıcı', (p) => (p.id === 'seher' ? 'Var' : p.id === 'sexsi-brend' ? 'Lazım deyil' : 'Əlavə seçim')],
]

export default function SmmPaketler() {
  if (!PAKET_GORUNUR) return null
  const s = sexsiBrend
  return (
    <section className="v-sec v-pk" id="paketler" aria-labelledby="h-paket">
      <div className="v-wrap">
        <h2 id="h-paket" className="v-h2">SMM paketləri</h2>
        <p className="v-lead">Əvvəl məhəlləniz sizi tanısın, sonra rayon, sonra bütün şəhər. Haradan başlamağı siz seçirsiniz.</p>
        <div className="v-pk-g">
          {smmPaketler.map((p) => (
            <article key={p.id} className="v-pk-k" data-p={p.id} data-fiqur>
              <div className="v-pk-f" aria-hidden="true"><Fiqur n={p.fiqur} /></div>
              <h3>{p.ad}</h3>
              <p className="v-pk-kime">{p.kime}</p>
              <Qiymet p={p} />
              <Say p={p} />
              <p className="v-pk-soz">{p.soz}</p>
              <Siyahi p={p} />
              <a className={`v-btn ${p.id === 'rayon' ? 'v-btn--w' : 'v-btn--p'}`} href={wa(p)} target="_blank" rel="noopener">Bu paketi istəyirəm</a>
            </article>
          ))}
        </div>
        <article className="v-pk-sx" data-fiqur>
          <div className="v-pk-f" aria-hidden="true"><Fiqur n={s.fiqur} /></div>
          <div>
            <h3>{s.ad}</h3>
            <p className="v-pk-kime">{s.kime}</p>
            <p className="v-pk-soz">{s.soz}</p>
            <Qiymet p={s} />
            <a className="v-btn v-btn--p" href={wa(s)} target="_blank" rel="noopener">Bu paketi istəyirəm</a>
          </div>
          <div><Say p={s} /><Siyahi p={s} /></div>
        </article>
        <details className="v-pk-m">
          <summary>Paketləri yan-yana müqayisə edin</summary>
          <div className="v-rcedvel"><table>
            <thead><tr><th scope="col">Ayda</th>{hamisi.map((p) => <th key={p.id} scope="col">{p.ad}</th>)}</tr></thead>
            <tbody>{setir.map(([a, f]) => <tr key={a}><th scope="row">{a}</th>{hamisi.map((p) => <td key={p.id}>{f(p)}</td>)}</tr>)}</tbody>
          </table></div>
        </details>
        <p className="v-pk-qeyd">Reklam büdcəsi qiymətə daxil deyil: onu birbaşa Instagram və Facebook-a siz ödəyirsiniz. Bakıdan kənar çəkilişdə yol xərci ayrıca hesablanır.</p>
      </div>
    </section>
  )
}
