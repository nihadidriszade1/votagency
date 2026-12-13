import { useState, useRef, useEffect } from 'react';
import DemoLayout from '../shared/DemoLayout';

interface Message {
  id: number;
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

const botReplies: Record<string, string> = {
  general: 'Salam! Mən VOT Agency AI köməkçisiyəm. Sizə vebsaytlar, CRM, ERP inteqrasiyaları və ya marketinq avtomatlaşdırma xidmətlərimiz haqqında məlumat verə bilərəm. Sualınızı yazın və ya aşağıdakı sürətli düymələrdən birini seçin!',
  website: 'VOT Agency olaraq biz heç bir no-code alətindən (WordPress, Wix və s.) istifadə etmirik. Bütün saytlar biznesinizə uyğun olaraq sıfırdan xüsusi kodlanır. Sürət, yüksək SEO və unikal UI/UX dizaynına zəmanət veririk.',
  crm: 'CRM sistemlərimiz sayəsində siz müştəri bazanızı (Leads) idarə edə, zənglər və WhatsApp mesajlarını avtomatlaşdıra və satış hunisindəki irəliləyişi anlıq izləyə bilərsiniz. Bu, satışlarınızı orta hesabla 35-40% artırır.',
  erp: 'ERP sistemlərimiz şirkətinizin bütün daxili proseslərini (anbar, logistika, maliyyə, HR və satınalma) vahid ekranda birləşdirir. Modullararası məlumat axını tam avtomatlaşdırılır.',
  marketing: 'Marketinq avtomatlaşdırılması ilə müştərilərinizə onların davranışlarına uyğun olaraq avtomatik SMS, e-poçt və ya WhatsApp mesajları göndərilir (Məs: səbəti yarımçıq qoyduqda endirim kodu göndərilməsi).'
};

export default function AIAutomationDemo() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'bot', text: botReplies.general, time: '17:50' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim() || isTyping) return;

    // Add user message
    const now = new Date().toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: now
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Analyze text trigger
    let replyKey = 'general';
    const lowerText = text.toLowerCase();
    if (lowerText.includes('sayt') || lowerText.includes('veb') || lowerText.includes('website')) {
      replyKey = 'website';
    } else if (lowerText.includes('crm') || lowerText.includes('müştəri')) {
      replyKey = 'crm';
    } else if (lowerText.includes('erp') || lowerText.includes('inteqrasiya')) {
      replyKey = 'erp';
    } else if (lowerText.includes('marketinq') || lowerText.includes('reklam') || lowerText.includes('avtomat')) {
      replyKey = 'marketing';
    }

    // Delay bot response to simulate typing
    setTimeout(() => {
      setIsTyping(false);
      const botMsg: Message = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botReplies[replyKey],
        time: new Date().toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1500);
  };

  const suggestions = [
    { text: 'Saytların hazırlanması necə olur?', key: 'website' },
    { text: 'CRM sistemi satışları necə artırır?', key: 'crm' },
    { text: 'ERP sisteminə hansı modullar daxildir?', key: 'erp' }
  ];

  return (
    <DemoLayout
      title="Süni İntellekt (AI) Layeri"
      description="Ağıllı AI Agentləri və söhbət köməkçiləri (chatbots) müştərilərinizlə yazışır, sualları 24/7 gözlətmədən dəqiq cavablandırır və zəng mərkəzinin iş yükünü əhəmiyyətli dərəcədə azaldır. Aşağıdakı interaktiv sandboxda bizim süni intellekt köməkçimizə suallarınızı ünvanlayın və ya sürətli düymələrdən istifadə edin."
      ctaText="Biznesinizə AI Qoşun"
      ctaHash="#elaqe"
    >
      <div className="max-w-3xl mx-auto flex flex-col justify-between rounded-2xl bg-white/25 border border-black/5 h-[480px] overflow-hidden">
        
        {/* Chat Header */}
        <div className="p-4 bg-white/60 border-b border-black/5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-mor/10 border border-mor/20 flex items-center justify-center text-lg select-none">
              🤖
            </div>
            <div>
              <h4 className="text-slate-900 font-extrabold text-xs sm:text-sm leading-snug">VOT AI Assistant</h4>
              <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">Avtomatlaşdırılmış Agent</span>
            </div>
          </div>
          <span className="animate-pulse w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#22c55e]" />
        </div>

        {/* Chat History Messages list */}
        <div className="flex-grow p-4 overflow-y-auto space-y-4 custom-scrollbar bg-[#FFFFFF]/30">
          {messages.map((m) => {
            const isBot = m.sender === 'bot';
            const alignClass = isBot ? 'justify-start' : 'justify-end';
            const bubbleBg = isBot ? 'bg-black/[0.03] border border-black/5 text-slate-600' : 'bg-mor text-white';
            const radiusClass = isBot ? 'rounded-tl-none' : 'rounded-tr-none';
            
            return (
              <div key={m.id} className={`flex ${alignClass} items-end gap-2`}>
                {isBot && (
                  <span className="text-base shrink-0 mb-1 w-6 h-6 rounded-full bg-black/[0.03] border border-black/5 flex items-center justify-center select-none">
                    🤖
                  </span>
                )}
                
                <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${bubbleBg} ${radiusClass}`}>
                  <p className="font-light">{m.text}</p>
                  <span className={`text-[8px] font-bold block mt-2 text-right ${isBot ? 'text-slate-600' : 'text-slate-900/60'}`}>
                    {m.time}
                  </span>
                </div>
              </div>
            );
          })}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start items-center gap-2">
              <span className="text-base shrink-0 mb-1 w-6 h-6 rounded-full bg-black/[0.03] border border-black/5 flex items-center justify-center select-none">
                🤖
              </span>
              <div className="bg-black/[0.03] border border-black/5 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggestion Quick Chips */}
        <div className="p-3 bg-white/40 border-t border-black/5 flex flex-wrap gap-2 justify-center shrink-0">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(s.text)}
              disabled={isTyping}
              className="px-3 py-1.5 rounded-xl border border-black/5 bg-black/[0.03] hover:bg-mor/10 hover:border-mor/30 text-slate-500 hover:text-slate-900 text-[10px] sm:text-xs font-bold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {s.text}
            </button>
          ))}
        </div>

        {/* Chat Input form */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
          className="p-3 bg-white/60 border-t border-black/5 flex gap-2 shrink-0"
        >
          <input 
            type="text" 
            placeholder="Mesajınızı bura yazın..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            className="flex-grow bg-[#FFFFFF] border border-[#E4E4E0]/85 hover:border-slate-200 focus:border-mor px-4 py-3 rounded-xl text-slate-900 text-xs sm:text-sm font-semibold outline-none transition-all disabled:opacity-50"
          />
          <button 
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="px-5 rounded-xl bg-mor text-white text-xs font-bold shadow-md shadow-mor/20 border border-black/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            Göndər
          </button>
        </form>

      </div>
    </DemoLayout>
  );
}
