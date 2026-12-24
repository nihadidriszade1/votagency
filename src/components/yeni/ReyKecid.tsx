import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'

// Ana səhifənin sonu: ziyarətçi özü sürüşdürüb sona çatanda 5 saniyəyə rəy səhifəsi açılır.
// Sessiyada bir dəfə olur. Yuxarı qayıtmaq, footerdə nəyəsə toxunmaq və ya "Burada qal" onu dayandırır.
// Axtarış robotları sürüşdürmür, ona görə onlarda işə düşmür.
const ACAR = 'vot-rey', QAYIT = 'vot-qayit'
const oxu = (k: string) => { try { return sessionStorage.getItem(k) } catch { return '1' } }
const yaz = (k: string, v: string | null) => { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v) } catch { /* gizli rejim */ } }

export function ReyKecid() {
  const git = useNavigate()
  const [ac, setAc] = useState(false)
  const kec = useRef(() => {})
  useEffect(() => { kec.current = () => { yaz(ACAR, '1'); yaz(QAYIT, '1'); git('/rey', { state: { son: true } }) } })

  // Rəy səhifəsindən qayıdanda yenidən səhifənin sonunda olsun
  useEffect(() => {
    if (oxu(QAYIT) !== '1' || !(history.state?.usr?.sonda)) return
    yaz(QAYIT, null)
    const son = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })
    son(); const v = [60, 250, 600].map((ms) => setTimeout(son, ms))
    const dur = () => v.forEach(clearTimeout)
    addEventListener('wheel', dur, { once: true, passive: true }); addEventListener('touchstart', dur, { once: true, passive: true })
    return () => { dur(); removeEventListener('wheel', dur); removeEventListener('touchstart', dur) }
  }, [])

  useEffect(() => {
    if (oxu(ACAR)) return
    let insan = 0
    const el = () => { insan = Date.now() }
    const bax = () => {
      const q = document.documentElement.scrollHeight - innerHeight - scrollY
      if (q > 160) return setAc(false)
      if (q > 8 || Date.now() - insan > 2500 || oxu(ACAR)) return
      const yazir = [...document.querySelectorAll<HTMLInputElement>('.s-elaqe input:not([type=checkbox]):not([type=radio]):not([type=hidden]), .s-elaqe textarea')].some((x) => x.value)
      if (!yazir && !document.querySelector('dialog[open]')) {
        history.replaceState({ ...history.state, usr: { ...history.state?.usr, sonda: true } }, '')
        setAc(true)
      }
    }
    const o = { passive: true } as const
    addEventListener('wheel', el, o); addEventListener('touchmove', el, o); addEventListener('keydown', el, o); addEventListener('scroll', bax, o)
    return () => { removeEventListener('wheel', el); removeEventListener('touchmove', el); removeEventListener('keydown', el); removeEventListener('scroll', bax) }
  }, [])

  const qal = () => { yaz(ACAR, '1'); setAc(false) }
  useEffect(() => {
    if (!ac) return
    const v = setTimeout(() => { if (!document.hidden) kec.current(); else qal() }, 5000)
    const klik = (e: Event) => { if (!(e.target as Element).closest?.('.r-kec')) qal() }
    const uzre = (e: PointerEvent) => { if (e.pointerType === 'mouse' && (e.target as Element).closest?.('.v-foot a, .v-float a')) qal() }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Tab') qal() }
    addEventListener('click', klik, true); addEventListener('pointerover', uzre); addEventListener('keydown', esc)
    return () => { clearTimeout(v); removeEventListener('click', klik, true); removeEventListener('pointerover', uzre); removeEventListener('keydown', esc) }
  }, [ac])

  if (!ac) return null
  return (
    <div className="r-kec" role="status">
      <div><b>Bizimlə işləmisiniz?</b><span>Rəy səhifəsi indi açılır.</span></div>
      <button type="button" className="v-btn v-btn--p" onClick={() => kec.current()}>Rəy yaz</button>
      <button type="button" className="v-btn v-btn--s" onClick={qal}>Burada qal</button>
      <i aria-hidden="true" />
    </div>
  )
}
