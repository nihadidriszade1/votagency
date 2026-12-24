// Öz sayğacımız: neçə nəfər baxıb, haradan gəlib, WhatsApp və zəng düyməsinə neçə dəfə basılıb.
// Kuki yoxdur, şəxsi məlumat göndərilmir. Nəticə VOT Komanda panelində görünür (yalnız admin).
const API = 'https://jkteldvxazuaevkmnzpw.supabase.co/functions/v1/api'

const MENBE: [RegExp, string][] = [
  [/(^|\.)google\./, 'Google'], [/(^|\.)(yandex\.|ya\.ru$)/, 'Yandex'], [/(^|\.)bing\.com$/, 'Bing'], [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'Facebook'], [/(^|\.)tiktok\.com$/, 'TikTok'], [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'LinkedIn'],
  [/(^|\.)(t\.me|telegram\.org)$/, 'Telegram'], [/(^|\.)(whatsapp\.com|wa\.me)$/, 'WhatsApp'], [/(^|\.)(chatgpt\.com|openai\.com)$/, 'ChatGPT'],
  [/(^|\.)(perplexity\.ai)$/, 'Perplexity'], [/(^|\.)youtube\.com$/, 'YouTube'],
]

function menbeTap(): string {
  const utm = new URLSearchParams(location.search).get('utm_source')
  if (utm) { const ad = utm.toLowerCase(); return MENBE.find(([, m]) => m.toLowerCase() === ad)?.[1] ?? utm.slice(0, 40) }
  try {
    const h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '').toLowerCase() : ''
    if (!h || h === location.hostname.replace(/^www\./, '')) return 'Birbaşa'
    return MENBE.find(([r]) => r.test(h))?.[1] ?? h.slice(0, 40)
  } catch { return 'Birbaşa' }
}

// Səhifə dəyişsə də, ilk gəlişin mənbəyi bu ziyarət boyu yadda qalır
let yaddas = ''
export function menbe(): string {
  if (yaddas) return yaddas
  try { yaddas = sessionStorage.getItem('vot_menbe') || '' } catch { /* yaddaş bağlıdır */ }
  if (!yaddas) {
    yaddas = menbeTap()
    try { sessionStorage.setItem('vot_menbe', yaddas) } catch { /* yaddaş bağlıdır */ }
  }
  return yaddas
}

function sayilir(): boolean {
  if (!import.meta.env.PROD || !/(^|\.)votagency\.info\.az$/.test(location.hostname) || navigator.webdriver) return false
  try {
    const s = new URLSearchParams(location.search).get('sayma') // ?sayma=1: öz cihazımız sayılmır, ?sayma=0: yenidən sayılır
    if (s === '1') localStorage.setItem('vot_sayma', '1')
    if (s === '0') localStorage.removeItem('vot_sayma')
    return localStorage.getItem('vot_sayma') !== '1'
  } catch { return true }
}

export function say(e?: 'wa' | 'tel') {
  if (!sayilir()) return
  // text/plain: brauzer əlavə icazə sorğusu göndərmir; sayğac işləməsə də, sayta təsir etmir
  fetch(API, { method: 'POST', keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ action: 'site.hit', p: location.pathname, s: menbe(), e }) }).catch(() => {})
}

export function basmaSay(ev: MouseEvent) {
  const href = (ev.target as Element | null)?.closest?.('a[href]')?.getAttribute('href') ?? ''
  if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|whatsapp:)/i.test(href)) say('wa')
  else if (/^tel:/i.test(href)) say('tel')
}
