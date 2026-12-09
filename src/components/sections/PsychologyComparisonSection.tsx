import { useScrollReveal } from '../../hooks/useScrollReveal'

const OLD_WAY = [
  {
    title: 'Dağınıq icraçılar, vahid strategiya yoxdur',
    desc: 'SMM ayrı, sayt ayrı, reklam ayrı adamda olanda brend mesajı qırılır və məsuliyyət itir.',
  },
  {
    title: 'Boost düyməsi ilə yanan büdcə',
    desc: 'A/B test, piksel və retargeting olmadan edilən reklamlar yalnız bəyənmə gətirir — satış yox.',
  },
  {
    title: 'Google-da görünməyən ağır sayt',
    desc: 'Texniki SEO və açar söz arxitekturası olmayan sayt müştəriləri birbaşa rəqiblərə ötürür.',
  },
  {
    title: 'WhatsApp və DM-də itən müştərilər',
    desc: 'Gecə və ya sıx saatda cavabsız qalan müraciətlərin 60%-i bir daha geri dönmür.',
  },
]

const VOT_WAY = [
  {
    title: 'Bir mərkəz, bir strateji yol xəritəsi',
    desc: 'SMM, Reels, Google SEO, veb-sayt, CRM və AI vahid SWOT analiz əsasında eyni komanda ilə idarə olunur.',
  },
  {
    title: 'Ölçülən performans & həftəlik ROI hesabatı',
    desc: 'Hər manatın neçə müraciət və satış gətirdiyi real rəqəmlərlə ölçülür, CPL orta hesabla 30% azalır.',
  },
  {
    title: 'Google-da ön sıralar üçün SSR & Schema SEO',
    desc: 'Sürətli açılan, strukturlu məlumatlı və yüksək niyyətli açar sözlərlə orqanik müştəri axını qurulur.',
  },
  {
    title: '24/7 AI agent + sıfır itkili CRM hunisi',
    desc: 'Hər Instagram DM, WhatsApp mesajı və sayt formu saniyələr içində cavablanır və CRM-ə düşür.',
  },
]

export default function PsychologyComparisonSection() {
  const [ref, revealed] = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      aria-labelledby="ferqimiz-basliq"
      className={`py-20 md:py-28 px-6 border-t border-border-rengi/30 relative transition-all duration-1000 ${
        revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="mono-pill mb-4">niyə vot agency?</span>
          <h2 id="ferqimiz-basliq" className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.05]">
            Büdcəniz xərclənməsin — <span className="vurgu font-normal">investisiyaya çevrilsin</span>
          </h2>
          <p className="mt-4 text-boz text-base sm:text-lg leading-relaxed">
            Əksər bizneslər reklamda pul itirmir, sistemin qırıq olmasına görə müraciət itirir. Fərqi aydın görün.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Traditional / Loss column */}
          <div className="rounded-3xl border border-rose-500/15 bg-gradient-to-b from-rose-950/15 via-[#090f1e]/80 to-[#060a14] p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.06]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400">köhnə yanaşma</span>
                <h3 className="text-xl font-semibold text-white mt-1">Dağınıq frilanserlər & Plansız reklam</h3>
              </div>
              <span className="w-9 h-9 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-400 flex items-center justify-center font-mono text-sm shrink-0">
                ✕
              </span>
            </div>

            <ul className="space-y-5 list-none">
              {OLD_WAY.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="mt-1 w-5 h-5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-400 flex items-center justify-center text-[11px] shrink-0">
                    ✕
                  </span>
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-slate-200">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-boz font-light mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* VOT Ecosystem column */}
          <div className="rounded-3xl border border-mor/40 bg-gradient-to-b from-mor/15 via-[#0b1224]/90 to-[#060a14] p-7 sm:p-9 shadow-[0_20px_70px_-30px_rgba(139,92,246,0.45)] relative overflow-hidden">
            <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-mor/20 blur-3xl" />

            <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10 relative z-10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">vot ekosistemi</span>
                <h3 className="text-xl font-semibold text-white mt-1">VOT Agency — Bir mərkəz, ölçülən nəticə</h3>
              </div>
              <span className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center font-mono text-sm shrink-0">
                ✓
              </span>
            </div>

            <ul className="space-y-5 list-none relative z-10">
              {VOT_WAY.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="mt-1 w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center text-[11px] shrink-0">
                    ✓
                  </span>
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-white">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-light mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
