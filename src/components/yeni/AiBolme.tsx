import { useState } from 'react'
import type { ComponentType } from 'react'
import { Link } from 'react-router'
import { waLink } from '../../data/vot'
import { QrSifaris, MasaKamera, QrOdenis, LabCavab, OnlaynQebul, AiZeng } from './Canli'
import { Fiqur } from './Fiqur'

type Sis = { ad: string; t: string; S: ComponentType }
const SAHE: { id: 'restoran' | 'klinika'; ad: string; f: string; link: string; soz: string; sis: Sis[]; sual: string }[] = [
  { id: 'restoran', ad: 'Restoran və kafe', f: 'aspaz', link: '/restoran-ucun-proqram', soz: 'Qonaq oturur, sifariş mətbəxə özü düşür.', sual: 'Restoranınıza hansı sistem lazımdır?', sis: [
    { ad: 'QR ilə sifariş', t: 'Qonaq masadakı kodu oxudur, yeməyi seçir. Sifariş ofisianta yox, birbaşa mətbəxə gedir.', S: QrSifaris },
    { ad: 'Boş masaları görən kamera', t: 'AI zal kamerasına baxır: hansı masa boşdur, hansı doludur, hansını təmizləmək lazımdır.', S: MasaKamera },
    { ad: 'QR ilə ödəniş və kassa', t: 'Qonaq hesabı telefonda görür, bölür və özü ödəyir. Kassa dərhal yenilənir.', S: QrOdenis } ] },
  { id: 'klinika', ad: 'Klinika və laboratoriya', f: 'hekim', link: '/klinika-ucun-crm', soz: 'Nəticə hazır olur, pasiyentə özü gedir.', sual: 'Klinikanızda nəyi avtomatlaşdıraq?', sis: [
    { ad: 'Laboratoriya cavabı özü gedir', t: 'Analiz hazır olur, həkim təsdiqləyir, nəticə pasiyentin WhatsApp-ına avtomatik göndərilir.', S: LabCavab },
    { ad: 'AI qəbula yazır', t: 'Pasiyent mesaj yazır, köməkçi boş vaxtı tapır, cədvələ salır və görüşü xatırladır.', S: OnlaynQebul },
    { ad: 'Zənglərə AI cavab verir', t: 'Xətt məşğul olmur. AI sualı cavablandırır, vaxt yazır, çətin zəngi resepşna ötürür.', S: AiZeng } ] },
]

export function AiBolme({ sahe }: { sahe?: 'restoran' | 'klinika' }) {
  const [s, setS] = useState(sahe === 'klinika' ? 1 : 0)
  const [n, setN] = useState(0)
  const x = SAHE[s], { S } = x.sis[n]
  return (
    <div className="a-bolme" data-tek={sahe ? '1' : undefined}>
      {!sahe && <div className="a-sahe" role="group" aria-label="Sahə">{SAHE.map((y, i) => <button key={y.id} aria-pressed={i === s} data-fiqur onClick={() => { setS(i); setN(0) }}><Fiqur n={y.f} /><span><b>{y.ad}</b>{y.soz}</span></button>)}</div>}
      <div className="a-ic">
        <div className="a-sis" role="tablist" aria-label="Sistemlər">{x.sis.map((y, i) => <button key={y.ad} role="tab" aria-selected={i === n} aria-controls="a-sehne" onClick={() => setN(i)}><b>{y.ad}</b><span>{y.t}</span></button>)}
          <p className="a-qeyd">Toxunun, özünüz sınayın. Bu, nümunədir: heç nə göndərilmir və ödənilmir.</p></div>
        <div className="a-sehne" id="a-sehne" role="tabpanel" key={`${s}${n}`}><S /></div>
      </div>
      <div className="a-alt"><p>{x.sual}</p><div><a className="s-btn s-btn--p a-btn" href={waLink(`Salam, VOT! ${x.ad} üçün AI sistemləri haqqında məlumat istəyirəm.`)} target="_blank" rel="noopener">Bizimlə əlaqə saxlayın</a>{!sahe && <Link className="s-btn a-btn" to={x.link}>{x.ad}: bütün sistemlər</Link>}</div></div>
    </div>
  )
}
