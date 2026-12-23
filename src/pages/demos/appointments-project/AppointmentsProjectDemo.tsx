import { useState } from 'react';
import DemoLayout from '../shared/DemoLayout';
import Button from '../../../components/ui/Button';

interface Slot {
  id: string;
  time: string;
  booked: boolean;
}

interface DaySchedule {
  date: string;
  dayName: string;
  slots: Slot[];
}

const initialDays: DaySchedule[] = [
  {
    date: '2026-06-29',
    dayName: 'Bazar ertəsi',
    slots: [
      { id: '1-1', time: '10:00 - 11:00', booked: false },
      { id: '1-2', time: '11:30 - 12:30', booked: true },
      { id: '1-3', time: '14:00 - 15:00', booked: false },
      { id: '1-4', time: '16:00 - 17:00', booked: false },
    ]
  },
  {
    date: '2026-06-30',
    dayName: 'Çərşənbə axşamı',
    slots: [
      { id: '2-1', time: '10:00 - 11:00', booked: false },
      { id: '2-2', time: '11:30 - 12:30', booked: false },
      { id: '2-3', time: '14:00 - 15:00', booked: true },
      { id: '2-4', time: '16:00 - 17:00', booked: false },
    ]
  },
  {
    date: '2026-07-01',
    dayName: 'Çərşənbə',
    slots: [
      { id: '3-1', time: '10:00 - 11:00', booked: false },
      { id: '3-2', time: '11:30 - 12:30', booked: false },
      { id: '3-3', time: '14:00 - 15:00', booked: false },
      { id: '3-4', time: '16:00 - 17:00', booked: true },
    ]
  },
  {
    date: '2026-07-02',
    dayName: 'Cümə axşamı',
    slots: [
      { id: '4-1', time: '10:00 - 11:00', booked: false },
      { id: '4-2', time: '11:30 - 12:30', booked: false },
      { id: '4-3', time: '14:00 - 15:00', booked: false },
      { id: '4-4', time: '16:00 - 17:00', booked: false },
    ]
  }
];

export default function AppointmentsProjectDemo() {
  const [schedule, setSchedule] = useState<DaySchedule[]>(initialDays);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const selectedDay = schedule[selectedDayIndex];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlotId || !clientName || !clientEmail) return;

    // Find the slot time
    const day = schedule[selectedDayIndex];
    const slot = day.slots.find(s => s.id === selectedSlotId);
    if (!slot || slot.booked) return;

    // Update schedule
    setSchedule(schedule.map((d, dIdx) => {
      if (dIdx === selectedDayIndex) {
        return {
          ...d,
          slots: d.slots.map(s => s.id === selectedSlotId ? { ...s, booked: true } : s)
        };
      }
      return d;
    }));

    setSuccessMsg(`Təbriklər! ${day.date} tarixində, saat ${slot.time} üçün "${clientName}" adına görüş uğurla qeydiyyata alındı.`);
    setSelectedSlotId(null);
    setClientName('');
    setClientEmail('');

    setTimeout(() => {
      setSuccessMsg(null);
    }, 8000);
  };

  return (
    <DemoLayout
      title="Görüşlər və Layihə İdarəedilməsi"
      description="Avtomatlaşdırılmış görüş təqvimi (appointment scheduling) müştərilərə uyğun günü və saatı sərbəst seçib, 24/7 görüş təyin etməyə imkan verir. Bu, menecerlərin iş yükünü azaldır, zəng itkilərinin qarşısını alır. Aşağıdakı təqvimdən istədiyiniz günü və saatı seçib, görüş sifarişini simulyasiya edə bilərsiniz."
      ctaText="Təqvim Sistemini İnteqrasiya Et"
      ctaHash="#elaqe"
    >
      <div className="space-y-8">
        
        {/* Success Alert Banner */}
        {successMsg && (
          <div className="p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 text-sm font-semibold flex items-start gap-3 shadow-lg shadow-emerald-500/2 animate-scale-up">
            <svg className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{successMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Day / Təqvim Selector Column (Left side) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white/20 border border-black/5 space-y-4">
            <h2 className="text-slate-900 font-extrabold text-sm font-heading border-b border-black/5 pb-3">Görüş Gününü Seçin</h2>
            
            <div className="flex flex-col gap-2.5">
              {schedule.map((day, idx) => (
                <button
                  key={day.date}
                  type="button"
                  onClick={() => {
                    setSelectedDayIndex(idx);
                    setSelectedSlotId(null);
                  }}
                  className={`w-full text-left p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    selectedDayIndex === idx 
                      ? 'bg-mor/10 border-mor text-slate-900 shadow-lg shadow-mor/5' 
                      : 'bg-white/35 border-black/5 hover:border-slate-200 text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <div>
                    <h3 className="font-extrabold text-sm leading-snug">{day.dayName}</h3>
                    <span className="text-[10px] text-slate-600 font-medium block mt-0.5">{day.date}</span>
                  </div>
                  
                  {/* Slots left counter */}
                  <span className="bg-black/[0.03] border border-black/5 text-slate-500 text-xs px-2.5 py-1 rounded-md font-bold">
                    {day.slots.filter(s => !s.booked).length} boş yer
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Slots & Registration Form Column (Right side) */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white/30 border border-black/5 space-y-6">
            <div>
              <h2 className="text-slate-900 font-extrabold text-sm font-heading border-b border-black/5 pb-3 mb-4">
                {selectedDay.dayName} ({selectedDay.date}) üçün Boş Saatlar
              </h2>
              
              {/* Hour Slots Grid */}
              <div className="grid grid-cols-2 gap-3">
                {selectedDay.slots.map((slot) => {
                  if (slot.booked) {
                    return (
                      <div 
                        key={slot.id} 
                        className="p-3 rounded-xl border border-red-500/10 bg-red-500/5 text-red-600/60 text-xs text-center font-bold select-none cursor-not-allowed flex items-center justify-center gap-1.5"
                      >
                        🚫 Məşğuldur ({slot.time})
                      </div>
                    );
                  }
                  
                  const isSelected = selectedSlotId === slot.id;
                  
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      className={`p-3 rounded-xl border text-xs text-center font-bold transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-mor text-white border-mor shadow-lg shadow-mor/20' 
                          : 'bg-white/45 border-black/5 hover:border-mor/40 text-slate-600 hover:text-white'
                      }`}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Registration fields (shown only when a slot is chosen) */}
            {selectedSlotId ? (
              <form onSubmit={handleBook} className="border-t border-black/5 pt-6 space-y-4 animate-fade-in">
                <h3 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-2">Qeydiyyat Məlumatları</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">Adınız Soyadınız</label>
                    <input 
                      type="text" 
                      placeholder="Məs. Kamil Kazımov"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                      className="w-full bg-[#FFFFFF] border border-[#E4E4E0]/80 hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">E-poçt Ünvanı</label>
                    <input 
                      type="email" 
                      placeholder="Məs. kamil@gmail.com"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      required
                      className="w-full bg-[#FFFFFF] border border-[#E4E4E0]/80 hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                    />
                  </div>
                </div>

                <Button type="submit" variant="primary" className="w-full justify-center py-3">
                  Görüşü Təsdiqlə və Təqvimə Əlavə Et
                </Button>
              </form>
            ) : (
              <div className="border-t border-black/5 pt-6 text-center text-slate-600 text-xs font-medium py-6">
                Zəhmət olmasa, qeydiyyat üçün yuxarıdakı boş saatlardan birini seçin.
              </div>
            )}
          </div>
        </div>

      </div>
    </DemoLayout>
  );
}
