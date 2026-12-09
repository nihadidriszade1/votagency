import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';

interface ValueCardItem {
  id: string;
  title: string;
  desc: string;
}

export default function ValuesSection() {
  const [sectionRef, isRevealed] = useScrollReveal<HTMLElement>();

  const values: ValueCardItem[] = [
    {
      id: '01',
      title: 'Yaradıcılıq & İnnovasiya',
      desc: 'Hər bir iş prosesində və hər bir layihədə yaradıcı, innovativ və son dərəcə effektiv rəqəmsal yolları tətbiq edirik.'
    },
    {
      id: '02',
      title: 'Misilsiz Unikallıq',
      desc: 'Müştərilərimizin gözləntilərini aşan, elit, tam fərdi və markanıza dəyər qatan xüsusi dizayn yanaşmasına diqqət yetiririk.'
    },
    {
      id: '03',
      title: 'Dürüstlük & Şəffaflıq',
      desc: 'Müştərilərimiz və tərəfdaşlarımız ilə olan bütün əlaqələrimizdə hər zaman dürüstlük, etibarlılıq və şəffaflıq prinsipi əsasdır.'
    },
    {
      id: '04',
      title: 'Əməkdaşlıq & Məsuliyyət',
      desc: 'Komanda daxilində və müştərilərimizlə güclü sinergiya yaradaraq nəticəyə zəmanət verir, layihələrimizə tam məsuliyyət daşıyırıq.'
    }
  ];

  return (
    <section
      id="values"
      ref={sectionRef}
      className={`py-24 md:py-32 px-6 border-t border-border-rengi/30 relative transition-all duration-1000 overflow-hidden ${
        isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[40vh] bg-gradient-to-r from-mor/5 to-transparent blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          badge="Bizim Dəyərlərimiz"
          title="Prinsiplərimiz və"
          highlightedText="Dəyərlərimiz"
          description="VOT Agency olaraq uğurlu layihələrin təməlində duran 4 əsas fəaliyyət prinsipimiz."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, idx) => (
            <div
              key={value.id}
              style={{ transitionDelay: `${idx * 150}ms` }}
              className={`group glass-card p-8 rounded-2xl border border-white/5 flex flex-col justify-between min-h-[260px] transition-all duration-500 hover:-translate-y-2 hover:border-mor/40 hover:shadow-[0_12px_40px_rgba(139,92,246,0.1)] ${
                isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div>
                {/* Index / Accent border header */}
                <div className="flex items-end justify-between mb-6">
                  {/* Large Stylized display number */}
                  <span className="text-4xl sm:text-5xl font-semibold font-heading tracking-wider leading-none bg-gradient-to-r from-mor via-[#818cf8] to-glow-end bg-clip-text text-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300">
                    {value.id}
                  </span>
                  
                  {/* Subtle bar divider */}
                  <span className="w-12 h-1 bg-border-rengi group-hover:bg-gradient-to-r group-hover:from-mor group-hover:to-glow-end rounded-full transition-all duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold text-lg sm:text-xl mb-3 font-heading group-hover:text-mor transition-colors">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  {value.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
