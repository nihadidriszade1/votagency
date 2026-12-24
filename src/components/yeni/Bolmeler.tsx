import type { Rehber } from '../../data/rehberler'

// Məqalə və izah səhifələrinin mətn bölmələri: abzas, siyahı, müqayisə cədvəli
export default function Bolmeler({ b: hamisi }: { b: Rehber['bolmeler'] }) {
  return <>{hamisi.map((b) => (
    <section key={b.h}>
      <h2>{b.h}</h2>
      {b.p?.map((p) => <p key={p}>{p}</p>)}
      {b.siyahi && <ul className="v-rsiyahi">{b.siyahi.map((s) => <li key={s.b}><h3>{s.b}</h3><p>{s.t}</p></li>)}</ul>}
      {b.cedvel && (
        <div className="v-rcedvel" role="region" aria-label={b.h} tabIndex={0}>
          <table>
            <thead><tr>{b.cedvel.bas.map((x, i) => (x ? <th key={i} scope="col">{x}</th> : <td key={i} />))}</tr></thead>
            <tbody>{b.cedvel.setir.map((s) => <tr key={s[0]}>{s.map((x, i) => (i === 0 ? <th key={i} scope="row">{x}</th> : <td key={i}>{x}</td>))}</tr>)}</tbody>
          </table>
        </div>
      )}
    </section>
  ))}</>
}
