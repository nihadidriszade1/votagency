import { useLocation } from 'react-router'
import NotFound from './NotFound'
import XidmetSehifesi from './XidmetSehifesi'
import RehberSehifesi from './RehberSehifesi'
import IslerSehifesi from './IslerSehifesi'
import MeslehetlerSehifesi from './MeslehetlerSehifesi'
import ElaqeSehifesi from './ElaqeSehifesi'
import ReySehifesi from './ReySehifesi'
import MexfilikSehifesi from './MexfilikSehifesi'
import { seoXidmetler } from '../data/seoXidmetler'
import { rehberler } from '../data/rehberler'
import PaketSehifesi from './PaketSehifesi'
import IzahSehifesi from './IzahSehifesi'
import { izahlar } from '../data/izahlar'
import { paketSehifeleri } from '../data/paketSehifeleri'

// Ana səhifədən başqa bütün Azərbaycanca səhifələr. Ayrıca hissə kimi yüklənir ki, ana səhifə tez açılsın.
export default function Daxili() {
  const slug = useLocation().pathname.replace(/^\/|\/$/g, '')
  const x = seoXidmetler.find((s) => s.slug === slug)
  if (x) return <XidmetSehifesi key={slug} x={x} />
  const r = rehberler.find((s) => s.slug === slug)
  if (r) return <RehberSehifesi key={slug} r={r} />
  const pk = paketSehifeleri.find((s) => s.slug === slug)
  if (pk) return <PaketSehifesi key={slug} m={pk} />
  const iz = izahlar.find((s) => s.slug === slug)
  if (iz) return <IzahSehifesi key={slug} m={iz} />
  if (slug === 'gorduyumuz-isler') return <IslerSehifesi />
  if (slug === 'meslehetler') return <MeslehetlerSehifesi />
  if (slug === 'elaqe') return <ElaqeSehifesi />
  if (slug === 'rey') return <ReySehifesi />
  if (slug === 'mexfilik') return <MexfilikSehifesi />
  return <NotFound />
}
