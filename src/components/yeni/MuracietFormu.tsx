import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { DIL } from '../../dil'
import { menbe } from '../../lib/sayt'
import { waLink } from '../../data/vot'
import { useSiteData } from '../../context/SiteDataContext'
import { TEL_GOSTER, TEL_URL } from './Qabiq'

const ehtiyaclar = ['CRM', 'ERP', 'AI çatbot', 'Veb-sayt', 'SMM və reklam', 'Başqa sistem']

// Müraciət birbaşa komandaya gedir (api/muraciet.js). Alınmasa, itmir: hazır mesajla WhatsApp təklif olunur.
export function MuracietFormu() {
  const { addLead } = useSiteData()
  const [ad, setAd] = useState('')
  const [tel, setTel] = useState('')
  const [secim, setSecim] = useState<string[]>([])
  const [hal, setHal] = useState<'yaz' | 'gedir' | 'oldu' | 'alinmadi'>('yaz')
  const [xeta, setXeta] = useState('')
  const wa = waLink(`Salam, VOT! Demo istəyirəm.\nAd: ${ad}\nTelefon: ${tel}\nMaraqlandığım: ${secim.join(', ') || 'hələ bilmirəm'}`)
  const gonder = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!/^\d{9,13}$/.test(tel.replace(/\D/g, ''))) { setXeta('Nömrəni tam yazın, məsələn 050 123 45 67'); return }
    setXeta(''); setHal('gedir')
    addLead({ name: ad.trim(), phone: tel.trim(), service: secim.join(', ') || 'Demo', message: 'Saytdan demo müraciəti', source: 'contact-form' })
    try {
      const r = await fetch('/api/muraciet', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dil: DIL, menbe: menbe(), sehife: location.pathname, ad: ad.trim(), tel: tel.trim(), maraq: [secim.join(', '), DIL !== 'az' && `(müştəri ${DIL === 'ru' ? 'rus' : 'ingilis'} dilində yazıb)`].filter(Boolean).join(' '), sayt: new FormData(e.target as HTMLFormElement).get('sayt') }) })
      const c = r.headers.get('content-type')?.includes('json') ? await r.json() : null
      setHal(r.ok && c?.ok ? 'oldu' : 'alinmadi')
    } catch { setHal('alinmadi') }
  }
  if (hal === 'oldu') return <div className="s-form s-cavab" role="status"><h3>Müraciətiniz çatdı, {ad.trim().split(' ')[0]}.</h3><p>Sizə {tel} nömrəsinə zəng edəcəyik. Tələsirsinizsə, özünüz zəng edin.</p><a className="s-btn s-btn--p" href={TEL_URL}>{TEL_GOSTER}</a></div>
  if (hal === 'alinmadi') return <div className="s-form s-cavab" role="status"><h3>Bir addım qaldı.</h3><p>Mesajınız hazırdır, WhatsApp-da göndərin ki, bizə çatsın.</p><a className="s-btn s-btn--p" href={wa} target="_blank" rel="noopener">WhatsApp-da göndərin</a><button type="button" onClick={() => setHal('yaz')}>Məlumatı düzəlt</button></div>
  return (
    <form className="s-form" onSubmit={gonder}>
      <label>Adınız<input required minLength={2} autoComplete="name" value={ad} onChange={(e) => setAd(e.target.value)} /></label>
      <label>Telefon<input required type="tel" inputMode="tel" autoComplete="tel" placeholder="050 123 45 67" value={tel} aria-invalid={!!xeta} onChange={(e) => { setTel(e.target.value); setXeta('') }} />{xeta && <span className="s-xeta" role="alert">{xeta}</span>}</label>
      <input className="s-gizli" name="sayt" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <fieldset><legend>Nə lazımdır? (istəsəniz)</legend>
        <div className="s-secim">{ehtiyaclar.map((x) => <label key={x}><input type="checkbox" checked={secim.includes(x)} onChange={() => setSecim(secim.includes(x) ? secim.filter((y) => y !== x) : [...secim, x])} /><span>{x}</span></label>)}</div>
      </fieldset>
      <button className="s-btn s-btn--p" type="submit" disabled={hal === 'gedir'}>{hal === 'gedir' ? 'Göndərilir…' : 'Pulsuz demo istəyirəm'}</button>
      <p className="s-qeyd">Nömrənizi yalnız sizə cavab vermək üçün istifadə edirik. <Link to="/mexfilik">Məxfilik</Link></p>
    </form>
  )
}
