import { useState } from 'react';
import DemoLayout from '../shared/DemoLayout';

interface LogEntry {
  time: string;
  module: string;
  action: string;
  type: 'info' | 'success' | 'warning';
}

const mockLogs: Record<string, LogEntry[]> = {
  sales: [
    { time: '17:42:01', module: 'SATIŞ', action: 'Samor.az vasitəsilə 350 AZN dəyərində yeni sifariş yarandı.', type: 'success' },
    { time: '16:15:30', module: 'SATIŞ', action: 'Əlaqə saxlanılan "Kamil Məmmədov" leadi Müqavilə mərhələsinə keçdi.', type: 'info' },
    { time: '14:20:11', module: 'SATIŞ', action: 'Google Ads kampaniyasından 5 yeni lead daxil oldu.', type: 'info' },
  ],
  inventory: [
    { time: '17:42:03', module: 'ANBAR', action: 'Sifariş #10852 üçün 1 ədəd "Ağıllı Saat" anbardan çıxışa verildi.', type: 'info' },
    { time: '15:10:00', module: 'ANBAR', action: 'Tədarükçü "Bakı Elektronika" tərəfindən 50 ədəd yeni qulaqlıq qəbul edildi.', type: 'success' },
    { time: '11:05:42', module: 'ANBAR', action: 'XƏBƏRDARLIQ: "Kompüter siçanı" məhsulunun anbar qalığı 5 ədədin altına düşdü!', type: 'warning' },
  ],
  hr: [
    { time: '17:00:00', module: 'HR', action: 'Sistem tərəfindən işçilərin günlük davamiyyət hesabatı generasiya edildi.', type: 'info' },
    { time: '12:30:15', module: 'HR', action: 'İşçi "Nailə Quliyeva" üçün 5 günlük məzuniyyət sorğusu menecer tərəfindən təsdiqləndi.', type: 'success' },
    { time: '09:02:10', module: 'HR', action: 'Yeni işə qəbul olan "Rauf Əliyev" üçün ERP istifadəçi hesabı aktivləşdirildi.', type: 'info' },
  ],
  finance: [
    { time: '17:42:05', module: 'MALİYYƏ', action: 'Sifariş #10852 ödənişi (350 AZN) kassa hesabına daxil oldu.', type: 'success' },
    { time: '16:00:00', module: 'MALİYYƏ', action: 'Aylıq SMM marketinq büdcəsinin ödənişi (600 AZN) həyata keçirildi.', type: 'info' },
    { time: '10:00:00', module: 'MALİYYƏ', action: 'Holdinq üzrə 2026-cı il İyun ayı xalis mənfəət hesabatı hazırlandı.', type: 'info' },
  ]
};

