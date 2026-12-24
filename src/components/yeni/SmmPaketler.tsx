import { useState } from 'react'
import { Link } from 'react-router'
import { Fiqur } from './Fiqur'
import SmmQurucu from './SmmQurucu'
import { SexsiSecim, sexsiLink, SEXSI_ILK } from './SexsiSecim'
import { waLink } from '../../data/vot'
import { DIL } from '../../dil'
import { smmPaketler, sexsiBrend, qiymetler, tamdir, DAXIL, DAXIL_DEYIL, sexsiQiymet, type Sechim, type Qiymetler, type SmmPaket } from '../../data/smmPaketler'

const hamisi = [...smmPaketler, sexsiBrend]
// eslint-disable-next-line react-refresh/only-export-components
export const PAKET_GORUNUR = tamdir(qiymetler)
// Google və AI üçün qiymətlər (JSON-LD)
// eslint-disable-next-line react-refresh/only-export-components
export const paketTeklif = (url: string) => hamisi.filter((p) => qiymetler.paket[p.id] !== null).map((p) => ({ '@type': 'Offer', name: `${p.ad} SMM paketi`, url: `${url}#paketler`, areaServed: { '@type': 'City', name: 'Bakı' }, priceSpecification: { '@type': 'UnitPriceSpecification', price: qiymetler.paket[p.id], priceCurrency: 'AZN', unitCode: 'MON' } }))
// eslint-disable-next-line react-refresh/only-export-components
export const pul = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
const wa = (p: SmmPaket) => waLink(`Salam, VOT! "${p.ad}" SMM paketi haqqında danışmaq istəyirəm.`)

function Qiymet({ q }: { q: number | null }) {
  return q !== null ? <p className="v-pk-q"><b>{pul(q)} ₼</b><span>/ ay</span></p> : <p className="v-pk-q v-pk-ferdi"><b>Qiyməti soruşun</b></p>
}
function Say({ p }: { p: SmmPaket }) {
  return <dl className="v-pk-say"><div><dt>Reels</dt><dd>{p.reels}</dd></div><div><dt>post</dt><dd>{p.post}</dd></div><div><dt>story</dt><dd>{p.story}</dd></div></dl>
}
const Siyahi = ({ p }: { p: SmmPaket }) => <ul className="v-pk-s">{[p.cekilis, p.platforma, ...p.daxildir].map((d) => <li key={d}>{d}</li>)}</ul>
const Duymeler = ({ p, ag, pdf, link }: { p: SmmPaket; ag?: boolean; pdf: boolean; link?: string }) => (
  <div className="v-pk-d">
    <a className={`v-btn ${ag ? 'v-btn--w' : 'v-btn--p'}`} href={link ?? wa(p)} target="_blank" rel="noopener">Bu paketi istəyirəm</a>
    <div className="v-pk-iki"><Link to={p.yol}>Ətraflı baxın</Link>{pdf && DIL === 'az' && <a href={`/paketler/vot-${p.id}-paketi.pdf?v=2`} target="_blank" rel="noopener">PDF kimi yüklə</a>}</div>
  </div>
)

const setir: [string, (p: SmmPaket) => string][] = [
  ['Reels', (p) => `${p.reels}`], ['Post', (p) => `${p.post}`], ['Story', (p) => `${p.story}`], ['Çəkiliş günü', (p) => p.cekilis[0]], ['Platforma', (p) => p.platforma],
  ['Reklamın idarəsi', (p) => (p.id === 'mehelle' || p.id === 'sexsi-brend' ? 'Əlavə seçim' : 'Var')], ['AI çatbot', (p) => (p.id === 'paytaxt' ? 'Var' : 'Əlavə seçim')],
]

