import { useState } from 'react';
import DemoLayout from '../shared/DemoLayout';

interface ChartData {
  label: string;
  revenue: number;
  traffic: number;
  conversion: number;
}

const mockChartData: Record<string, ChartData[]> = {
  days7: [
    { label: 'B.e.', revenue: 1200, traffic: 450, conversion: 2.1 },
    { label: 'Ç.a.', revenue: 1500, traffic: 510, conversion: 2.5 },
    { label: 'Ç.', revenue: 950, traffic: 390, conversion: 1.8 },
    { label: 'C.a.', revenue: 2100, traffic: 620, conversion: 3.2 },
    { label: 'C.', revenue: 1800, traffic: 580, conversion: 2.9 },
    { label: 'Ş.', revenue: 3200, traffic: 980, conversion: 4.1 },
    { label: 'B.', revenue: 2800, traffic: 890, conversion: 3.8 },
  ],
  days30: [
    { label: 'Həftə 1', revenue: 9500, traffic: 3100, conversion: 2.4 },
    { label: 'Həftə 2', revenue: 12400, traffic: 4200, conversion: 2.8 },
    { label: 'Həftə 3', revenue: 15200, traffic: 5100, conversion: 3.1 },
    { label: 'Həftə 4', revenue: 18900, traffic: 6300, conversion: 3.5 },
  ]
};