export default function ERPDemo() {
  const [selectedModule, setSelectedModule] = useState<'sales' | 'inventory' | 'hr' | 'finance'>('sales');
  const [systemOnline, setSystemOnline] = useState(true);

  const activeLogs = mockLogs[selectedModule];

  const modules = [
    { key: 'sales', label: 'Satış & CRM', icon: '🛍', count: '12 Aktiv Sifariş', status: 'Optimal' },
    { key: 'inventory', label: 'Anbar & Logistika', icon: '📦', count: '1,240 Məhsul Qalığı', status: 'Kritik Qalıq var', warn: true },
    { key: 'hr', label: 'İnsan Resursları (HR)', icon: '👥', count: '18 Aktiv İşçi', status: 'Optimal' },
    { key: 'finance', label: 'Maliyyə & Uçot', icon: '💳', count: 'Balances: OK', status: 'Optimal' }
  ];

  return (
    <DemoLayout
      title="ERP İnteqrasiya Sistemi"
      description="ERP (Müəssisə Resurslarının Planlaşdırılması) şirkətin satış, anbar, HR, satınalma və maliyyə kimi bütün sahələrini vahid rəqəmsal ekosistemdə birləşdirir. Bu sayədə məlumatlar anlıq ötürülür və səhvlər sıfıra enir. Aşağıdakı interaktiv mərkəz paneli vasitəsilə fərqli modulları seçərək sistemlərin bir-biri ilə necə anlıq inteqrasiyada işlədiyini izləyin."
      ctaText="Vahid ERP Sifariş Et"
      ctaHash="#elaqe"
    >
      <div className="space-y-8">
        
        {/* System Health / Status Bar */}
        <div className="p-4 rounded-2xl bg-white/20 border border-black/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className={`w-3 h-3 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.6)] ${systemOnline ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-slate-900 text-xs font-bold uppercase tracking-wider">Mərkəzi ERP Serveri: {systemOnline ? 'ONLINE' : 'OFFLINE'}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">İnteqrasiya edilmiş modullar: 4/4</span>
            <button 
              onClick={() => setSystemOnline(!systemOnline)}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                systemOnline 
                  ? 'bg-red-500/10 text-red-600 border-red-500/20 hover:bg-red-500/20' 
                  : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/20'
              }`}
            >
              {systemOnline ? 'Serveri Söndür' : 'Serveri Başlat'}
            </button>
          </div>
        </div>

        {systemOnline ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Grid of Business Modules (Left column) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {modules.map((m) => {
                const isActive = selectedModule === m.key;
                const borderClass = isActive ? 'border-mor shadow-lg shadow-mor/5 bg-mor/5' : 'border-black/5 bg-white/25';
                
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setSelectedModule(m.key as any)}
                    className={`p-6 rounded-2xl border text-left cursor-pointer transition-all hover:-translate-y-1 group ${borderClass}`}
                  >
                    <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{m.icon}</div>
                    <h2 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading mb-1">{m.label}</h2>
                    <p className="text-slate-600 text-[10px] font-semibold tracking-wide uppercase mb-3">{m.count}</p>
                    
                    <span className={`inline-block text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                      m.warn 
                        ? 'bg-red-500/10 text-red-600 border border-red-500/10' 
                        : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/10'
                    }`}>
                      {m.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live System Log Activity stream (Right column) */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-white/30 border border-black/5 flex flex-col justify-between min-h-[350px]">
              <div>
                <div className="flex items-center justify-between border-b border-black/5 pb-3 mb-4">
                  <h2 className="text-slate-900 font-extrabold text-sm font-heading">
                    {modules.find(m => m.key === selectedModule)?.label} Real-Time Aktivlik Jurnalı
                  </h2>
                  <span className="animate-pulse text-[9px] font-mono text-slate-600 uppercase tracking-widest">Live Logger</span>
                </div>

                <div className="space-y-4">
                  {activeLogs.map((log, idx) => {
                    let typeBadge = 'bg-black/[0.05] text-slate-500';
                    if (log.type === 'success') typeBadge = 'bg-emerald-500/10 text-emerald-600';
                    if (log.type === 'warning') typeBadge = 'bg-red-500/10 text-red-600 animate-pulse';

                    return (
                      <div key={idx} className="flex gap-3 text-xs leading-relaxed items-start p-3.5 rounded-xl bg-black/[0.03] border border-black/5 hover:border-black/10 transition-all">
                        <span className="font-mono text-slate-600 font-bold shrink-0 mt-0.5">{log.time}</span>
                        <div className="space-y-1">
                          <span className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded ${typeBadge}`}>
                            {log.module}
                          </span>
                          <p className="text-slate-600 font-light mt-1.5">{log.action}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="text-[10px] text-slate-600 font-medium text-center border-t border-black/5 pt-4 mt-6">
                Fərqli departament modullarına klikləyərək digər aktivlik hesabatlarını izləyin.
              </div>
            </div>
            
          </div>
        ) : (
          <div className="py-20 text-center rounded-3xl bg-white/10 border border-dashed border-red-500/20 text-slate-600 flex flex-col items-center justify-center gap-3">
            <span className="text-4xl">🔌</span>
            <h3 className="text-slate-900 font-extrabold text-base font-heading">ERP Serveri Söndürülüb</h3>
            <p className="text-xs font-light max-w-sm">Məlumat axınını və modullararası inteqrasiya jurnalını yenidən aktiv etmək üçün yuxarıdakı "Serveri Başlat" düyməsinə klikləyin.</p>
          </div>
        )}

      </div>
    </DemoLayout>
  );
}
