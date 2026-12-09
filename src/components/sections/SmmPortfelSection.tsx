import { useEffect, useRef, useState } from 'react'
import { useSiteData } from '../../context/SiteDataContext'

// VOT Agency — "SMM xidmətlərimiz: gördüyümüz işlər" portfel bölməsi.
// Videolar (6): public/portfel/<ad>.mp4 + <ad>.jpg (720×1280).

type PortfelKateqoriya = 'all' | 'reels' | 'brand' | 'animasiya'
type Is = { ad: string; musteri: string; nov: string; kat: Exclude<PortfelKateqoriya, 'all'> }

const ISLER: Is[] = [
  { ad: 'baloglan-sadliq-sarayi', musteri: 'Baloğlan Şadlıq Sarayı', nov: 'Məkan turu · Reels', kat: 'reels' },
  { ad: 'vot-backstage', musteri: 'VOT Media — kamera arxası', nov: 'Backstage · Reels', kat: 'reels' },
  { ad: 'kolya-zinet', musteri: 'KOLYA', nov: 'Zinət brendi · Brend videosu', kat: 'brand' },
  { ad: 'talant-reqemsal-bacariq', musteri: 'Talant Tədris Mərkəzi', nov: 'Təhsil · Tanıtım', kat: 'brand' },
  { ad: 'vot-kofe-karikatura', musteri: 'VOT Media — karikatura', nov: 'Animasiya · Reels', kat: 'animasiya' },
  { ad: 'gitara-cekilis', musteri: 'Şəxsi brend', nov: 'Kontent · Reels', kat: 'reels' },
]

const FILTERS: { key: PortfelKateqoriya; label: string }[] = [
  { key: 'all', label: 'Hamısı (6)' },
  { key: 'reels', label: 'Reels & Çəkiliş' },
  { key: 'brand', label: 'Brend & Tanıtım' },
  { key: 'animasiya', label: 'Animasiya' },
]

function Kart({ is, ac }: { is: Is; ac: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.6 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <button
      type="button"
      onClick={ac}
      aria-label={`${is.musteri} — videonu səsli izlə`}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] text-left transition duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/60 hover:shadow-[0_20px_60px_-20px_rgba(139,92,246,0.55)] cursor-pointer"
    >
      <video
        ref={ref}
        src={`/portfel/${is.ad}.mp4`}
        poster={`/portfel/${is.ad}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/15 to-black/25" />

      {/* Always-visible subtle touch/sound indicator */}
      <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 border border-white/15 px-2.5 py-1 backdrop-blur-md text-[10px] font-mono text-white/90">
        <svg viewBox="0 0 24 24" className="h-3 w-3 fill-mor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
        <span>səsli izlə</span>
      </div>

      {/* Hover center play button */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-mono text-[11px] lowercase text-[#c4b5fd]">{is.nov}</p>
        <h3 className="mt-1 text-base sm:text-lg font-semibold leading-tight text-white">{is.musteri}</h3>
      </div>
    </button>
  )
}

export default function SmmPortfel() {
  const { whatsappUrl } = useSiteData()
  const [filter, setFilter] = useState<PortfelKateqoriya>('all')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filteredItems = filter === 'all' ? ISLER : ISLER.filter((item) => item.kat === filter)
  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length))
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, filteredItems.length])

  return (
    <section id="smm-portfel" aria-labelledby="smm-portfel-basliq" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mono-pill">portfel · reels & video</span>
          <h2 id="smm-portfel-basliq" className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            SMM xidmətlərimiz:{' '}
            <span className="vurgu font-normal">gördüyümüz işlər</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#9ca3af] md:text-lg">
            Ssenari, çəkiliş və montaj — hamısını öz komandamız edir. Aşağıda müştərilərimiz üçün hazırladığımız Reels videolarından
            seçmələr var: şadlıq sarayı, zinət brendi, tədris mərkəzi, animasiya reklamı və çəkilişlərimizin kamera arxası.
          </p>

          {/* Filter pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Portfel kateqoriyaları">
            {FILTERS.map((f) => {
              const selected = filter === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(f.key)
                    setActiveIndex(null)
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    selected
                      ? 'bg-mor text-white border-mor shadow-[0_0_20px_-4px_rgba(139,92,246,0.7)]'
                      : 'bg-white/[0.03] text-boz border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
          {filteredItems.map((is, idx) => (
            <Kart key={is.ad} is={is} ac={() => setActiveIndex(idx)} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <a
            href={whatsappUrl('Salam VOT Agency! Biznesimiz üçün Reels və SMM çəkilişi haqqında məlumat almaq istəyirəm.')}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-r from-mor to-glow-end px-8 py-4 font-semibold text-white shadow-[0_0_30px_-8px_rgba(139,92,246,0.6)] hover:brightness-110 transition-all"
          >
            Biznesiniz üçün də çəkək
          </a>
          <p className="text-sm text-[#9ca3af]">WhatsApp-da yazın — ilk görüşdə kontent planını pulsuz çıxarırıq.</p>
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.musteri}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-fade-in"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-[390px]">
            <video
              key={activeItem.ad}
              src={`/portfel/${activeItem.ad}.mp4`}
              poster={`/portfel/${activeItem.ad}.jpg`}
              controls
              autoPlay
              playsInline
              className="aspect-[9/16] w-full rounded-2xl bg-black border border-white/10 shadow-2xl"
            />
            <div className="absolute -top-12 inset-x-0 flex items-center justify-between">
              <span className="font-mono text-xs text-slate-300">
                {activeIndex + 1} / {filteredItems.length}
              </span>
              <div className="flex items-center gap-2">
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length)
                      }
                      aria-label="Əvvəlki video"
                      className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
                      aria-label="Növbəti video"
                      className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Bağla"
                  className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                >
                  Bağla ✕
                </button>
              </div>
            </div>
            <p className="mt-3 text-center text-sm text-white/80">
              <b className="text-white">{activeItem.musteri}</b> · {activeItem.nov}
            </p>
          </div>
        </div>
      )}

      {/* Valid Schema.org ItemList + ListItem + VideoObject */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'VOT Agency — SMM və Reels video portfeli',
            itemListElement: ISLER.map((is, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'VideoObject',
                name: `${is.musteri} — ${is.nov}`,
                description: `VOT Agency tərəfindən ${is.musteri} üçün Bakıda çəkilib montaj edilmiş peşəkar sosial media Reels videosu.`,
                thumbnailUrl: `https://www.votagency.info.az/portfel/${is.ad}.jpg`,
                contentUrl: `https://www.votagency.info.az/portfel/${is.ad}.mp4`,
                uploadDate: '2026-11-13',
                inLanguage: 'az',
                publisher: { '@id': 'https://www.votagency.info.az/#agency' },
              },
            })),
          }),
        }}
      />
    </section>
  )
}
