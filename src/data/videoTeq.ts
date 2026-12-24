import { butunIsler } from './vot'

// Google üçün video məlumatı: saytda ilk dərc tarixi və uzunluq (saniyə)
const MELUMAT: Record<string, [string, number]> = {
  'baloglan': ['2026-12-13', 49],
  'kolya': ['2026-12-13', 25],
  'talant-qisa-film': ['2026-12-13', 258],
  'codementor': ['2026-12-13', 24],
  'talant-pese-kurslari': ['2026-12-13', 78],
  'tecrube-proqrami': ['2026-12-13', 89],
  'video-1024': ['2026-12-13', 56],
  'sesli': ['2026-12-13', 13],
  'tanitim-2': ['2026-12-13', 19],
  'talant-reqemsal-bacariq': ['2026-12-09', 55],
  'gitara-cekilis': ['2026-12-09', 51],
  'vot-backstage': ['2026-12-09', 51],
  'vot-kofe-karikatura': ['2026-12-09', 87],
}
export const videoTeqleri = (sayt: string) => butunIsler.flatMap((v) => {
  const m = MELUMAT[v.src.split('/').pop()!.replace('.mp4', '')]
  return m ? [{ '@context': 'https://schema.org', '@type': 'VideoObject', name: `${v.musteri}: ${v.ne}`, description: `${v.ne}. Ssenari, çəkiliş və montaj: VOT Agency, Bakı.`, thumbnailUrl: sayt + v.poster, contentUrl: sayt + v.src, uploadDate: `${m[0]}T12:00:00+04:00`, duration: `PT${m[1]}S`, publisher: { '@id': `${sayt}/#agency` } }] : []
})
