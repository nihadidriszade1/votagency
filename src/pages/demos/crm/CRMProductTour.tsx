import { useState, useEffect, useRef, useCallback } from 'react';
import { X, ChevronRight, Lightbulb, ArrowRight } from 'lucide-react';

// ─── Tiplər ───────────────────────────────────────────────────────────────────
interface TourStep {
  id: number;
  targetId?: string;
  view?: string;
  title: string;
  body: string;
  cta?: string;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'auto';
  isModal?: boolean;
  isFinal?: boolean;
}

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface CRMProductTourProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onComplete: () => void;
  autoStart?: boolean;
}

// ─── Tur Addımları ────────────────────────────────────────────────────────────
const TOUR_STEPS: TourStep[] = [
  {
    id: 1,
    title: 'CRM-ə Xoş Gəlmisiniz',
    body: 'Bu tam interaktiv bir demodur — sadə slayd deyil. Növbəti 90 saniyədə real bir biznesin necə nizamlı işlədiyini, daha çox müqavilə bağladığını və xaossuz necə idarə olunduğunu görəcəksiniz. Başlamaq üçün düyməyə basın.',
    cta: 'Turu Başlat',
    isModal: true,
  },
  {
    id: 2,
    targetId: 'crm-sidebar',
    view: 'dashboard',
    title: 'Əməliyyat Mərkəziniz',
    body: 'Bu panel komandanızın bütün biznes bölmələrini — leadləri, sövdələşmələri, tapşırıqları, fakturaları və hesabatları — bir yerdən idarə etdiyi yerdir. Beş ayrı proqram arasında gəzməyə son.',
    position: 'right',
  },
  {
    id: 3,
    targetId: 'crm-metric-cards',
    view: 'dashboard',
    title: 'Biznesiniz Bir Baxışda',
    body: 'Ümumi satış kanalı dəyərini, uğur faizini və bu gün diqqət tələb edən məsələləri — heç bir cədvəl açmadan, anında görürsünüz. Bu rəqəmlər komanda işlədikcə avtomatik yenilənir.',
    position: 'bottom',
  },
  {
    id: 4,
    targetId: 'crm-inbox-content',
    view: 'inbox',
    title: 'Bütün Leadlər Bir Yerdə',
    body: 'Instagram, WhatsApp, Facebook Ads və veb-saytınızdan gələn müraciətlər buraya avtomatik düşür. Heç bir lead gözardı edilmir, heç kim cavab verməyi unutmur.',
    position: 'bottom',
  },
  {
    id: 5,
    targetId: 'crm-contacts-table',
    view: 'contacts',
    title: 'Müştəri Verilənlər Bazası',
    body: 'Hər müştəri və leadın əlaqə məlumatları, keçmiş yazışmaları, sövdələşmələri və qeydləri burada — bir kliklə əlçatan. Artıq "o nömrə kimdədir?" sualına yer yoxdur.',
    position: 'top',
  },
  {
    id: 6,
    targetId: 'crm-lead-score-badge',
    view: 'contacts',
    title: 'Avtomatik Lead Reytinqi',
    body: 'CRM hər leadi avtomatik qiymətləndirir: komandanız indi kimin almağa ən hazır olduğunu bilir. Vaxtı ən doğru insanlara sərf edin — ən çox səs-küy çıxaranlara yox.',
    position: 'right',
  },
  {
    id: 7,
    targetId: 'crm-pipeline-board',
    view: 'pipeline',
    title: 'Satış Kanalınız',
    body: 'Hər sövdələşmənin hansı mərhələdə olduğunu bir lövhədə görürsünüz — nəyin yeni olduğunu, nəyin bağlanmağa yaxın olduğunu, nəyin dayandığını. Gəlir axınınız real vaxtda qarşınızdadır.',
    position: 'top',
  },
  {
    id: 8,
    targetId: 'crm-rules-content',
    view: 'rules',
    title: 'Özü-Özünü Tətbiq Edən Qaydalar',
    body: 'Öz iş qaydalarınızı müəyyən edin — məsələn, imzalanmış müqavilə olmadan sövdə növbəti mərhələyə keçə bilməsin. Sistem bunu avtomatik tətbiq edir, bahalı səhvlərin qarşısını əvvəlcədən alır.',
    position: 'right',
  },
  {
    id: 9,
    targetId: 'crm-activities-content',
    view: 'activities',
    title: 'Heç Nə Gözardı Edilmir',
    body: 'Hər zəng, e-poçt, görüş və izləmə tapşırığı planlaşdırılır, izlənilir və uyğun şəxsə həvalə edilir. Müddəti çatanda doğru komanda üzvü avtomatik xəbərdar olur — bəhanə yeri qalmır.',
    position: 'top',
  },
  {
    id: 10,
    targetId: 'crm-automations-content',
    view: 'automations',
    title: 'Biznesiniz Avtopilotda',
    body: 'Yeni leadlər avtomatik təyin edilir. Dayanan sövdələşmələr bayraqlanır. İzləmə tapşırıqları heç kim xatırlamadan tetiklənir. Komandanız satışa vaxt ayırır, inzibati işə yox.',
    position: 'right',
  },
  {
    id: 11,
    targetId: 'crm-reports-content',
    view: 'reports',
    title: 'Həqiqi Rəqəmlər, Həqiqi Qərarlar',
    body: 'Hansı marketinq kanalının ödənişli müştəri gətirdiyini, növbəti ay nə qədər gəlir gözlənildiyini, komandada kimin ən yaxşı nəticə göstərdiyini görürsünüz. Biznesinizi hissə ilə yox, məlumatla idarə edin.',
    position: 'top',
  },
  {
    id: 12,
    title: 'Bu Yalnız Bir Önizləmədir',
    body: 'Az əvvəl gördüklərinizin hamısı — çox kanallı lead toplanması, rol əsaslı giriş, tətbiq olunan iş qaydaları, avtomatlaşdırılmış iş axınları və real vaxtlı hesabatlar — SİZİN biznesinizin necə işlədiyinə uyğun olaraq sıfırdan qurula bilər. Şablon deyil. Sizin prosesinizə, komandanıza və məqsədlərinizə tam uyğun bir sistem.',
    cta: 'Bizimlə Əlaqə Saxlayın',
    isModal: true,
    isFinal: true,
  },
];

