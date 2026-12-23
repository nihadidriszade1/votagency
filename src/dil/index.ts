import { acar } from './hash'
import { RU_CUT } from '../data/yollar'

// Saytın dilləri. Mənbə mətn həmişə Azərbaycancadır; tərcümələr luget.json-dadır (bax: OXU.md).
export type Dil = 'az' | 'en' | 'ru'
export type Luget = { h: Record<string, string>; p: [string, string][] }
export const DILLER: Dil[] = ['az', 'en', 'ru']
const g = globalThis as unknown as { __DIL?: Dil; __EKSIK?: Set<string>; __YOX?: Partial<Record<Dil, string[]>>; location?: Location }
export const DIL: Dil = g.__DIL ?? ((g.location?.pathname.match(/^\/(en|ru)(?=\/|$)/)?.[1] as Dil | undefined) ?? 'az')
export const PRE = DIL === 'az' ? '' : `/${DIL}`
export const SAYT = 'https://www.votagency.info.az'

let luget: Luget['h'] = {}
let naxis: [RegExp, string][] = []
const yaddas = new Map<string, string>()
export function yukle(l: Luget) {
  luget = l.h
  naxis = l.p.map(([a, b]) => [new RegExp(`^${a.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '([\\s\\S]*?)')}$`), b])
  yaddas.clear()
}
const tap = (s: string): string | undefined => {
  const d = luget[acar(s)]
  if (d !== undefined) return d
  for (const [r, b] of naxis) { const m = s.match(r); if (m) return b.replace(/\{(\d)\}/g, (_, i) => parca(m[+i + 1])) }
  // birləşdirilmiş mətn: "Müştəri: iş" və ya iki ayrı cümlə
  const i = s.indexOf(': ')
  if (i > 0) { const a = luget[acar(s.slice(0, i))], b = luget[acar(s.slice(i + 2))]; if (a !== undefined || b !== undefined) return `${a ?? s.slice(0, i)}: ${b ?? s.slice(i + 2)}` }
  for (let k = s.indexOf('. '); k > 0; k = s.indexOf('. ', k + 1)) { const a = luget[acar(s.slice(0, k + 1))], b = luget[acar(s.slice(k + 2))]; if (a !== undefined && b !== undefined) return `${a} ${b}` }
}
// Naxışın içinə düşən hissə: özü, vergüllə siyahı və ya tərcümə olunmayan ad ("Decoria")
const parca = (s: string): string => tap(s) ?? (s.includes(', ') ? s.split(', ').map((x) => tap(x) ?? x).join(', ') : s)

if (g.__EKSIK) (g as { __TEMIZLE?: () => void }).__TEMIZLE = () => yaddas.clear() // yalnız build

/** Azərbaycanca mətni səhifənin dilinə çevirir. Tapılmasa mətn olduğu kimi qalır (build siyahısını verir). */
export function t(s: string): string {
  if (DIL === 'az' || !s) return s
  const h = yaddas.get(s)
  if (h !== undefined) return h
  const temiz = s.replace(/\u00ad/g, ''), oz = temiz.trim()
  let n = s
  if (/[a-zəğıöşüç]{2}/i.test(oz) && !/[а-я]/i.test(oz)) {
    const v = tap(oz)
    if (v !== undefined) n = temiz.slice(0, temiz.indexOf(oz)) + v + temiz.slice(temiz.indexOf(oz) + oz.length)
    else g.__EKSIK?.add(oz)
  }
  if (yaddas.size > 6000) yaddas.clear()
  yaddas.set(s, n)
  return n
}
/** /yol → səhifənin dilindəki yol. Demolar və fayllar bir dildədir. */
/** Səhifənin bu dildə versiyası yoxdursa (build qeyd edir), link Azərbaycanca səhifəyə gedir. */
export const yox = (p: string, d: Dil = DIL) => !!g.__YOX?.[d]?.includes(p.split('#')[0])
export const yol = (p: string, d: Dil = DIL) => {
  if (yox(p, d) || !p.startsWith('/') || p.startsWith('//') || p.startsWith('/demo') || /\.\w{2,5}$/.test(p)) return p
  const q = d === 'az' ? '' : `/${d}`, [ad, bol] = p.split('#')
  if (d === 'ru' && p !== '/' && RU_CUT[ad]) return RU_CUT[ad] + (bol ? `#${bol}` : '') // rus axtarışına uyğun ünvanı olan səhifələr
  return p === '/' ? q || '/' : p.startsWith('/#') ? (q || '/') + p.slice(1) : q + p
}
/** Rusca xüsusi ünvandan (/crm-sistema) Azərbaycanca ünvana (/crm-sistemi) */
export const esas = (p: string) => (DIL === 'ru' && Object.keys(RU_CUT).find((a) => RU_CUT[a] === `/ru${p}`)) || p
/** JSON-LD və başqa obyektlər üçün: içindəki bütün mətnlər və sayt linkləri. */
export function T<X>(x: X): X {
  if (DIL === 'az') return x
  const git = (v: unknown, k = ''): unknown => {
    if (typeof v === 'string') {
      if (k === 'inLanguage') return DIL
      if (v.startsWith(SAYT)) return v.includes('/#') ? v : SAYT + yol(v.slice(SAYT.length) || '/')
      return k.startsWith('@') || k === 'availableLanguage' || k === 'telephone' || k === 'email' ? v : t(v)
    }
    if (Array.isArray(v)) return v.map((y) => git(y, k))
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).filter(([a]) => a !== 'keywords').map(([a, b]) => [a, git(b, a)]))
    return v
  }
  return git(x) as X
}
export const ld = (x: unknown) => JSON.stringify(T(x))
