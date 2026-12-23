import { useState } from 'react';
import DemoLayout from '../shared/DemoLayout';

interface ProductItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const mockProducts: ProductItem[] = [
  { id: 1, name: 'Ağıllı Saat Pro VOT', price: 120, image: '⌚', category: 'Elektronika' },
  { id: 2, name: 'Simsiz Qulaqlıq AirPods-X', price: 90, image: '🎧', category: 'Aksesuar' },
  { id: 3, name: 'Premium Telefon Qabı', price: 25, image: '📱', category: 'Aksesuar' },
  { id: 4, name: 'Simsiz Sürətli Şarj Cihazı', price: 45, image: '🔌', category: 'Enerji' },
];

export default function ECommerceDemo() {
  const [cart, setCart] = useState<{ product: ProductItem; quantity: number }[]>([]);
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: ProductItem) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const adjustQty = (productId: number, amount: number) => {
    setCart(cart.map(item => {
      if (item.product.id === productId) {
        const nextQty = Math.max(0, item.quantity + amount);
        return { ...item, quantity: nextQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckoutSuccess(true);
    setCart([]);
    setIsCartOpen(false);

    setTimeout(() => {
      setIsCheckoutSuccess(false);
    }, 6000);
  };

  return (
    <DemoLayout
      title="E-Ticarət Həlləri"
      description="Elektron Ticarət (eCommerce) sistemi mağazanızın satışlarını internet üzərinə daşıyır, 24/7 satış dövriyyəsi yaradır. Ağıllı məhsul siyahısı, dinamik səbət və sürətli ödəmə keçidləri ilə təchiz olunub. Aşağıda yerləşdirilmiş mobil interfeys maketi vasitəsilə kataloqdan məhsullar seçib səbətə əlavə edərək sifarişi tamamlayın."
      ctaText="E-Ticarət Saytını Qur"
      ctaHash="#elaqe"
    >
      <div className="flex justify-center items-center py-6 relative">
        
        {/* Mobile Phone Shell Mockup */}
        <div className="w-full max-w-[320px] aspect-[9/18] rounded-[45px] border-8 border-slate-200 bg-[#FFFFFF] p-4 shadow-2xl relative flex flex-col justify-between overflow-hidden">
          
          {/* Phone Top Notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 rounded-full bg-slate-100 z-30 flex items-center justify-around px-4">
            <span className="w-1.5 h-1.5 bg-black rounded-full" />
            <span className="w-12 h-1 bg-black rounded-full" />
          </div>

          {/* Screen Content Wrapper */}
          <div className="flex-grow bg-[#FFFFFF]/80 rounded-[32px] border border-black/5 p-4 pt-8 flex flex-col gap-4 overflow-y-auto custom-scrollbar relative">
            
            {/* Success checkout Modal */}
            {isCheckoutSuccess && (
              <div className="absolute inset-0 bg-[#FFFFFF]/95 z-40 rounded-[32px] p-6 flex flex-col items-center justify-center text-center gap-4 animate-scale-up">
                <span className="text-4xl text-emerald-600">🎉</span>
                <h3 className="text-slate-900 font-extrabold text-sm font-heading leading-tight">Sifarişiniz Qəbul Olundu!</h3>
                <p className="text-slate-500 text-[10px] leading-relaxed max-w-[180px] font-light">Ödəniş uğurla tamamlandı. Təşəkkür məktubu e-poçt ünvanınıza göndərildi.</p>
                <button 
                  onClick={() => setIsCheckoutSuccess(false)}
                  className="px-4 py-2 rounded-lg bg-mor text-white text-[9px] font-bold shadow-md shadow-mor/20 cursor-pointer border border-black/10"
                >
                  Kataloqa Qayıt
                </button>
              </div>
            )}

            {/* Catalog Top Header Bar */}
            <div className="flex items-center justify-between border-b border-black/5 pb-2 mb-1">
              <div>
                <span className="text-slate-600 text-[8px] font-bold uppercase tracking-wider block">VOT Store</span>
                <h2 className="text-slate-900 text-xs font-black font-heading leading-none">Smart Aksesuarlar</h2>
              </div>
              
              {/* Cart Toggle Icon */}
              <button 
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 rounded-xl bg-black/[0.03] border border-black/5 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                aria-label="Səbət"
              >
                🛒
                {cartItemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-mor text-white rounded-full flex items-center justify-center text-[8px] font-bold border border-tund-qara">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>

            {isCartOpen ? (
              /* Cart List Interface Screen */
              <div className="flex-grow flex flex-col justify-between h-full animate-fade-in">
                <div>
                  <h3 className="text-slate-900 font-extrabold text-xs mb-3 flex items-center gap-1.5">
                    <span onClick={() => setIsCartOpen(false)} className="cursor-pointer text-slate-600 hover:text-slate-900 mr-1">←</span>
                    Alış-veriş Səbəti
                  </h3>

                  {cart.length === 0 ? (
                    <div className="text-slate-600 text-[10px] text-center py-10 font-medium">Səbət boşdur.</div>
                  ) : (
                    <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div key={item.product.id} className="p-2 rounded-xl bg-[#FFFFFF] border border-black/5 flex items-center justify-between gap-2">
                          <span className="text-xl">{item.product.image}</span>
                          <div className="flex-grow min-w-0">
                            <h4 className="text-slate-900 text-[10px] font-bold truncate leading-tight">{item.product.name}</h4>
                            <span className="text-mor text-[10px] font-bold block mt-0.5">{item.product.price} AZN</span>
                          </div>
                          
                          {/* Qty Adjustment stack */}
                          <div className="flex items-center gap-1.5 shrink-0 bg-black/[0.03] border border-black/5 rounded-lg p-0.5">
                            <button onClick={() => adjustQty(item.product.id, -1)} className="w-4 h-4 text-xs font-bold text-slate-500 hover:text-slate-900">-</button>
                            <span className="text-slate-900 text-[10px] font-bold w-3 text-center">{item.quantity}</span>
                            <button onClick={() => adjustQty(item.product.id, 1)} className="w-4 h-4 text-xs font-bold text-slate-500 hover:text-slate-900">+</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="border-t border-black/5 pt-3 mt-auto space-y-3">
                    <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>Cəmi Məbləğ:</span>
                      <span className="text-slate-900 font-extrabold">{cartTotal} AZN</span>
                    </div>
                    
                    <button 
                      onClick={handleCheckout}
                      className="w-full py-2.5 rounded-lg bg-mor text-white text-[10px] font-bold shadow-md shadow-mor/20 border border-black/10 cursor-pointer text-center uppercase tracking-wide"
                    >
                      Sifarişi Tamamla
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Product Grid Catalog Screen */
              <div className="grid grid-cols-2 gap-2.5 overflow-y-auto max-h-[340px] pr-1">
                {mockProducts.map((p) => (
                  <div key={p.id} className="p-2.5 rounded-2xl bg-[#FFFFFF] border border-black/5 flex flex-col justify-between gap-2.5">
                    <div>
                      {/* Product Mini Visual frame */}
                      <div className="w-full aspect-square rounded-xl bg-black/[0.03] border border-black/5 flex items-center justify-center text-3xl select-none">
                        {p.image}
                      </div>
                      <h3 className="text-slate-900 font-bold text-[10px] leading-snug mt-2 truncate w-full">{p.name}</h3>
                      <span className="text-slate-600 text-[8px] font-medium block mt-0.5">{p.category}</span>
                    </div>

                    <div className="flex items-center justify-between mt-1">
                      <span className="text-mor font-bold text-[10px]">{p.price} AZN</span>
                      <button 
                        onClick={() => addToCart(p)}
                        className="w-6 h-6 rounded-lg bg-mor text-white flex items-center justify-center text-xs font-black shadow-sm cursor-pointer hover:scale-105 transition-transform"
                        aria-label="Səbətə at"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Screen navigation dot */}
          <div className="w-10 h-1 bg-slate-100 rounded-full mx-auto mt-2" />
        </div>

      </div>
    </DemoLayout>
  );
}
