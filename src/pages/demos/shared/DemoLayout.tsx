import { Link } from 'react-router';
import Button from '../../../components/ui/Button';

interface DemoLayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
  ctaText?: string;
  ctaHash?: string;
}

export default function DemoLayout({
  children,
  title,
  description,
  ctaText = "Tam Versiyanı Sifariş Et",
  ctaHash = "#contact"
}: DemoLayoutProps) {
  return (
    <div className="min-h-screen pt-28 pb-20 px-6 sm:px-12 max-w-7xl mx-auto flex flex-col justify-between relative">
      {/* Background Glows */}
      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-mor/5 blur-[150px] pointer-events-none z-[-1]" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#3b82f6]/3 blur-[150px] pointer-events-none z-[-1]" />

      <div className="w-full flex-grow">
        {/* Header Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border-rengi/40 pb-6 mb-8 gap-4">
          <div>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-wider mb-3 group"
            >
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Ana Səhifəyə Qayıt
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
              {title} <span className="text-mor font-normal text-base sm:text-lg ml-2 border border-mor/20 bg-mor/5 px-3 py-1 rounded-full uppercase tracking-widest">Demo Versiya</span>
            </h1>
          </div>
          
          <div className="shrink-0">
            <Button 
              as="a"
              href={`/${ctaHash}`}
              variant="outline"
              size="sm"
              className="border-white/10 hover:border-mor/40"
            >
              Tam Həlli Sifariş Et
            </Button>
          </div>
        </div>

        {/* Short intro/description of service */}
        <p className="text-slate-400 text-sm sm:text-base font-light max-w-3xl mb-8 leading-relaxed">
          {description}
        </p>

        {/* Interactive Demo Content Area */}
        <div className="w-full bg-[#030712]/50 border border-border-rengi/30 rounded-3xl p-6 sm:p-10 backdrop-blur-md shadow-2xl relative min-h-[450px]">
          {children}
        </div>
      </div>

      {/* Prominent Footer CTA Panel */}
      <div className="glass-card mt-12 p-8 rounded-3xl border border-white/5 bg-gradient-to-r from-qara/80 via-[#060b18]/90 to-qara/80 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-mor/5 rounded-full blur-2xl pointer-events-none" />
        <div className="text-center md:text-left">
          <h4 className="text-white font-extrabold text-lg sm:text-xl font-heading mb-1">
            Bu Xidmətin Tam Gücünü Biznesinizə Qoşun
          </h4>
          <p className="text-slate-400 text-sm font-light max-w-xl">
            Bu sadələşdirilmiş demo versiyadır. Şirkətiniz üçün tam avtomatlaşdırılmış, genişlənə bilən və fərdiləşdirilmiş sistemlərin qurulması üçün müraciət edin.
          </p>
        </div>
        
        <Button 
          as="a"
          href={`/${ctaHash}`}
          variant="primary"
          size="md"
          className="gap-2 shrink-0 group"
        >
          {ctaText}
          <svg className="w-4 h-4 fill-current group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
