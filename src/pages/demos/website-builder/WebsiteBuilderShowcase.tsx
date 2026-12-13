import DemoLayout from '../shared/DemoLayout';
import Button from '../../../components/ui/Button';

interface ClientProject {
  name: string;
  image: string;
  desc: string;
  url: string;
  metrics: { label: string; value: string }[];
}

const clientProjects: ClientProject[] = [
  {
    name: 'Monc Agency',
    image: '/sekiller/monc-agency.jpg',
    desc: 'Rəqəmsal SMM, marketinq və dizayn agentliyi üçün hazırlanmış premium korporativ sayt. Həm vizual cəhətdən göz oxşayır, həm də yüksək dönüşüm göstəricilərinə malikdir.',
    url: 'https://monc-agency.vercel.app/',
    metrics: [
      { label: 'Google Speed Index', value: '98/100' },
      { label: 'Dönüşüm Artımı', value: '+45%' },
      { label: 'Yüklənmə Sürəti', value: '0.6s' }
    ]
  },
  {
    name: 'Samor.az',
    image: '/sekiller/samor.jpg',
    desc: 'Böyük miqyaslı e-ticarət sistemi və korporativ həllər. Integrasiya olunmuş kuryer xidmətləri, sürətli ödəmə keçidləri və anlıq kassa nəzarəti ilə təchiz olunub.',
    url: 'https://samor.az',
    metrics: [
      { label: 'İllik Satış Artımı', value: '3.2x' },
      { label: 'Mobil İstifadəçi', value: '88%' },
      { label: 'Uptime təminatı', value: '99.9%' }
    ]
  },
  {
    name: 'Saner Plaza',
    image: '/sekiller/sanerplaza.jpg',
    desc: 'Biznes mərkəzində fəaliyyət göstərən ofislərin, konfrans zallarının və xidmətlərin rezervasiya olunması, həmçinin icarə prosesinin rəqəmsal idarə edilməsi platforması.',
    url: 'https://sanerplaza.com',
    metrics: [
      { label: 'Rezervasiya Vaxtı', value: '-60%' },
      { label: 'Müştəri Məmnuniyyəti', value: '96%' },
      { label: 'Admin Panel Sürəti', value: '0.4s' }
    ]
  },
  {
    name: 'Lumera',
    image: '/sekiller/lumera.jpg',
    desc: 'Xüsusi butik brendləri üçün hazırlanmış, unikal UI/UX dizaynına və estetikasına malik sürətli onlayn e-ticarət mağazası.',
    url: 'https://lumera.com.az',
    metrics: [
      { label: 'Səhifədə Qalma Vaxtı', value: '+75%' },
      { label: 'Alış-veriş Dönüşümü', value: '4.8%' },
      { label: 'SEO Reytinq', value: 'TOP 3' }
    ]
  },
  {
    name: 'Nexus Mind',
    image: '/sekiller/nexus-mind.jpg',
    desc: '30-dan çox peşəkar psixoloqu və terapevti vahid platformada birləşdirən, video zənglər və onlayn ödəniş inteqrasiyaları olan interaktiv rəqəmsal konsultasiya tətbiqi.',
    url: 'https://nexus-mind.net',
    metrics: [
      { label: 'Aktiv İstifadəçi', value: '5k+' },
      { label: 'Onlayn Görüşlər', value: '12k+' },
      { label: 'Server Gecikməsi', value: '40ms' }
    ]
  },
  {
    name: 'Karagöz.az',
    image: '/sekiller/karagoz.jpg',
    desc: 'Müştərilər üçün hazırlanmış xüsusi funksional veb-layihə. Bütün növ rəqəmsal cihazlarda (smartfon, planşet, noutbuk) tam responsiv və adaptiv quruluşdadır.',
    url: 'https://karagoz.az',
    metrics: [
      { label: 'Responsive Test', value: '100%' },
      { label: 'Google SEO balı', value: '99/100' },
      { label: 'Yüklənmə vaxtı', value: '0.8s' }
    ]
  },
  {
    name: 'Formachi.com',
    image: '/sekiller/formachi.jpg',
    desc: 'Biznes proseslərinin idarə edilməsi, işçi tapşırıqları və layihələrin gedişatına nəzarət edən, vahid korporativ rəqəmsal təqdimat platforması.',
    url: 'https://formachi.com',
    metrics: [
      { label: 'Proses Sürətlənməsi', value: '2.5x' },
      { label: 'İşçi Davamiyyəti', value: '98%' },
      { label: 'Məlumat Təhlükəsizliyi', value: 'SSL/WAF' }
    ]
  }
];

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
          {clientProjects.map((project, idx) => (
            <div 
              key={idx}
              className="bg-white/40 border border-[#E4E4E0]/30 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-mor/40 hover:shadow-xl hover:shadow-mor/5 transition-all duration-300 group"
            >
              <div>
                {/* Image Banner */}
                <div className="w-full aspect-[16/9] border-b border-[#E4E4E0]/25 bg-[#FFFFFF]/80 relative overflow-hidden select-none">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <h3 className="text-slate-900 text-2xl font-black font-heading group-hover:text-mor transition-colors">
                      {project.name}
                    </h3>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <p className="text-slate-500 text-sm font-light leading-relaxed mb-6">
                    {project.desc}
                  </p>

                  {/* Performance Indicators Grid */}
                  <div className="grid grid-cols-3 gap-3 border-t border-[#E4E4E0]/20 pt-5">
                    {project.metrics.map((m, i) => (
                      <div key={i} className="text-center p-2 rounded-xl bg-black/[0.03] border border-black/5">
                        <span className="text-mor font-bold text-sm block sm:text-base">{m.value}</span>
                        <span className="text-slate-600 text-[10px] sm:text-xs block mt-0.5 font-light">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Project Live Link */}
              <div className="p-6 pt-0 mt-auto">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </DemoLayout>
  );
}