// ─── Spotlight Örtüyü ─────────────────────────────────────────────────────────
function SpotlightOverlay({ rect, visible }: { rect: SpotlightRect | null; visible: boolean }) {
  if (!rect || !visible) return null;
  const PAD = 10;
  const r = { top: rect.top - PAD, left: rect.left - PAD, width: rect.width + PAD * 2, height: rect.height + PAD * 2 };
  return (
    <svg className="fixed inset-0 pointer-events-none" style={{ zIndex: 49999, width: '100vw', height: '100vh' }} aria-hidden="true">
      <defs>
        <mask id="tour-spotlight-mask">
          <rect width="100%" height="100%" fill="white" />
          <rect x={r.left} y={r.top} width={r.width} height={r.height} rx="12" ry="12" fill="black" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="rgba(20,18,24,0.45)" mask="url(#tour-spotlight-mask)" />
      <rect x={r.left} y={r.top} width={r.width} height={r.height} rx="12" ry="12" fill="none" stroke="#5B2EE5" strokeWidth="2" opacity="0.8" className="tour-pulse-ring" />
    </svg>
  );
}

// ─── Tooltip Kartı ────────────────────────────────────────────────────────────
function TooltipCard({
  step, stepIndex, totalSteps, rect, onNext, onSkip, transitioning,
}: {
  step: TourStep; stepIndex: number; totalSteps: number;
  rect: SpotlightRect | null; onNext: () => void; onSkip: () => void; transitioning: boolean;
}) {
  const TOOLTIP_W = 344;
  const TOOLTIP_H_EST = 230;
  const GAP = 18;
  let style: React.CSSProperties = {};

  if (rect) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pos = step.position || 'auto';
    let top = 0, left = 0;
    if (pos === 'bottom' || (pos === 'auto' && rect.top + rect.height + GAP + TOOLTIP_H_EST < vh)) {
      top = rect.top + rect.height + GAP; left = rect.left + rect.width / 2 - TOOLTIP_W / 2;
    } else if (pos === 'top' || (pos === 'auto' && rect.top - TOOLTIP_H_EST - GAP > 0)) {
      top = rect.top - TOOLTIP_H_EST - GAP; left = rect.left + rect.width / 2 - TOOLTIP_W / 2;
    } else if (pos === 'right' || (pos === 'auto' && rect.left + rect.width + GAP + TOOLTIP_W < vw)) {
      top = rect.top + rect.height / 2 - TOOLTIP_H_EST / 2; left = rect.left + rect.width + GAP;
    } else {
      top = rect.top + rect.height / 2 - TOOLTIP_H_EST / 2; left = rect.left - TOOLTIP_W - GAP;
    }
    left = Math.max(16, Math.min(left, vw - TOOLTIP_W - 16));
    top = Math.max(80, Math.min(top, vh - TOOLTIP_H_EST - 16));
    style = { position: 'fixed', top, left, width: TOOLTIP_W };
  } else {
    style = {
      position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      width: step.isFinal ? 480 : 420, maxWidth: 'calc(100vw - 32px)',
    };
  }

  const progressPct = ((stepIndex + 1) / totalSteps) * 100;

  return (
    <div
      role="dialog" aria-modal="true" aria-labelledby="tour-step-title"
      style={{ ...style, zIndex: 50001, opacity: transitioning ? 0 : 1, transition: 'opacity 0.28s ease' }}
      className={`relative bg-[#FFFFFF] rounded-2xl shadow-2xl ${step.isFinal ? 'p-8' : 'p-6 border border-[#5B2EE5]/35'}`}
    >
      {/* Son addım: gradient kənar */}
      {step.isFinal && (
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
          <div style={{ position: 'absolute', inset: 0, padding: '1.5px', background: 'linear-gradient(135deg,#5B2EE5,#0E9384)', borderRadius: '1rem' }}>
            <div style={{ background: '#FFFFFF', width: '100%', height: '100%', borderRadius: 'calc(1rem - 1.5px)' }} />
          </div>
        </div>
      )}

      {/* Bağla düyməsi */}
      <button onClick={onSkip} className="absolute top-4 right-4 text-slate-500 hover:text-slate-600 transition-colors cursor-pointer" aria-label="Turu keç">
        <X size={15} />
      </button>

      {/* İrəliləmə çubuğu */}
      <div className="w-full h-0.5 bg-black/[0.05] rounded-full mb-5 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${progressPct}%`, background: 'linear-gradient(90deg,#5B2EE5,#0E9384)' }} />
      </div>

      {/* Sayğac + nöqtələr */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">{stepIndex + 1} / {totalSteps}</span>
        {!step.isModal && (
          <span className="flex items-center gap-1">
            {TOUR_STEPS.map((_, i) => (
              <span key={i} className="transition-all duration-300 rounded-full" style={{
                width: i === stepIndex ? '16px' : '6px', height: '6px',
                background: i === stepIndex ? '#5B2EE5' : i < stepIndex ? 'rgba(91,46,229,0.4)' : 'rgba(0,0,0,0.06)',
              }} />
            ))}
          </span>
        )}
      </div>

      {/* Son addım ikonu */}
      {step.isFinal && (
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-lg" style={{ background: 'linear-gradient(135deg,#5B2EE5,#0E9384)', boxShadow: '0 8px 24px rgba(91,46,229,0.35)' }}>
          <Lightbulb size={24} className="text-slate-900" />
        </div>
      )}

      {/* Başlıq */}
      <h3 id="tour-step-title" className={`font-black text-slate-900 leading-tight mb-3 font-heading ${step.isFinal ? 'text-2xl' : 'text-[17px]'}`}>
        {step.title}
      </h3>

      {/* Mətn */}
      <p className={`text-slate-500 leading-relaxed ${step.isFinal ? 'text-sm mb-7' : 'text-[13px] mb-5'}`}>
        {step.body}
      </p>

      {/* Düymələr */}
      {step.isFinal ? (
        <div className="space-y-3">
          <a
            href="/#elaqe"
            onClick={(e) => {
              e.preventDefault();
              onSkip();
              setTimeout(() => { window.location.href = '/#elaqe'; }, 100);
            }}
            className="flex items-center justify-center gap-2.5 w-full py-4 px-6 text-slate-900 text-sm font-black rounded-xl transition-all duration-200 cursor-pointer"
            style={{ background: 'linear-gradient(135deg,#5B2EE5,#4320C4)', boxShadow: '0 0 28px rgba(91,46,229,0.45), 0 4px 20px rgba(91,46,229,0.2)' }}
          >
            Bizimlə Əlaqə Saxlayın — CRM Quraq
            <ArrowRight size={16} />
          </a>
          <button onClick={onSkip} className="w-full py-2.5 text-slate-600 hover:text-slate-600 text-xs font-semibold transition-colors cursor-pointer">
            Bağla və demonu araşdırmağa davam et
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <button onClick={onSkip} className="text-slate-600 hover:text-slate-600 text-xs font-semibold transition-colors cursor-pointer">
            Turu keç
          </button>
          <button
            onClick={onNext} disabled={transitioning}
            className="flex items-center gap-1.5 px-5 py-2.5 text-slate-900 text-xs font-black rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50"
            style={{ background: '#5B2EE5', boxShadow: '0 4px 16px rgba(91,46,229,0.3)' }}
          >
            {step.cta || 'Davam Et'}
            <ChevronRight size={13} />
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Əsas İxrac ───────────────────────────────────────────────────────────────
export default function CRMProductTour({ currentView, setCurrentView, onComplete, autoStart = false }: CRMProductTourProps) {
  const [active, setActive] = useState(autoStart);
  const [stepIdx, setStepIdx] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState<SpotlightRect | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const rafRef = useRef<number | null>(null);
  const currentStep = TOUR_STEPS[stepIdx];

  const measureTarget = useCallback((targetId: string | undefined) => {
    if (!targetId) { setSpotlightRect(null); return; }
    const el = document.getElementById(targetId);
    if (!el) { setSpotlightRect(null); return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const r = el.getBoundingClientRect();
    setSpotlightRect({ top: r.top, left: r.left, width: r.width, height: r.height });
  }, []);

  // Spotlight aktiv olduqda canlı ölçmə döngüsü
  useEffect(() => {
    if (!active || currentStep.isModal) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    const loop = () => {
      const el = currentStep.targetId ? document.getElementById(currentStep.targetId) : null;
      if (el) {
        const r = el.getBoundingClientRect();
        setSpotlightRect({ top: r.top, left: r.left, width: r.width, height: r.height });
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [active, currentStep]);

  // Addım dəyişdikdə: görünüşü dəyiş, sonra ölç
  useEffect(() => {
    if (!active) return;
    const step = TOUR_STEPS[stepIdx];
    const delay = step.view && step.view !== currentView ? 480 : 120;
    if (step.view && step.view !== currentView) setCurrentView(step.view as any);
    const t = setTimeout(() => measureTarget(step.targetId), delay);
    return () => clearTimeout(t);
  }, [active, stepIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  // Escape düyməsi
  useEffect(() => {
    if (!active) return;
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') endTour(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  const startTour = () => { setStepIdx(0); setActive(true); };
  const endTour = () => { setActive(false); setSpotlightRect(null); onComplete(); };
  const goNext = () => {
    if (stepIdx >= TOUR_STEPS.length - 1) { endTour(); return; }
    setTransitioning(true);
    setTimeout(() => { setStepIdx(p => p + 1); setTransitioning(false); }, 300);
  };

  if (!active) {
    return (
      <button
        onClick={startTour}
        title="Rehbərli turu başlat"
        aria-label="Rehbərli məhsul turunu başlat"
        className="fixed bottom-6 right-6 z-[49998] w-14 h-14 rounded-full text-slate-900 flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer group"
        style={{ background: '#5B2EE5', boxShadow: '0 0 20px rgba(91,46,229,0.5), 0 4px 20px rgba(91,46,229,0.3)' }}
      >
        <Lightbulb size={22} />
        <span className="absolute right-16 bg-[#FFFFFF] border border-[#E4E4E0] text-slate-900 text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl">
          ? Turu Başlat
        </span>
      </button>
    );
  }

  return (
    <>
      <style>{`
        @keyframes tour-pulse { 0%,100%{opacity:.75;stroke-width:2} 50%{opacity:.3;stroke-width:1} }
        .tour-pulse-ring { animation: tour-pulse 2.2s ease-in-out infinite; }
        @media(prefers-reduced-motion:reduce){.tour-pulse-ring{animation:none}}
      `}</style>

      {/* Əməliyyat bloklayıcı */}
      <div className="fixed inset-0" style={{ zIndex: 49998 }} onClick={e => e.stopPropagation()} aria-hidden="true" />

      {/* Spotlight SVG */}
      {!currentStep.isModal && <SpotlightOverlay rect={spotlightRect} visible />}

      {/* Modal addımlar üçün arxa plan */}
      {currentStep.isModal && (
        <div className="fixed inset-0" style={{ zIndex: 50000, background: 'rgba(20,18,24,0.45)', backdropFilter: 'blur(4px)' }} aria-hidden="true" />
      )}

      {/* Tooltip / Modal kartı */}
      <TooltipCard
        step={currentStep}
        stepIndex={stepIdx}
        totalSteps={TOUR_STEPS.length}
        rect={currentStep.isModal ? null : spotlightRect}
        onNext={goNext}
        onSkip={endTour}
        transitioning={transitioning}
      />

      {/* Çıxış düyməsi (spotlight addımlarında görünür) */}
      {!currentStep.isModal && (
        <button
          onClick={endTour}
          title="Turdan çıx"
          aria-label="Məhsul turundan çıx"
          className="fixed bottom-6 right-6 z-[50002] w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#E4E4E0] hover:border-slate-300 text-slate-500 hover:text-slate-900 flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer"
        >
          <X size={17} />
        </button>
      )}
    </>
  );
}
