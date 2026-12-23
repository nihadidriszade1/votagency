import DemoLayout from '../shared/DemoLayout';
import Button from '../../../components/ui/Button';
import { saytlar } from '../../../data/vot';

// Siyahı ana səhifə ilə birdir (data/vot.ts). Rəqəm yalnız müştəri təsdiqləyəndə əlavə olunur.
export default function WebsiteBuilderShowcase() {
  return (
    <DemoLayout
      title="Uğurlu Layihələrimiz"
      description="Biz müştərilərimiz üçün no-code alətlərindən istifadə etmirik. Biznesiniz üçün xüsusi kodlanmış, yüksək sürətli, SEO dostu və unikal dizayna malik peşəkar veb saytlar hazırlayırıq. Aşağıda indiyədək qurduğumuz real müştəri layihələri ilə tanış ola bilərsiniz."
      ctaText="Öz Saytınızı Sifariş Edin"
      ctaHash="#elaqe"
    >
      <div className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {saytlar.map((project, idx) => (
            <div 
              key={idx}
              className="bg-white/40 border border-[#E4E4E0]/30 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-mor/40 hover:shadow-xl hover:shadow-mor/5 transition-all duration-300 group"
            >
              <div>
                {/* Image Banner */}
                <div className="w-full aspect-[16/9] border-b border-[#E4E4E0]/25 bg-[#FFFFFF]/80 relative overflow-hidden select-none">
                  <img 
                    src={project.sekil} 
                    alt={project.ad}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <h2 className="text-slate-900 text-2xl font-black font-heading group-hover:text-mor transition-colors">
                      {project.ad}
                    </h2>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <p className="text-slate-600 text-base leading-relaxed">
                    {project.ne}
                  </p>

                </div>
              </div>

              {project.url && <div className="p-6 pt-0 mt-auto">
                <Button
                  as="a"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  variant="glass"
                  className="w-full justify-center gap-2 border border-black/5 hover:border-mor/30"
                >
                  Layihəyə Canlı Bax
                  <svg className="w-4 h-4 text-slate-900 fill-current" viewBox="0 0 24 24">
                    <path d="M5 19L19 5M19 5H9M19 5V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </Button>
              </div>}
            </div>
          ))}
        </div>
      </div>
    </DemoLayout>
  );
}