export default function AnalyticsBIDemo() {
  const [selectedMetric, setSelectedMetric] = useState<'revenue' | 'traffic' | 'conversion'>('revenue');
  const [timeframe, setTimeframe] = useState<'days7' | 'days30'>('days7');

  const activeData = mockChartData[timeframe];

  // Helper to draw a custom SVG chart
  const maxValues = {
    revenue: timeframe === 'days7' ? 4000 : 25000,
    traffic: timeframe === 'days7' ? 1200 : 8000,
    conversion: 5.0
  };

  const getMetricColor = (metric: string) => {
    if (metric === 'revenue') return 'text-mor bg-mor';
    if (metric === 'traffic') return 'text-[#0891B2] bg-[#0891B2]';
    return 'text-[#2563EB] bg-[#2563EB]';
  };

  const getMetricLabel = (metric: string) => {
    if (metric === 'revenue') return 'Gəlir';
    if (metric === 'traffic') return 'Trafik (Ziyarət)';
    return 'Dönüşüm Faizi (CR)';
  };

  const formatValue = (val: number, metric: string) => {
    if (metric === 'revenue') return `${val.toLocaleString()} AZN`;
    if (metric === 'traffic') return `${val.toLocaleString()} nəfər`;
    return `${val}%`;
  };

  // Compute heights for the custom SVG bars or points
  const points = activeData.map((d, idx) => {
    const val = d[selectedMetric];
    const maxVal = maxValues[selectedMetric];
    const heightPercent = Math.min(100, (val / maxVal) * 100);
    // SVG height is 200px, so Y is calculated from top (0 is top, 200 is bottom)
    const y = 200 - (heightPercent * 180) / 100 - 10;
    const x = 50 + idx * (timeframe === 'days7' ? 90 : 180);
    return { x, y, val, label: d.label };
  });

  // SVG Line path string
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <DemoLayout
      title="Analitika və BI Dashboard"
      description="BI (Biznes Analitikası) hesabat panelləri müxtəlif departamentlərdən gələn datanı vizuallaşdırır, gəlir, vebsayt trafiki və satış konversiyası kimi KPI göstəricilərini dinamik qrafiklərlə təhlil etməyə kömək edir. Aşağıda fərqli metrikaları və zaman aralıqlarını seçərək dinamik SVG qrafikinin necə anlıq yeniləndiyini izləyin."
      ctaText="BI Sistemini Sifariş Et"
      ctaHash="#elaqe"
    >
      <div className="space-y-8">
        
        {/* KPI Selectors (Upper Row) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Revenue KPI button */}
          <button
            type="button"
            onClick={() => setSelectedMetric('revenue')}
            className={`p-6 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
              selectedMetric === 'revenue' 
                ? 'border-mor bg-mor/5 shadow-md shadow-mor/5' 
                : 'border-black/5 bg-white/25 hover:border-slate-200'
            }`}
          >
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider block">Satış Gəlirləri</span>
            <span className="text-mor text-2xl font-black font-heading block mt-2">
              {timeframe === 'days7' ? '13,850 AZN' : '56,000 AZN'}
            </span>
            <span className="text-[10px] text-emerald-600 font-bold block mt-1.5">📈 +12.4% (Ötən aya nisbətən)</span>
          </button>

          {/* Traffic KPI button */}
          <button
            type="button"
            onClick={() => setSelectedMetric('traffic')}
            className={`p-6 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
              selectedMetric === 'traffic' 
                ? 'border-[#0891B2] bg-[#0891B2]/5 shadow-md shadow-[#0891B2]/5' 
                : 'border-black/5 bg-white/25 hover:border-slate-200'
            }`}
          >
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider block">Vebsayt Trafiki</span>
            <span className="text-[#0891B2] text-2xl font-black font-heading block mt-2">
              {timeframe === 'days7' ? '5,020 nəfər' : '18,700 nəfər'}
            </span>
            <span className="text-[10px] text-emerald-600 font-bold block mt-1.5">📈 +8.2% (Ötən aya nisbətən)</span>
          </button>

          {/* Conversion KPI button */}
          <button
            type="button"
            onClick={() => setSelectedMetric('conversion')}
            className={`p-6 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
              selectedMetric === 'conversion' 
                ? 'border-[#2563EB] bg-[#2563EB]/5 shadow-md shadow-[#2563EB]/5' 
                : 'border-black/5 bg-white/25 hover:border-slate-200'
            }`}
          >
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider block">Konversiya Faizi</span>
            <span className="text-[#2563EB] text-2xl font-black font-heading block mt-2">
              {timeframe === 'days7' ? '2.93%' : '2.95%'}
            </span>
            <span className="text-[10px] text-slate-600 font-bold block mt-1.5">⚖ Stabil (CR Limit)</span>
          </button>
        </div>

        {/* Dashboard Main Board (Visual Charts & Controls) */}
        <div className="p-6 rounded-2xl bg-white/20 border border-black/5 space-y-6">
          {/* Controls bar */}
          <div className="flex justify-between items-center border-b border-black/5 pb-4 gap-4">
            <h2 className="text-slate-900 font-extrabold text-sm font-heading flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${getMetricColor(selectedMetric).split(' ')[1]}`} />
              {getMetricLabel(selectedMetric)} Qrafiki ({timeframe === 'days7' ? 'Həftəlik' : 'Aylıq'})
            </h2>
            
            <div className="flex items-center gap-1.5 bg-black/[0.03] border border-black/5 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setTimeframe('days7')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  timeframe === 'days7' ? 'bg-mor text-white' : 'text-slate-600 hover:text-white'
                }`}
              >
                7 Gün
              </button>
              <button
                type="button"
                onClick={() => setTimeframe('days30')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  timeframe === 'days30' ? 'bg-mor text-white' : 'text-slate-600 hover:text-white'
                }`}
              >
                30 Gün
              </button>
            </div>
          </div>

          {/* Premium Vector Chart Frame (SVG drawing) */}
          <div className="w-full bg-[#FFFFFF]/45 rounded-2xl border border-black/5 p-4 relative select-none">
            <svg 
              className="w-full h-[220px]" 
              viewBox={`0 0 ${timeframe === 'days7' ? '650' : '650'} 220`}
              preserveAspectRatio="none"
            >
              {/* Grid Lines */}
              <line x1="40" y1="10" x2="630" y2="10" stroke="#E4E4E0" strokeWidth="1" strokeDasharray="4" />
              <line x1="40" y1="70" x2="630" y2="70" stroke="#E4E4E0" strokeWidth="1" strokeDasharray="4" />
              <line x1="40" y1="130" x2="630" y2="130" stroke="#E4E4E0" strokeWidth="1" strokeDasharray="4" />
              <line x1="40" y1="190" x2="630" y2="190" stroke="#D4D4CF" strokeWidth="1" />

              {/* Draw Line Path */}
              {activeData.length > 0 && (
                <path 
                  d={linePath} 
                  fill="none" 
                  stroke={selectedMetric === 'revenue' ? '#6D48F0' : selectedMetric === 'traffic' ? '#0891B2' : '#2563EB'} 
                  strokeWidth="3.5" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-700 ease-in-out"
                />
              )}

              {/* Draw Data Points Circles & Text Values */}
              {points.map((p, idx) => (
                <g key={idx} className="group/point">
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r="5.5" 
                    fill="#FFFFFF"
                    stroke={selectedMetric === 'revenue' ? '#6D48F0' : selectedMetric === 'traffic' ? '#0891B2' : '#2563EB'} 
                    strokeWidth="3.5"
                    className="cursor-pointer hover:scale-125 transition-transform"
                  />
                  {/* Point Value label overlay */}
                  <text 
                    x={p.x} 
                    y={p.y - 12} 
                    textAnchor="middle" 
                    fill="#64646C" 
                    fontSize="9" 
                    fontWeight="bold"
                    className="opacity-80 font-mono"
                  >
                    {formatValue(p.val, selectedMetric).replace(' nəfər', '').replace(' AZN', '')}
                  </text>
                  
                  {/* Label under chart x-axis */}
                  <text 
                    x={p.x} 
                    y="210" 
                    textAnchor="middle" 
                    fill="#6B6B73" 
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* BI Metric Summary info */}
          <div className="flex flex-col sm:flex-row justify-between text-slate-600 text-[10px] sm:text-xs font-semibold gap-2 border-t border-black/5 pt-4">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-mor rounded-full" /> Metrika: {getMetricLabel(selectedMetric)}</span>
            <span className="flex items-center gap-1.5">⚡ Məlumat İnteqrasiya Tezliyi: 5 saniyə (Real-Time)</span>
            <span className="flex items-center gap-1.5">📈 Trend: Yüksələn xətt üzrə</span>
          </div>
        </div>

      </div>
    </DemoLayout>
  );
}
