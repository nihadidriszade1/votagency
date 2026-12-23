import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { waLink } from '../../data/vot'
import { useSiteData } from '../../context/SiteDataContext'
import { TEL_GOSTER, TEL_URL } from './Qabiq'

const M = {
  az: {
    secim: ['CRM', 'ERP', 'AI çatbot', 'Veb-sayt', 'SMM və reklam', 'Başqa sistem'],
    wa: (a: string, t: string, m: string) => `Salam, VOT! Demo istəyirəm.\nAd: ${a}\nTelefon: ${t}\nMaraqlandığım: ${m || 'hələ bilmirəm'}`,
    xeta: 'Nömrəni tam yazın, məsələn 050 123 45 67', oldu: (a: string) => `Müraciətiniz çatdı, ${a}.`, zeng: (t: string) => `Sizə ${t} nömrəsinə zəng edəcəyik. Tələsirsinizsə, özünüz zəng edin.`,
    qaldi: 'Bir addım qaldı.', hazir: 'Mesajınız hazırdır, WhatsApp-da göndərin ki, bizə çatsın.', waGonder: 'WhatsApp-da göndərin', duzelt: 'Məlumatı düzəlt',
    ad: 'Adınız', tel: 'Telefon', ne: 'Nə lazımdır? (istəsəniz)', gedir: 'Göndərilir…', gonder: 'Pulsuz demo istəyirəm', qeyd: 'Nömrənizi yalnız sizə cavab vermək üçün istifadə edirik.', mexfi: 'Məxfilik',
  },
  ru: {
    secim: ['CRM', 'ERP', 'AI чат-бот', 'Сайт', 'SMM и реклама', 'Другая система'],
    wa: (a: string, t: string, m: string) => `Здравствуйте, VOT! Хочу демо.\nИмя: ${a}\nТелефон: ${t}\nИнтересует: ${m || 'пока не знаю'}`,
    xeta: 'Введите номер полностью, например 050 123 45 67', oldu: (a: string) => `Заявка получена, ${a}.`, zeng: (t: string) => `Мы перезвоним вам на номер ${t}. Если срочно, позвоните сами.`,
    qaldi: 'Остался один шаг.', hazir: 'Сообщение готово, отправьте его в WhatsApp, чтобы оно дошло до нас.', waGonder: 'Отправить в WhatsApp', duzelt: 'Исправить данные',
    ad: 'Ваше имя', tel: 'Телефон', ne: 'Что вам нужно? (по желанию)', gedir: 'Отправляем…', gonder: 'Хочу бесплатное демо', qeyd: 'Номер используем только для ответа вам.', mexfi: 'Конфиденциальность',
  },
}

// Müraciət birbaşa komandaya gedir (api/muraciet.js). Alınmasa, itmir: hazır mesajla WhatsApp təklif olunur.
export function MuracietFormu({ dil = 'az' }: { dil?: 'az' | 'ru' }) {
  const m = M[dil]
  const { addLead } = useSiteData()
  const [ad, setAd] = useState('')
  const [tel, setTel] = useState('')
  const [secim, setSecim] = useState<string[]>([])
  const [hal, setHal] = useState<'yaz' | 'gedir' | 'oldu' | 'alinmadi'>('yaz')
  const [xeta, setXeta] = useState('')
  const wa = waLink(m.wa(ad, tel, secim.join(', ')))
  const gonder = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!/^\d{9,13}$/.test(tel.replace(/\D/g, ''))) { setXeta(m.xeta); return }
    setXeta(''); setHal('gedir')
    addLead({ name: ad.trim(), phone: tel.trim(), service: secim.join(', ') || 'Demo', message: 'Saytdan demo müraciəti', source: 'contact-form' })
    try {
      const r = await fetch('/api/muraciet', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ad: ad.trim(), tel: tel.trim(), maraq: [secim.join(', '), dil === 'ru' && '(müştəri rus dilində yazıb)'].filter(Boolean).join(' '), sayt: new FormData(e.target as HTMLFormElement).get('sayt') }) })
      const c = r.headers.get('content-type')?.includes('json') ? await r.json() : null
      setHal(r.ok && c?.ok ? 'oldu' : 'alinmadi')
    } catch { setHal('alinmadi') }
  }
  if (hal === 'oldu') return <div className="s-form s-cavab" role="status"><h3>{m.oldu(ad.trim().split(' ')[0])}</h3><p>{m.zeng(tel)}</p><a className="s-btn s-btn--p" href={TEL_URL}>{TEL_GOSTER}</a></div>
  if (hal === 'alinmadi') return <div className="s-form s-cavab" role="status"><h3>{m.qaldi}</h3><p>{m.hazir}</p><a className="s-btn s-btn--p" href={wa} target="_blank" rel="noopener">{m.waGonder}</a><button type="button" onClick={() => setHal('yaz')}>{m.duzelt}</button></div>
  return (
    <form className="s-form" onSubmit={gonder}>
      <label>{m.ad}<input required minLength={2} autoComplete="name" value={ad} onChange={(e) => setAd(e.target.value)} /></label>
      <label>{m.tel}<input required type="tel" inputMode="tel" autoComplete="tel" placeholder="050 123 45 67" value={tel} aria-invalid={!!xeta} onChange={(e) => { setTel(e.target.value); setXeta('') }} />{xeta && <span className="s-xeta" role="alert">{xeta}</span>}</label>
      <input className="s-gizli" name="sayt" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <fieldset><legend>{m.ne}</legend>
        <div className="s-secim">{m.secim.map((x) => <label key={x}><input type="checkbox" checked={secim.includes(x)} onChange={() => setSecim(secim.includes(x) ? secim.filter((y) => y !== x) : [...secim, x])} /><span>{x}</span></label>)}</div>
      </fieldset>
      <button className="s-btn s-btn--p" type="submit" disabled={hal === 'gedir'}>{hal === 'gedir' ? m.gedir : m.gonder}</button>
      <p className="s-qeyd">{m.qeyd} <Link to="/mexfilik">{m.mexfi}</Link></p>
    </form>
  )
}
