import { WHATSAPP } from '../../data/vot'
import { t } from '../../dil'
import { SEXSI_HEDD, sexsiBrend, sexsiQiymet, qiymetler, type Sechim } from '../../data/smmPaketler'

// Şəxsi brend: Reels, post və story sayını müştəri özü seçir
const AD: Record<keyof Sechim, string> = { reels: 'Reels', post: 'post', story: 'story' }
// eslint-disable-next-line react-refresh/only-export-components
export const sexsiLink = (s: Sechim, q = qiymetler) => {
  const n = sexsiQiymet(s, q)
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent([`${t('Salam, VOT! Şəxsi brend paketimi seçdim.')}`, `Reels: ${s.reels}`, `${t('Post')}: ${s.post}`, `${t('Story')}: ${s.story}`, n !== null && `${t('Cəmi')}: ${n} ₼`].filter(Boolean).join('\n'))}`
}
export function SexsiSecim({ s, set }: { s: Sechim; set: (s: Sechim) => void }) {
  return (
    <fieldset className="v-ss"><legend>Sayları özünüz seçin</legend>
      {(Object.keys(AD) as (keyof Sechim)[]).map((k) => {
        const [az, cox, add] = SEXSI_HEDD[k], n = s[k], qoy = (v: number) => set({ reels: s.reels, post: s.post, story: s.story, [k]: Math.min(cox, Math.max(az, v)) })
        return <div key={k}><button type="button" aria-label={`Azalt: ${AD[k]}`} disabled={n <= az} onClick={() => qoy(n - add)}>−</button><output><b>{n}</b><span>{AD[k]}</span></output><button type="button" aria-label={`Artır: ${AD[k]}`} disabled={n >= cox} onClick={() => qoy(n + add)}>+</button></div>
      })}
    </fieldset>
  )
}
// eslint-disable-next-line react-refresh/only-export-components
export const SEXSI_ILK: Sechim = { reels: sexsiBrend.reels, post: sexsiBrend.post, story: sexsiBrend.story }
