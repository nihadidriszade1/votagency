// Saytdakı formdan gələn müraciəti VOT Komanda panelinə yazır (Vercel funksiyası), oradan adminin Telegram-ına bildiriş gedir.
// Panel cavab verməsə, ehtiyat yol: Telegram botu birbaşa. İkisi də alınmasa, sayt müştəriyə WhatsApp təklif edir.
// Lazım olan ayarlar (Vercel → Settings → Environment Variables): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID. Kodda heç bir açar saxlanmır.
const temiz = (x, n) => String(x ?? '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n)
const PANEL = 'https://jkteldvxazuaevkmnzpw.supabase.co/functions/v1/api'
const son = new Map()

async function panel(b, ad, tel, maraq) {
  try {
    const c = await fetch(PANEL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'site.lead', name: ad, phone: tel, interest: maraq, lang: temiz(b.dil, 2), source: temiz(b.menbe, 40), page: temiz(b.sehife, 90) }),
      signal: AbortSignal.timeout(7000),
    })
    return c.ok && (await c.json())?.ok === true
  } catch { return false }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false })
  const b = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body) } catch { return {} } })() : (req.body ?? {})
  if (b.sayt) return res.status(200).json({ ok: true }) // gizli sahəni yalnız botlar doldurur
  const ad = temiz(b.ad, 80), tel = temiz(b.tel, 30), maraq = temiz(b.maraq, 200)
  if (ad.length < 2 || tel.replace(/\D/g, '').length < 9) return res.status(400).json({ ok: false, xeta: 'Ad və ya telefon düzgün deyil' })
  const ip = temiz((req.headers['x-forwarded-for'] ?? '').split(',')[0], 60), indi = Date.now()
  if (ip && indi - (son.get(ip) ?? 0) < 20000) return res.status(429).json({ ok: false })
  if (await panel(b, ad, tel, maraq)) {
    son.set(ip, indi)
    return res.status(200).json({ ok: true })
  }
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env
  if (!token || !chat) return res.status(503).json({ ok: false })
  try {
    const c = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: `Saytdan yeni müraciət\n\nAd: ${ad}\nTelefon: ${tel}\nMaraqlandığı: ${maraq || 'yazmayıb'}` }),
      signal: AbortSignal.timeout(8000),
    })
    if (!c.ok) return res.status(502).json({ ok: false })
  } catch { return res.status(502).json({ ok: false }) }
  son.set(ip, indi)
  return res.status(200).json({ ok: true })
}
