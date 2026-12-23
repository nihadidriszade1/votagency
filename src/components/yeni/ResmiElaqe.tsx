import { Link } from 'react-router'
import { TEL_GOSTER, TEL_URL } from './Qabiq'
import { INSTAGRAM, LINKEDIN, TIKTOK, UNVAN, waLink } from '../../data/vot'

// Xidmət və məsləhət səhifələrində bir baxışda: kim, nömrə, ünvan, hesablar.
export default function ResmiElaqe({ movzu }: { movzu: string }) {
  const yeni = { target: '_blank', rel: 'noopener' }
  return (
    <section className="v-sec v-resmi" aria-labelledby="resmi">
      <div className="v-wrap">
        <h2 id="resmi" className="v-h2">VOT Agency ilə birbaşa əlaqə</h2>
        <dl>
          <div><dt>Telefon və WhatsApp</dt><dd><a href={TEL_URL}>{TEL_GOSTER}</a></dd></div>
          <div><dt>Ofis</dt><dd>{UNVAN}</dd></div>
          <div><dt>Yazın</dt><dd><a href={waLink(`Salam, VOT! "${movzu}" ilə bağlı sualım var.`)} {...yeni}>WhatsApp</a></dd></div>
          <div><dt>İzləyin</dt><dd><a href={LINKEDIN} {...yeni}>LinkedIn</a><a href={INSTAGRAM} {...yeni}>Instagram</a><a href={TIKTOK} {...yeni}>TikTok</a></dd></div>
        </dl>
        <Link className="v-link" to="/elaqe">Bütün rəsmi əlaqə məlumatı</Link>
      </div>
    </section>
  )
}
