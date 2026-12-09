import { useState, useMemo } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import Button from '../ui/Button'

interface EstimatorProps {
  onApplyPlan: (payload: { serviceKey: string; summary: string; estimatedBudget: string }) => void
}

const MODULES = [
  { id: 'smm', label: 'SMM & Reels Çəkilişi', baseMin: 350, baseMax: 650, weeks: 2, boost: 2.2 },
  { id: 'seo', label: 'Google SEO Optimizasiya', baseMin: 250, baseMax: 500, weeks: 3, boost: 2.6 },
  { id: 'web', label: 'Veb-sayt / E-ticarət', baseMin: 400, baseMax: 950, weeks: 3, boost: 2.0 },
  { id: 'ads', label: 'Target & Google Ads', baseMin: 200, baseMax: 400, weeks: 1, boost: 2.4 },
  { id: 'crm', label: 'CRM & 24/7 AI Çatbot', baseMin: 350, baseMax: 750, weeks: 2, boost: 2.5 },
] as const

const SCALES = [
  { id: 'startup', label: 'Startap / Yeni Biznes', mult: 0.8, desc: 'Sürətli başlanğıc və ilk müştəri axını' },
  { id: 'growth', label: 'Böyüyən Biznes', mult: 1.0, desc: 'Sabit satış artımı və bazarda liderlik' },
  { id: 'enterprise', label: 'Korporativ / Şəbəkə', mult: 1.35, desc: 'Tam avtomatlaşdırma və çoxkanallı miqyas' },
] as const

export default function GrowthEstimatorSection({ onApplyPlan }: EstimatorProps) {
  const [ref, revealed] = useScrollReveal<HTMLElement>()
  const [selected, setSelected] = useState<string[]>(['seo', 'smm'])
  const [scaleId, setScaleId] = useState<(typeof SCALES)[number]['id']>('growth')

  const toggleModule = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev
      }
      return [...prev, id]
    })
  }

  const estimate = useMemo(() => {
    const scale = SCALES.find((s) => s.id === scaleId) ?? SCALES[1]
    const items = MODULES.filter((m) => selected.includes(m.id))
    const bundleDiscount = items.length >= 3 ? 0.88 : items.length === 2 ? 0.94 : 1

    const minAzn = Math.round((items.reduce((acc, i) => acc + i.baseMin, 0) * scale.mult * bundleDiscount) / 50) * 50
    const maxAzn = Math.round((items.reduce((acc, i) => acc + i.baseMax, 0) * scale.mult * bundleDiscount) / 50) * 50
    const maxWeeks = Math.max(...items.map((i) => i.weeks))
    const growthMin = Math.min(6, Math.max(2, Math.round(items.length * 1.3 + 1)))
    const growthMax = Math.min(10, growthMin + 3)

    return {
      scale,
      items,
      minAzn,
      maxAzn,
      bundleDiscountPct: Math.round((1 - bundleDiscount) * 100),
      timeline: `${maxWeeks}–${maxWeeks + 2} həftə`,
      growthRange: `${growthMin}x – ${growthMax}x`,
      budgetText: `${minAzn.toLocaleString('en-US')} – ${maxAzn.toLocaleString('en-US')} AZN`,
    }
  }, [selected, scaleId])

  const handleApply = () => {
    const serviceKey = selected.length > 1 ? 'all' : selected[0] ?? 'seo'
    const summary = `Seçilmiş paket (${estimate.scale.label}): ${estimate.items.map((i) => i.label).join(', ')}. Təxmini büdcə aralığı: ${estimate.budgetText}.`
    onApplyPlan({ serviceKey, summary, estimatedBudget: estimate.budgetText })
  }

  return (
    <section
      id="estimator"
      ref={ref}
      aria-labelledby="estimator-heading"
      className={`py-20 md:py-28 px-6 border-t border-border-rengi/30 relative transition-all duration-1000 ${
        revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="rounded-[2.2rem] border border-white/10 bg-gradient-to-br from-[#0b1224] via-[#070d1c] to-[#050814] p-7 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 right-0 w-72 h-72 rounded-full bg-mor/15 blur-[100px]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
            {/* Left controls */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <span className="mono-pill mb-4">30 saniyəlik planlayıcı</span>
                <h2 id="estimator-heading" className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
                  Biznesiniz üçün <span className="vurgu font-normal">təxmini planı</span> hesablayın
                </h2>
                <p className="mt-3 text-sm sm:text-base text-boz leading-relaxed">
                  Lazım olan istiqamətləri seçin — təxmini müddət, böyümə potensialı və paket endirimini dərhal görün.
                </p>
              </div>

              {/* Step 1: Modules */}
              <div>
                <p className="font-mono text-xs text-slate-300 uppercase tracking-wider mb-3">
                  1. Hansı xidmətlər lazımdır? (bir neçəsini seçə bilərsiniz)
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {MODULES.map((m) => {
                    const active = selected.includes(m.id)
                    return (
                      <button
                        key={m.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleModule(m.id)}
                        className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center gap-2 ${
                          active
                            ? 'bg-mor/20 border-mor text-white shadow-[0_0_24px_-8px_rgba(139,92,246,0.85)]'
                            : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${active ? 'bg-mor text-white' : 'bg-white/10 text-slate-400'}`}>
                          {active ? '✓' : '+'}
                        </span>
                        <span>{m.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Step 2: Business scale */}
              <div>
                <p className="font-mono text-xs text-slate-300 uppercase tracking-wider mb-3">
                  2. Biznesinizin hazırkı miqyası
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SCALES.map((s) => {
                    const active = scaleId === s.id
                    return (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setScaleId(s.id)}
                        className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-mor/15 border-mor/70 text-white'
                            : 'bg-white/[0.02] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="text-sm font-semibold text-white">{s.label}</div>
                        <div className="text-[11px] text-boz mt-1 leading-snug">{s.desc}</div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Output Card */}
            <div className="lg:col-span-5 rounded-3xl border border-mor/30 bg-[#050915]/90 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-mor">canlı hesablama</span>
                  {estimate.bundleDiscountPct > 0 && (
                    <span className="font-mono text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                      -{estimate.bundleDiscountPct}% kompleks endirimi
                    </span>
                  )}
                </div>

                <div>
                  <span className="text-xs text-boz">Təxmini büdcə aralığı</span>
                  <div className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mt-1">
                    {estimate.budgetText}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5">
                    <span className="text-[11px] font-mono text-boz">Başlanğıc müddəti</span>
                    <div className="text-base font-semibold text-white mt-0.5">{estimate.timeline}</div>
                  </div>
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5">
                    <span className="text-[11px] font-mono text-boz">Böyümə potensialı</span>
                    <div className="text-base font-semibold text-emerald-400 mt-0.5">{estimate.growthRange}</div>
                  </div>
                </div>

                <div className="rounded-xl bg-mor/10 border border-mor/25 p-3.5 text-xs text-slate-200 leading-relaxed">
                  <strong className="text-white">Daxildir (0 ₼):</strong> Pulsuz SWOT & SEO auditi, rəqib analizi və fərdi 90 günlük Roadmap.
                </div>
              </div>

              <Button type="button" onClick={handleApply} variant="primary" size="lg" className="w-full justify-center">
                Bu planı pulsuz analizlə al →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
