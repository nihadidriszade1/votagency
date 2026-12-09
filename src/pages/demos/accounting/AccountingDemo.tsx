import { useState } from 'react';
import DemoLayout from '../shared/DemoLayout';
import Button from '../../../components/ui/Button';

interface Transaction {
  id: number;
  description: string;
  category: string;
  type: 'income' | 'expense';
  amount: number;
  date: string;
}

const initialTransactions: Transaction[] = [
  { id: 1, description: 'Proqram Satışı (Samor.az)', category: 'Məhsul Satışı', type: 'income', amount: 3500, date: '2026-06-25' },
  { id: 2, description: 'Ofis İcarə Ödənişi', category: 'Əməliyyat Xərcləri', type: 'expense', amount: 1200, date: '2026-06-24' },
  { id: 3, description: 'SMM Reklam Büdcəsi', category: 'Reklam', type: 'expense', amount: 600, date: '2026-06-23' },
  { id: 4, description: 'AI Agent İnteqrasiya Xidməti', category: 'Konsultasiya', type: 'income', amount: 1800, date: '2026-06-22' },
];

export default function AccountingDemo() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Məhsul Satışı');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [amount, setAmount] = useState<string>('');

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;

    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) return;

    const newTx: Transaction = {
      id: Date.now(),
      description: desc,
      category: category,
      type: type,
      amount: val,
      date: new Date().toISOString().split('T')[0]
    };

    setTransactions([newTx, ...transactions]);
    setDesc('');
    setAmount('');
  };

  const deleteTransaction = (id: number) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // Calculations
  const incomeTotal = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expenseTotal = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balanceTotal = incomeTotal - expenseTotal;

  // Percentage for the gauge/bar chart
  const expensePercentage = incomeTotal > 0 ? Math.min(100, Math.round((expenseTotal / incomeTotal) * 100)) : 0;
  const balancePercentage = 100 - expensePercentage;

  return (
    <DemoLayout
      title="Mühasibatlıq və Maliyyə"
      description="Rəqəmsal Mühasibat paneli maliyyə gedişatına, gəlir-xərc nisbətinə və nağd pul axınına (Cashflow) anlıq nəzarət etməyə kömək edir. Aşağıdakı interaktiv dəftər vasitəsilə şirkətiniz üçün gəlir və ya xərc əməliyyatları əlavə edib, balansın avtomatik hesablanmasını və maliyyə nisbəti göstəricilərini sınaqdan keçirin."
      ctaText="Maliyyə Sistemini Qur"
      ctaHash="#contact"
    >
      <div className="space-y-8">
        
        {/* KPI Cards Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Income Card */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-emerald-950/20 via-emerald-950/5 to-[#030712] relative overflow-hidden">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block">Ümumi Gəlir</span>
            <span className="text-emerald-400 text-3xl font-black font-heading block mt-2">{incomeTotal.toLocaleString()} AZN</span>
            <div className="w-1.5 h-full bg-emerald-500 absolute left-0 top-0" />
          </div>

          {/* Expense Card */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-red-950/20 via-red-950/5 to-[#030712] relative overflow-hidden">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block">Ümumi Xərc</span>
            <span className="text-red-400 text-3xl font-black font-heading block mt-2">{expenseTotal.toLocaleString()} AZN</span>
            <div className="w-1.5 h-full bg-red-500 absolute left-0 top-0" />
          </div>

          {/* Balance Card */}
          <div className={`glass-card p-6 rounded-2xl border border-white/5 bg-gradient-to-br relative overflow-hidden ${
            balanceTotal >= 0 
              ? 'from-blue-950/20 via-blue-950/5 to-[#030712]' 
              : 'from-amber-950/20 via-amber-950/5 to-[#030712]'
          }`}>
            <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block">Xalis Balans</span>
            <span className={`text-3xl font-black font-heading block mt-2 ${balanceTotal >= 0 ? 'text-blue-400' : 'text-amber-500'}`}>
              {balanceTotal.toLocaleString()} AZN
            </span>
            <div className={`w-1.5 h-full absolute left-0 top-0 ${balanceTotal >= 0 ? 'bg-blue-500' : 'bg-amber-500'}`} />
          </div>
        </div>

        {/* Visual Balance Breakdown Gauge */}
        <div className="p-6 rounded-2xl bg-qara/20 border border-white/5 space-y-3">
          <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
            <span className="text-slate-400">Maliyyə Bölüşdürülməsi</span>
            <span className="text-slate-500">
              Gəlirin <span className="text-red-400 font-black">{expensePercentage}%</span>-i xərclənib
            </span>
          </div>
          {/* Progress bar stack */}
          <div className="w-full h-4 rounded-full bg-slate-900 overflow-hidden flex">
            {incomeTotal > 0 ? (
              <>
                <div 
                  style={{ width: `${balancePercentage}%` }} 
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500 h-full"
                  title="Qorunan Balans"
                />
                <div 
                  style={{ width: `${expensePercentage}%` }} 
                  className="bg-gradient-to-r from-red-500 to-rose-600 transition-all duration-500 h-full"
                  title="Ümumi Xərc"
                />
              </>
            ) : (
              <div className="w-full h-full bg-slate-800" />
            )}
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-blue-500 rounded-sm" /> Balans ({balancePercentage}%)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-red-500 rounded-sm" /> Xərclər ({expensePercentage}%)</span>
          </div>
        </div>

        {/* Main Grid: Form and Ledger List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Transaction Entry Form */}
          <form onSubmit={addTransaction} className="lg:col-span-4 p-6 rounded-2xl bg-qara/30 border border-white/5 space-y-4">
            <h3 className="text-white font-extrabold text-sm font-heading border-b border-white/5 pb-3">Yeni Əməliyyat Əlavə Et</h3>
            
            <div>
              <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Təsvir</label>
              <input 
                type="text" 
                placeholder="Məs. Ofis materialları alışı"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full bg-[#030712] border border-border-rengi/80 hover:border-slate-700 focus:border-mor p-3.5 rounded-xl text-white text-xs font-semibold outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Köməkçi Kateqoriya</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#030712] border border-border-rengi/80 hover:border-slate-700 focus:border-mor p-3.5 rounded-xl text-white text-xs font-semibold outline-none transition-all cursor-pointer"
              >
                <option value="Məhsul Satışı">Məhsul Satışı</option>
                <option value="Konsultasiya">Konsultasiya</option>
                <option value="Əməliyyat Xərcləri">Əməliyyat Xərcləri</option>
                <option value="Reklam">Reklam</option>
                <option value="Maaşlar">Maaşlar</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Əməliyyat Tipi</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={`py-3.5 rounded-xl border text-xs font-bold tracking-wider transition-all cursor-pointer uppercase ${
                    type === 'income' 
                      ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-md shadow-emerald-500/5' 
                      : 'bg-qara border-border-rengi hover:border-slate-700 text-slate-400'
                  }`}
                >
                  Gəlir
                </button>
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={`py-3.5 rounded-xl border text-xs font-bold tracking-wider transition-all cursor-pointer uppercase ${
                    type === 'expense' 
                      ? 'bg-red-500/10 border-red-500 text-red-400 shadow-md shadow-red-500/5' 
                      : 'bg-qara border-border-rengi hover:border-slate-700 text-slate-400'
                  }`}
                >
                  Xərc
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Məbləğ (AZN)</label>
              <input 
                type="number" 
                placeholder="Məs. 850"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-[#030712] border border-border-rengi/80 hover:border-slate-700 focus:border-mor p-3.5 rounded-xl text-white text-xs font-semibold outline-none transition-all"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full justify-center py-3.5">
              + Əməliyyat Yarat
            </Button>
          </form>

          {/* Ledger Transaction List */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-qara/20 border border-white/5">
            <h3 className="text-white font-extrabold text-sm font-heading border-b border-white/5 pb-3 mb-4">Maliyyə Dəftəri (Ledger)</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Təsvir & Kateqoriya</th>
                    <th className="pb-3 font-semibold">Tarix</th>
                    <th className="pb-3 font-semibold text-right">Məbləğ</th>
                    <th className="pb-3 text-right"></th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.id} className="border-b border-white/5 hover:bg-white/2 transition-colors text-xs">
                      <td className="py-4">
                        <div className="font-bold text-white text-sm">{t.description}</div>
                        <span className="text-slate-500 font-light mt-0.5 inline-block">{t.category}</span>
                      </td>
                      <td className="py-4 text-slate-400 font-medium">{t.date}</td>
                      <td className={`py-4 text-right font-extrabold text-sm ${t.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                        {t.type === 'income' ? '+' : '-'}{t.amount.toLocaleString()} AZN
                      </td>
                      <td className="py-4 text-right">
                        <button 
                          onClick={() => deleteTransaction(t.id)}
                          className="text-slate-600 hover:text-red-400 transition-colors font-bold text-sm cursor-pointer px-2 py-1"
                          aria-label="Əməliyyatı sil"
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </DemoLayout>
  );
}
