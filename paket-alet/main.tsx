/* eslint-disable react-refresh/only-export-components */
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/index.css'
import '../src/yeni.css'
import './alet.css'
import SmmPaketler from '../src/components/yeni/SmmPaketler'
import PaketPdf from './PaketPdf'
import { smmPaketler, sexsiBrend, videolar, elaveler, qiymetler, type Qiymetler } from '../src/data/smmPaketler'

type Sahe = [string, string, string]
const PAKET: Sahe[] = [...smmPaketler, sexsiBrend].map((p) => [`paket.${p.id}`, p.ad, '₼ / ay'])
const HISSE: Sahe[] = [...videolar.map((v): Sahe => [`hisse.${v.id}`, v.ad, '₼ / 1 video']), ['hisse.post', 'Post', '₼ / 1 post'], ['hisse.story', 'Story', '₼ / 1 story'], ['hisse.platforma', 'Əlavə platforma', '₼, birincidən sonra hər biri'], ...elaveler.map((e): Sahe => [`hisse.${e.id}`, e.ad, '₼ / ay'])]
const END: Sahe[] = [['endirim.3', '3 aylıq ödəniş', '% endirim, istəsəniz'], ['endirim.6', '6 aylıq ödəniş', '% endirim, istəsəniz']]
const AC = 'vot-smm-qiymet-2'
const ILK: Record<string, string> = Object.fromEntries((['paket', 'hisse', 'endirim'] as const).flatMap((g) => Object.entries(qiymetler[g]).filter(([, n]) => n !== null).map(([k, n]) => [`${g}.${k}`, String(n)])))
const oxu = (): Record<string, string> => { try { return JSON.parse(localStorage.getItem(AC) ?? '{}') } catch { return {} } }

function Panel() {
  const hot = (window as unknown as { claude?: { hot?: { data?: Record<string, string>; snapshot?: (f: () => unknown) => void } } }).claude?.hot
  const [d, setD] = useState<Record<string, string>>(() => ({ ...ILK, ...oxu(), ...(hot?.data ?? {}) }))
  const [kocdu, setKocdu] = useState('')
  useEffect(() => { try { localStorage.setItem(AC, JSON.stringify(d)) } catch { /* yaddaş bağlıdır */ } hot?.snapshot?.(() => d) }, [d, hot])
  const say = (k: string) => { const n = parseInt((d[k] ?? '').replace(/\D/g, ''), 10); return Number.isFinite(n) ? n : null }
  const yig = (ad: 'paket' | 'hisse' | 'endirim') => Object.fromEntries(Object.keys(qiymetler[ad]).map((k) => [k, say(`${ad}.${k}`)]))
  const q = { paket: yig('paket'), hisse: yig('hisse'), endirim: yig('endirim') } as Qiymetler
  const hamisi = [...PAKET, ...HISSE], yazilan = hamisi.filter(([k]) => say(k) !== null).length
  const metn = ['VOT SMM qiymətləri', ...[...hamisi, ...END].map(([k, a, v]) => `${a}: ${say(k) === null ? '-' : `${say(k)} ${v.split(',')[0]}`}`)].join('\n')
  const kocur = async () => { try { await navigator.clipboard.writeText(metn); setKocdu('Köçürüldü. İndi söhbətə yapışdırın.') } catch { setKocdu('Köçürmək alınmadı. Aşağıdakı mətni əl ilə seçin.') } }
  const Qrup = (b: string, x: Sahe[]) => <fieldset><legend>{b}</legend><div>{x.map(([k, a, v]) => <label key={k}><span>{a}</span><input id={k} inputMode="numeric" value={d[k] ?? ''} onChange={(e) => { setD({ ...d, [k]: e.target.value }); setKocdu('') }} /><small>{v}</small></label>)}</div></fieldset>
  return (
    <div className="vy">
      <section className="a-panel"><div className="v-wrap">
        <h1>Qiymətləri yazın, saytda necə görünəcəyinə baxın</h1>
        <p>Bu hissəni yalnız siz görürsünüz. Paket qiymətləri sizin dedikləriniz, qurucununkular isə mənim təklifimdir: istədiyinizi dəyişin. Yazdığınız rəqəm aşağıdakı paketlərdə və qurucuda dərhal görünür, bu brauzerdə yadda qalır.</p>
        {Qrup('Hazır paketlər', PAKET)}{Qrup('Qurucu: bir ədədin qiyməti', HISSE)}{Qrup('Uzun müddətə endirim', END)}
        <div className="a-alt"><button className="v-btn v-btn--p" onClick={kocur}>Qiymətləri köçür</button><span role="status">{kocdu || `${yazilan} / ${hamisi.length} qiymət yazılıb`}</span></div>
        {kocdu.startsWith('Köçürmək') && <pre>{metn}</pre>}
      </div></section>
      <SmmPaketler q={q} taslaq />
    </div>
  )
}
const pdf = new URLSearchParams(location.search).get('pdf')
createRoot(document.getElementById('root')!).render(<StrictMode>{pdf ? <PaketPdf id={pdf} /> : <Panel />}</StrictMode>)