// q yalnız qiymət panelindən gəlir; saytda qiymətlər data/smmPaketler.ts-dəndir
export default function SmmPaketler({ q = qiymetler, taslaq = false }: { q?: Qiymetler; taslaq?: boolean }) {
  const [ay, setAy] = useState<'1' | '3' | '6'>('1')
  const [say, setSay] = useState<Sechim>(SEXSI_ILK)
  if (!taslaq && !PAKET_GORUNUR) return null
  const muddet = (['3', '6'] as const).filter((m) => q.endirim[m])
  const faiz = ay === '1' ? 0 : q.endirim[ay] ?? 0
  const qiy = (p: SmmPaket) => (q.paket[p.id] === null ? null : Math.round(q.paket[p.id]! * (1 - faiz / 100)))
  return (
    <>
      <section className="v-sec v-pk" id="paketler" aria-labelledby="h-paket">
        <div className="v-wrap">
          <h2 id="h-paket" className="v-h2">SMM paketləri</h2>
          <p className="v-lead">Əvvəl məhəlləniz sizi tanısın, sonra prospekt, sonra bütün şəhər. Haradan başlamağı siz seçirsiniz.</p>
          <p className="v-pk-bolge"><b>Qiymətlər Bakı üçündür.</b> Rayonlar üçün qiymət fərqlidir: şəhərinizi yazın, dəqiq məbləği deyək. <a href={waLink('Salam, VOT! Rayondanam, SMM paketinin qiymətini bilmək istəyirəm.')} target="_blank" rel="noopener">Rayon qiymətini soruşun</a></p>
          {muddet.length > 0 && (
            <div className="v-pk-ay" role="group" aria-label="Ödəniş müddəti">
              {(['1', ...muddet] as const).map((m) => <button key={m} aria-pressed={ay === m} onClick={() => setAy(m)}>{`${m} aylıq`}{m !== '1' && <em>{`−${q.endirim[m]}%`}</em>}</button>)}
            </div>
          )}
          <div className="v-pk-g">
            {smmPaketler.slice(0, 3).map((p) => (
              <article key={p.id} className="v-pk-k" data-p={p.id} data-fiqur>
                <div className="v-pk-f" aria-hidden="true"><Fiqur n={p.fiqur} /></div>
                <h3><Link className="v-pk-ac" to={p.yol}>{p.ad}</Link></h3>
                <p className="v-pk-kime">{p.kime}</p>
                <Qiymet q={qiy(p)} />
                <Say p={p} />
                <p className="v-pk-soz">{p.soz}</p>
                <Siyahi p={p} />
                <Duymeler p={p} ag={p.id === 'prospekt'} pdf={!taslaq} />
              </article>
            ))}
          </div>
          {[smmPaketler[3], sexsiBrend].map((s) => (
            <article key={s.id} className="v-pk-sx" data-p={s.id} data-fiqur>
              <div className="v-pk-f" aria-hidden="true"><Fiqur n={s.fiqur} /></div>
              <div>
                <h3><Link className="v-pk-ac" to={s.yol}>{s.ad}</Link></h3>
                <p className="v-pk-kime">{s.kime}</p>
                <p className="v-pk-soz">{s.soz}</p>
                <Qiymet q={s === sexsiBrend ? sexsiQiymet(say, q) : qiy(s)} />
                <Duymeler p={s} pdf={!taslaq} link={s === sexsiBrend ? sexsiLink(say, q) : undefined} />
              </div>
              <div>{s === sexsiBrend ? <SexsiSecim s={say} set={setSay} /> : <Say p={s} />}<Siyahi p={s} /></div>
            </article>
          ))}
          <details className="v-pk-m">
            <summary>Paketləri yan-yana müqayisə edin</summary>
            <div className="v-rcedvel"><table>
              <thead><tr><th scope="col">Ayda</th>{hamisi.map((p) => <th key={p.id} scope="col">{p.ad}</th>)}</tr></thead>
              <tbody>{setir.map(([a, f]) => <tr key={a}><th scope="row">{a}</th>{hamisi.map((p) => <td key={p.id}>{f(p)}</td>)}</tr>)}</tbody>
            </table></div>
          </details>
          <div className="v-pk-dx">
            <div><h3>Qiymətə daxildir</h3><ul className="v-pk-s">{DAXIL.map((d) => <li key={d}>{d}</li>)}</ul></div>
            <div data-yox="1"><h3>Qiymətə daxil deyil</h3><ul className="v-pk-s">{DAXIL_DEYIL.map((d) => <li key={d}>{d}</li>)}</ul></div>
          </div>
        </div>
      </section>
      <SmmQurucu q={q} />
    </>
  )
}
