import { Link } from 'react-router';
import Button from '../../../components/ui/Button';
import '../../../yeni.css';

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
  ctaHash = "#elaqe"
}: DemoLayoutProps) {
  return (
    <div className="demo-acik min-h-screen bg-[#F4F1EA]">
      <div className="demo-bas absolute inset-x-0 top-0 h-[360px]" aria-hidden="true" />
      <div className="demo-bas-ic min-h-screen pt-10 pb-20 px-6 sm:px-12 max-w-7xl mx-auto flex flex-col justify-between relative">

      <div className="w-full flex-grow">
        {/* Header Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-6 mb-8 gap-4">
          <div>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-[#B9B3CB] hover:text-white transition-colors text-xs font-bold uppercase tracking-wider mb-3 group"
            >
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Ana Səhifəyə Qayıt
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
              {title} <span className="text-[#4FD8E0] font-normal text-base sm:text-lg ml-2 border border-[#4FD8E0]/30 bg-[#4FD8E0]/10 px-3 py-1 rounded-full uppercase tracking-widest">Demo Versiya</span>
            </h1>
          </div>
          
          <div className="shrink-0">
            <Button 
              as="a"
              href={`/${ctaHash}`}
              variant="outline"
              size="sm"
              className="demo-bas-btn"
            >
              Tam Həlli Sifariş Et
            </Button>
          </div>
        </div>

        {/* Short intro/description of service */}
        <p className="text-[#B9B3CB] text-sm sm:text-base font-light max-w-3xl mb-8 leading-relaxed">
          {description}
        </p>

        {/* Interactive Demo Content Area */}
        <div className="w-full bg-white border border-[#E4E4E0] rounded-3xl p-6 sm:p-10 shadow-[0_30px_70px_-30px_rgba(23,19,42,0.35)] relative min-h-[450px]">
          {children}
        </div>
      </div>

      {/* Prominent Footer CTA Panel */}
      <div className="demo-cta mt-12 p-8 rounded-3xl bg-[#5B2EE5] flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-mor/5 rounded-full blur-2xl pointer-events-none" />
        <div className="text-center md:text-left">
          <h4 className="text-slate-900 font-extrabold text-lg sm:text-xl font-heading mb-1">
            Bu Xidmətin Tam Gücünü Biznesinizə Qoşun
          </h4>
          <p className="text-slate-500 text-sm font-light max-w-xl">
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
    </div>
  );
}
