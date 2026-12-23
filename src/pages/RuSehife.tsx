import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { YeniFooter, YeniFloat, TEL_GOSTER, TEL_URL } from '../components/yeni/Qabiq'
import { Menyu } from '../components/yeni/Menyu'
import { Fiqur } from '../components/yeni/Fiqur'
import SmmPaketler from '../components/yeni/SmmPaketler'
import { MuracietFormu } from '../components/yeni/MuracietFormu'
import { EMAIL, waLink } from '../data/vot'
import { ruSehifeler, type RuSehifeM } from '../data/ruSehifeler'
import { usePageSeo, SITE_URL } from '../hooks/usePageSeo'

// Rus axtarışı üçün yazılmış xidmət səhifələri (/ru/crm-sistema…). /ru ana səhifəsi və qalan səhifələr lüğətlə tərcümə olunur (src/dil). Mətn data/ruSehifeler.ts-dədir.
const UNVAN_RU = 'Баку, проспект Фатали Хана Хойского 108 (рядом с метро «Гянджлик»)'
const xidmetler = ruSehifeler.filter((x) => x.yol !== '/ru')
const yeni = { target: '_blank', rel: 'noopener' }

function schema(x: RuSehifeM) {
  const url = SITE_URL + x.yol, ev = x.yol === '/ru'
  return [
    ev
      ? { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#sehife`, name: x.title, description: x.description, url, inLanguage: 'ru', about: { '@id': `${SITE_URL}/#agency` } }
      : { '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#xidmet`, name: x.ad, serviceType: x.ad, description: x.description, url, provider: { '@type': 'ProfessionalService', '@id': `${SITE_URL}/#agency`, name: 'VOT Agency', telephone: '+994705448001', url: `${SITE_URL}/` }, areaServed: [{ '@type': 'City', name: 'Баку' }, { '@type': 'Country', name: 'Азербайджан' }], availableLanguage: ['az', 'ru'] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'ru', mainEntity: x.faq.map((f) => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: f.c } })) },
    ...(ev ? [] : [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE_URL}/ru` }, { '@type': 'ListItem', position: 2, name: x.ad, item: url }] }]),
  ]
}


export default function RuSehife() {
  const yol = '/ru' + useLocation().pathname.replace(/(.)\/$/, '$1')
  const x = ruSehifeler.find((s) => s.yol === yol) ?? xidmetler[0]
  return <Sehife key={x.yol} x={x} />
}

function Sehife({ x }: { x: RuSehifeM }) {
  const [faq, setFaq] = useState<number | null>(0)
  const ev = x.yol === '/ru'
  const wa = waLink(ev ? 'Здравствуйте, VOT! Хочу узнать о ваших системах.' : `Здравствуйте, VOT! Интересует: ${x.ad}.`)
  usePageSeo({ title: x.title, description: x.description, keywords: `${x.acarSozler.join(', ')}, VOT Agency`, path: x.az })
  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0) }, [])
  return (
    <div className="vy v-ru" lang="ru">
      <Menyu />
      <main>
        <section className="v-dark v-xhero"><div className="v-wrap">
          {!ev && <nav aria-label="Навигация"><ol className="v-bc"><li><Link to="/">Главная</Link></li><li aria-hidden="true">/</li><li aria-current="page">{x.ad}</li></ol></nav>}
          <h1 className="v-h1">{x.h1.split(' ').map((s, i) => <span key={i}>{i > 0 && ' '}<span className="v-butov">{s}</span></span>)} <em>{x.vurgu}</em></h1>
          <p className="v-lead">{x.giris}</p>
          <div className="v-cta">
            <a className="v-btn v-btn--p" href="#zayavka">Бесплатное демо</a>
            <a className="v-btn v-btn--s" href={wa} {...yeni}>Написать в WhatsApp</a>
          </div>
          <div className="v-pers" data-fiqur aria-hidden="true"><Fiqur n={x.pers} /></div>
        </div></section>

        {ev ? (
          <section className="v-sec v-xdiger" id="uslugi" aria-labelledby="h-uslugi"><div className="v-wrap">
            <h2 id="h-uslugi" className="v-h2">Что мы делаем для бизнеса</h2>
            <ul className="v-dxgrid v-rukart">{xidmetler.map((d) => <li key={d.yol} className="v-dx"><h3><Link to={d.yol.slice(3)}>{d.ad}</Link></h3><p>{d.qisa}</p></li>)}</ul>
          </div></section>
        ) : (
          <section className="v-sec" id="uslugi" aria-labelledby="h-uslugi"><div className="v-wrap">
            <h2 id="h-uslugi" className="v-h2">Что входит в услугу?</h2>
            <ul className="v-dxgrid">{x.daxildir.map((d, i) => <li key={d.b} className="v-dx"><span className="v-snum">{String(i + 1).padStart(2, '0')}</span><h3>{d.b}</h3><p>{d.t}</p></li>)}</ul>
          </div></section>
        )}

        {x.yol === '/ru/smm' && <SmmPaketler />}

        {x.demo && (
          <section className="v-sec v-dark v-sist" aria-labelledby="h-demo"><div className="v-wrap v-xdemo">
            <div>
              <h2 id="h-demo" className="v-h2">{x.demo.h}</h2>
              <p className="v-lead">{x.demo.t}</p>
              <Link className="v-btn v-btn--p" to={x.demo.link} style={{ marginTop: 28 }}>Открыть демо</Link>
            </div>
            <Link to={x.demo.link} className="v-xdshot" aria-label={`Открыть демо: ${x.ad}`}><img src={x.demo.sekil} alt={`Экран демо: ${x.ad}`} loading="lazy" /></Link>
          </div></section>
        )}

        {(x.cedvel || x.isler) && (
          <section className="v-sec" style={{ paddingBottom: 0 }}><div className="v-wrap v-rmetn">
            {x.cedvel && <section><h2>{x.cedvel.basliq}</h2><div className="v-rcedvel"><table>
              <thead><tr>{x.cedvel.bas.map((b) => <th key={b} scope="col">{b}</th>)}</tr></thead>
              <tbody>{x.cedvel.setir.map((s) => <tr key={s[0]}>{s.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
            </table></div></section>}
            {x.isler && <section><h2>{x.isler.h}</h2><ul className="v-dsiyahi">{x.isler.siyahi.map((s) => <li key={s.ad}><a className="v-link" href={s.url} {...yeni}>{s.ad}</a>: {s.t.charAt(0).toLowerCase() + s.t.slice(1)}</li>)}</ul></section>}
          </div></section>
        )}

        <section className="v-sec" id="kak"><div className="v-wrap v-xiki">
          <div><h2 className="v-h2">Как мы работаем?</h2><ol className="v-xproses">{x.proses.map((p, i) => <li key={p}><span>{String(i + 1).padStart(2, '0')}</span>{p}</li>)}</ol></div>
          <div><h2 className="v-h2">Кому подходит?</h2><ul className="v-chips v-xkim">{x.kimler.map((k) => <li key={k}><span>{k}</span></li>)}</ul></div>
        </div></section>

        <section className="v-sec" id="voprosy" style={{ paddingTop: 0 }} aria-labelledby="h-faq"><div className="v-wrap v-faq">
          <h2 className="v-h2" id="h-faq">Частые вопросы</h2>
          <div>{x.faq.map((f, i) => (
            <div className="v-fq" key={f.s}>
              <button aria-expanded={faq === i} aria-controls={`ru-fq-${i}`} onClick={() => setFaq(faq === i ? null : i)}><span>{f.s}</span><i aria-hidden="true">{faq === i ? '−' : '+'}</i></button>
              <div id={`ru-fq-${i}`} hidden={faq !== i}><p>{f.c}</p></div>
            </div>
          ))}</div>
        </div></section>

        <section className="v-sec v-brand v-ruform" id="zayavka" aria-labelledby="h-zayavka"><div className="v-wrap">
          <div>
            <h2 id="h-zayavka" className="v-h2">Бесплатное демо и первая встреча</h2>
            <p className="v-lead">Оставьте номер, мы перезвоним. На встрече покажем систему, которая подходит вашему бизнесу.</p>
            <p className="v-runom"><a href={TEL_URL}>{TEL_GOSTER}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <p>{UNVAN_RU}<br />Пн–Сб, 09:00–19:00</p>
          </div>
          <div className="s-sayt v-ruqutu"><MuracietFormu /></div>
        </div></section>

        {!ev && (
          <nav className="v-sec v-xdiger" aria-label="Другие услуги"><div className="v-wrap">
            <h2 className="v-h2">Другие услуги</h2>
            <ul>{xidmetler.filter((d) => d.yol !== x.yol).map((d) => <li key={d.yol}><Link to={d.yol.slice(3)}>{d.ad} <i aria-hidden="true">→</i></Link></li>)}</ul>
          </div></nav>
        )}
      </main>
      <YeniFooter />
      <YeniFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(x)) }} />
    </div>
  )
}
