import { useState } from 'react';
import DemoLayout from '../shared/DemoLayout';

interface Product {
  id: number;
  sku: string;
  name: string;
  quantity: number;
  minLimit: number;
  location: string;
}

const initialProducts: Product[] = [
  { id: 1, sku: 'PRO-IPH-15', name: 'iPhone 15 Pro Max (256GB)', quantity: 18, minLimit: 5, location: 'A-Bölməsi, Rəf 3' },
  { id: 2, sku: 'PRO-APW-09', name: 'Apple Watch Series 9', quantity: 4, minLimit: 6, location: 'B-Bölməsi, Rəf 1' },
  { id: 3, sku: 'PRO-MAC-14', name: 'MacBook Pro 14" M3', quantity: 8, minLimit: 3, location: 'A-Bölməsi, Rəf 5' },
  { id: 4, sku: 'PRO-AIR-02', name: 'AirPods Pro 2', quantity: 25, minLimit: 10, location: 'C-Bölməsi, Rəf 2' },
  { id: 5, sku: 'PRO-MOU-01', name: 'Ağıllı Simsiz Siçan', quantity: 2, minLimit: 5, location: 'C-Bölməsi, Rəf 4' }
];

export default function InventoryResourceDemo() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [skuFilter, setSkuFilter] = useState('');

  const adjustStock = (id: number, amount: number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        const nextQty = Math.max(0, p.quantity + amount);
        return { ...p, quantity: nextQty };
      }
      return p;
    }));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(skuFilter.toLowerCase()) || 
    p.sku.toLowerCase().includes(skuFilter.toLowerCase())
  );

  return (
    <DemoLayout
      title="Anbar və Resurs İdarəetməsi"
      description="Anbar və Resurs Sistemi (Inventory & WMS) real-vaxt rejimində məhsul qalıqlarını izləməyə, malın anbardan qəbul və çıxışını sürətləndirməyə və kritik limit həddi keçildikdə avtomatik xəbərdarlıq sistemini aktivləşdirməyə imkan verir. Aşağıdakı interaktiv anbar cədvəli vasitəsilə malları qəbul edib/göndərərək kritik limit xəbərdarlıqlarını sınaqdan keçirin."
      ctaText="Anbar Sistemini Qur"
      ctaHash="#elaqe"
    >
      <div className="space-y-8">
        
        {/* Quick Search & Filters */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-black/5 pb-5">
          <input 
            type="text" 
            placeholder="SKU və ya Məhsul Adı ilə Axtar..."
            value={skuFilter}
            onChange={(e) => setSkuFilter(e.target.value)}
            className="w-full sm:max-w-xs bg-[#FFFFFF] border border-[#E4E4E0]/80 hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
          />
          
          <div className="flex gap-3 text-xs font-bold text-slate-600">
            <span>Kritik Həddə Olanlar:</span>
            <span className="text-red-600 font-black">
              {products.filter(p => p.quantity <= p.minLimit).length} məhsul
            </span>
          </div>
        </div>

        {/* Inventory Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => {
            const isLow = p.quantity <= p.minLimit;
            const qtyColor = isLow ? 'text-red-600 font-black' : 'text-slate-700 font-bold';
            
            return (
              <div 
                key={p.id}
                className={`glass-card p-6 rounded-2xl border flex flex-col justify-between min-h-[220px] transition-all duration-300 relative overflow-hidden ${
                  isLow 
                    ? 'border-red-500/20 bg-gradient-to-br from-red-50 to-[#FFFFFF] shadow-md shadow-red-500/2' 
                    : 'border-black/5 bg-white/25 hover:border-black/10'
                }`}
              >
                {/* SKU Badge & Location */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-wider">{p.sku}</span>
                  <span className="text-[10px] text-slate-500 font-semibold bg-black/[0.03] border border-black/5 px-2.5 py-0.5 rounded-md">
                    📍 {p.location}
                  </span>
                </div>

                {/* Product Name */}
                <div className="mb-4">
                  <h4 className="text-slate-900 font-extrabold text-sm sm:text-base leading-snug">{p.name}</h4>
                  
                  {/* Current Qty Display */}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-slate-600 text-xs font-medium">Qalıq:</span>
                    <span className={`text-base ${qtyColor}`}>{p.quantity} ədəd</span>
                    
                    {isLow && (
                      <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-red-500/10 text-red-600 border border-red-500/10 animate-pulse ml-2">
                        Kritik Limit!
                      </span>
                    )}
                  </div>
                </div>

                {/* Dispatch / Receive Actions */}
                <div className="border-t border-black/5 pt-4 mt-auto grid grid-cols-2 gap-3">
                  <button
                    onClick={() => adjustStock(p.id, -1)}
                    className="py-2.5 rounded-xl border border-black/5 bg-black/[0.03] text-slate-600 hover:text-slate-900 hover:border-red-500/30 hover:bg-red-500/5 text-xs font-bold transition-all cursor-pointer text-center"
                  >
                    - Çıxış Et
                  </button>
                  <button
                    onClick={() => adjustStock(p.id, 1)}
                    className="py-2.5 rounded-xl border border-black/5 bg-black/[0.03] text-slate-600 hover:text-slate-900 hover:border-emerald-500/30 hover:bg-emerald-500/5 text-xs font-bold transition-all cursor-pointer text-center"
                  >
                    + Qəbul Et
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Low Stock Alert Footer */}
        {products.some(p => p.quantity <= p.minLimit) && (
          <div className="p-4 rounded-2xl border border-red-500/25 bg-red-500/5 text-red-600 text-xs font-semibold flex items-center gap-2 shadow-inner">
            <span className="animate-pulse w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
            <span>Sistem Xəbərdarlığı: Anbarda bəzi resursların ehtiyatı tükənmək üzrədir! Müvafiq təchizat sorğusu (RFQ) yaradıla bilər.</span>
          </div>
        )}

      </div>
    </DemoLayout>
  );
}
