import { useState } from 'react';
import DemoLayout from '../shared/DemoLayout';

interface FlowNode {
  id: string;
  type: 'trigger' | 'delay' | 'email' | 'decision';
  title: string;
  details: string;
  active: boolean;
}

const initialNodes: FlowNode[] = [
  { id: '1', type: 'trigger', title: 'Yeni Sifariş Yarandı', details: 'İstifadəçi saytda alış-veriş etdikdə', active: true },
  { id: '2', type: 'delay', title: 'Gözləmə Vaxtı', details: '1 saat gözlə', active: true },
  { id: '3', type: 'email', title: 'Təşəkkür E-poçtu', details: 'Qəbz və endirim kodu göndər', active: true },
  { id: '4', type: 'decision', title: 'Açılma Vəziyyəti', details: 'Əgər e-poçt 24 saat ərzində açılsa', active: true },
  { id: '5', type: 'email', title: 'Təkrar Təklif E-poçtu', details: 'Digər populyar məhsulları göstər', active: false },
];

export default function MarketingAutomationDemo() {
  const [nodes, setNodes] = useState<FlowNode[]>(initialNodes);
  const [selectedTemplate, setSelectedTemplate] = useState('welcome');
  const [subjectText, setSubjectText] = useState('VOT Agency-ə xoş gəldiniz!');
  const [discountPercent, setDiscountPercent] = useState('15%');

  const toggleNode = (id: string) => {
    setNodes(nodes.map(n => n.id === id ? { ...n, active: !n.active } : n));
  };

  const templates: Record<string, { subject: string; title: string; body: string; label: string }> = {
    welcome: {
      subject: 'VOT Agency-ə xoş gəldiniz!',
      title: 'Bizimlə Rəqəmsal Səyahətə Başlayın!',
      body: 'Biznesinizin rəqəmsal ekosistemini gücləndirmək üçün ilk addımı atdınız. Komandamız sizin üçün SWOT analiz hazırlamağa tam hazırdır. Aşağıdakı butona klikləyərək görüş təyin edə bilərsiniz.',
      label: 'Xoşgəldin Məktubu'
    },
    discount: {
      subject: 'Sizə xüsusi endirimimiz var!',
      title: 'İlk Sifarişinizə Xüsusi Hədiyyə!',
      body: 'CRM və ya Veb sayt hazırlanması xidmətlərimizə olan marağınız üçün təşəkkür edirik. Biznes proseslərinizi avtomatlaşdırmaqda sizə dəstək olmaq üçün xüsusi endirim kuponunuz aktivləşdirildi.',
      label: 'Endirim Kampaniyası'
    },
    nudge: {
      subject: 'Layihəniz yarımçıq qaldı?',
      title: 'Gəlin fəaliyyət planınızı tamamlayaq!',
      body: 'Biznesin rəqəmsal inkişaf strategiyası (Roadmap) üzərində işlərimizi davam etdirmək üçün menecerimiz sizinlə əlaqə saxlamaq istəyir. Təqvimi yoxlayıb uyğun vaxtı seçməyi unutmayın.',
      label: 'Xatırlatma Kampaniyası'
    }
  };

  const handleTemplateChange = (val: string) => {
    setSelectedTemplate(val);
    setSubjectText(templates[val].subject);
  };

  return (
    <DemoLayout
      title="Marketinq Avtomatlaşdırılması"
      description="Avtomatlaşdırılmış marketinq ssenariləri (drip campaigns) müştəri davranışlarına əsasən (sifariş, qeydiyyat, səbəti tərk etmə) avtomatik olaraq e-poçt və ya SMS-lərin göndərilməsini təmin edir. Aşağıda fərdi marketinq axınını sınaqdan keçirin və şablonları seçərək canlı mobil e-poçt önbaxışını izləyin."
      ctaText="Marketinqi Avtomatlaşdırın"
      ctaHash="#elaqe"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Visual Flow Builder */}
        <div className="lg:col-span-7 flex flex-col justify-between p-6 rounded-2xl bg-white/20 border border-black/5 gap-6">
          <div>
            <h2 className="text-slate-900 font-extrabold text-sm font-heading border-b border-black/5 pb-3 mb-6">Marketinq Ssenari Axını (Flow Chart)</h2>
            
            {/* Flow node stack with arrows */}
            <div className="space-y-6 relative flex flex-col items-center">
              {nodes.map((node, index) => {
                const iconColor = node.active ? 'bg-mor text-white border-mor' : 'bg-slate-100 text-slate-500 border-black/5';
                const opacity = node.active ? 'opacity-100 border-black/10' : 'opacity-50 border-black/5';
                
                return (
                  <div key={node.id} className="w-full max-w-md relative flex flex-col items-center">
                    <div className={`w-full glass-card p-4 rounded-xl border flex items-center justify-between gap-4 transition-all duration-300 ${opacity}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full border flex items-center justify-center font-bold text-xs shrink-0 shadow-md ${iconColor}`}>
                          {node.type === 'trigger' && '⚡'}
                          {node.type === 'delay' && '⏳'}
                          {node.type === 'email' && '✉'}
                          {node.type === 'decision' && '❓'}
                        </div>
                        <div>
                          <h3 className="text-slate-900 font-bold text-xs sm:text-sm leading-snug">{node.title}</h3>
                          <p className="text-slate-600 text-[10px] sm:text-xs font-light mt-0.5">{node.details}</p>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => toggleNode(node.id)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                          node.active 
                            ? 'bg-mor/10 text-mor border-mor/20 hover:bg-mor/20' 
                            : 'bg-black/[0.03] text-slate-600 border-black/5 hover:text-slate-900 hover:border-slate-200'
                        }`}
                      >
                        {node.active ? 'Aktiv' : 'Deaktiv'}
                      </button>
                    </div>
                    
                    {/* Connecting Arrow */}
                    {index < nodes.length - 1 && (
                      <div className="h-6 w-0.5 bg-border-rengi/40 relative my-1">
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-t-4 border-x-4 border-transparent border-t-border-rengi" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="text-[10px] text-slate-600 font-medium text-center border-t border-black/5 pt-4 mt-6">
            Mərhələlərin aktivlik vəziyyətini dəyişərək ssenarini fərdiləşdirə bilərsiniz.
          </div>
        </div>

        {/* Right Column: Template Settings & Mobile Mockup */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Template Configuration Block */}
          <div className="p-6 rounded-2xl bg-white/30 border border-black/5 space-y-4">
            <h2 className="text-slate-900 font-extrabold text-sm font-heading border-b border-black/5 pb-3">E-poçt Şablon Ayarları</h2>
            
            <div>
              <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Şablon Seçimi</label>
              <select
                value={selectedTemplate}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#E4E4E0]/80 hover:border-slate-200 focus:border-mor p-3.5 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
              >
                {Object.keys(templates).map(k => (
                  <option key={k} value={k}>{templates[k].label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Məktubun Mövzusu (Subject)</label>
              <input 
                type="text" 
                placeholder="Mövzu başlığı"
                value={subjectText}
                onChange={(e) => setSubjectText(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#E4E4E0]/80 hover:border-slate-200 focus:border-mor p-3.5 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
              />
            </div>

            {selectedTemplate === 'discount' && (
              <div>
                <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Endirim Faizi</label>
                <input 
                  type="text" 
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E4E4E0]/80 hover:border-slate-200 focus:border-mor p-3.5 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                />
              </div>
            )}
          </div>

          {/* Premium Mobile Phone Preview Mockup */}
          <div className="mx-auto w-full max-w-[310px] aspect-[9/18] rounded-[40px] border-4 border-slate-200 bg-[#FFFFFF] p-3 shadow-2xl relative flex flex-col justify-between overflow-hidden">
            {/* Phone Speaker & Camera Notch */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 rounded-full bg-slate-100 z-30 flex items-center justify-around px-4">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              <span className="w-12 h-1 bg-black rounded-full" />
            </div>

            {/* Live Mail UI Screen */}
            <div className="flex-grow bg-[#FFFFFF]/60 rounded-[30px] border border-black/5 p-4 pt-8 flex flex-col gap-4 overflow-y-auto custom-scrollbar relative">
              {/* Mail Header */}
              <div className="border-b border-black/5 pb-2 text-[10px]">
                <div className="text-slate-600 font-bold">Kimdən: <span className="text-slate-600 font-light">info@votagency.info.az</span></div>
                <div className="text-slate-600 font-bold mt-1">Mövzu: <span className="text-mor font-bold">{subjectText}</span></div>
              </div>

              {/* Mail Body Container */}
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-black/5 flex flex-col gap-3">
                {/* Logo representation inside mail */}
                <div className="flex items-center gap-1.5 justify-center mb-1">
                  <svg className="w-4 h-4 text-mor" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-slate-900 text-xs font-black font-heading">VOT <span className="text-mor">Agency</span></span>
                </div>

                <h3 className="text-slate-900 font-extrabold text-xs text-center border-t border-black/5 pt-3 leading-snug">
                  {templates[selectedTemplate].title}
                </h3>

                <p className="text-slate-500 text-[10px] leading-relaxed text-center font-light">
                  {templates[selectedTemplate].body}
                </p>

                {selectedTemplate === 'discount' && (
                  <div className="p-2.5 rounded-xl border border-dashed border-emerald-500/30 bg-emerald-500/5 text-center text-emerald-600 text-xs font-black my-2">
                    KOD: VOT_PRO_{discountPercent.replace('%', '')} ({discountPercent} ENDİRİM)
                  </div>
                )}

                <div className="flex justify-center mt-2">
                  <button className="px-5 py-2 rounded-lg bg-mor text-white text-[10px] font-bold shadow-md shadow-mor/20 cursor-default">
                    {selectedTemplate === 'welcome' && 'SWOT Analizi Al'}
                    {selectedTemplate === 'discount' && 'İndi Alış-veriş Et'}
                    {selectedTemplate === 'nudge' && 'Təqvimi Planlaşdır'}
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </DemoLayout>
  );
}
