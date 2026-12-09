import { Link } from 'react-router'
import { seoXidmetler } from '../data/seoXidmetler'

export default function NotFound() {
  return (
    <div className="relative px-6 flex flex-col items-center justify-center min-h-[75vh] text-center pt-28 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#030712_100%)] z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[30vh] bg-mor/5 blur-[120px] rounded-full z-0" />

      <div className="max-w-xl z-10">
        <div className="text-8xl font-semibold font-heading text-transparent bg-clip-text bg-gradient-to-r from-mor to-glow-end mb-4 tracking-tighter">
          404
        </div>

        <h1 className="font-heading text-3xl font-semibold text-white mb-4">
          Səhifə Tapılmadı
        </h1>

        <p className="text-sm sm:text-base text-boz font-light mb-8 leading-relaxed">
          Axtardığınız səhifə mövcud deyil və ya ünvan dəyişib. Ana səhifəyə qayıda və ya əsas xidmətlərimizə baxa bilərsiniz.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center font-semibold rounded-full active:scale-95 transition-all duration-200 cursor-pointer text-center px-7 py-3.5 text-sm sm:text-base bg-gradient-to-r from-mor to-glow-end hover:brightness-110 text-white shadow-xl shadow-mor/20"
        >
          Ana Səhifəyə Qayıt
        </Link>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="font-mono text-xs text-boz mb-4">populyar xidmət səhifələri</p>
          <div className="flex flex-wrap justify-center gap-2">
            {seoXidmetler.map((x) => (
              <Link
                key={x.slug}
                to={`/${x.slug}`}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-300 hover:border-mor/50 hover:text-white transition-colors"
              >
                {x.ad}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
