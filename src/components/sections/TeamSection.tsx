import { useState } from 'react';
import { teamMembers } from '../../data/team';
import type { TeamMember } from '../../data/team';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  
  // Scroll reveals
  const [introRef, isIntroRevealed] = useScrollReveal<HTMLDivElement>();
  const [teamRef, isTeamRevealed] = useScrollReveal<HTMLElement>();

  const handleScrollToContact = () => {
    setSelectedMember(null);
    const element = document.getElementById('contact');
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div id="team" className="relative">
      {/* 1. Creative Intro Banner */}
      <section
        ref={introRef}
        className={`py-20 md:py-28 px-6 bg-qara/10 border-t border-border-rengi/30 relative text-center overflow-hidden transition-all duration-1000 ${
          isIntroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-mor/5 to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight font-heading mb-4">
            Rəqəmsal Strategiya və İcra
          </h2>
          <h3 className="text-mor font-bold text-base sm:text-lg uppercase tracking-wider mb-6 font-heading">
            İnnovasiyanın Uçuş Aldığı Yer
          </h3>
          <p className="text-boz text-base md:text-lg font-light leading-relaxed mb-6">
            Bizim yaradıcı yanaşmamız müştərilərimizin fərqli və unikal ideyalarını həyata keçirməkdə olan bacarığımızın təzahürüdür. Hər bir layihədə, texnologiya sahəsində yüksək bacarığa sahib komandamız müştərilərimizə unikal və diqqətçəkən dizaynlar, etibarlı veb platformalar və ağıllı avtomatlaşdırmalar təklif edir.
          </p>
          <p className="text-boz text-sm md:text-base font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            Keyfiyyət və məsuliyyət prinsipləri altında formalaşan portfelimiz, müxtəlif sahələrdə olan zəngin təcrübəmizin sübutudur. Gəlin, biznesinizi birgə yüksəldək!
          </p>
          
          <Button
            variant="outline"
            onClick={() => {
              const element = document.getElementById('team-grid-anchor');
              if (element) {
                const yOffset = -80;
                const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: 'smooth' });
              }
            }}
            className="gap-2 group border-white/10 hover:border-mor/40"
          >
            Komandamızla Tanış Olun
            <svg className="w-4 h-4 fill-current group-hover:translate-y-1 transition-transform" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </Button>
        </div>
      </section>

      {/* 2. Team Grid Section */}
      <section
        id="team-grid-anchor"
        ref={teamRef}
        className={`py-24 md:py-32 px-6 border-t border-border-rengi/30 bg-qara/5 relative transition-all duration-1000 ${
          isTeamRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Bizim Peşəkar Heyət"
            title="Sinergiya Yaradan"
            highlightedText="Komandamız"
            description="Biznesinizi uğura aparan və hər bir detala peşəkarlıqla yanaşan rəqəmsal memarlarımız."
            align="center"
          />

          {/* Grid layout for portrait cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto mt-12">
            {teamMembers.map((member) => {
              const isCEO = member.id === 'ceo';
              const ringColor = isCEO ? 'border-[#00f0ff] bg-[#00f0ff]/5 shadow-[#00f0ff]/10' : 'border-mor bg-mor/5 shadow-mor/10';
              const glowColor = isCEO ? 'hover:border-[#00f0ff]/40 hover:shadow-[0_8px_30px_rgba(0,240,255,0.12)]' : 'hover:border-mor/40 hover:shadow-[0_8px_30px_rgba(139,92,246,0.12)]';
              
              return (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className={`group text-center glass-card p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-between min-h-[360px] cursor-pointer transition-all duration-300 outline-none ${glowColor}`}
                >
                  <div className="flex flex-col items-center w-full">
                    {/* Glowing Avatar circle */}
                    <div className={`w-24 h-24 rounded-full border-2 overflow-hidden flex items-center justify-center text-white text-3xl font-semibold font-heading shadow-lg mb-6 transition-transform duration-500 group-hover:scale-105 ${ringColor}`}>
                      {member.photo ? (
                        <img src={member.photo} alt={`${member.name} — ${member.role}, VOT Agency`} width={96} height={96} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      ) : (
                        member.initials
                      )}
                    </div>

                    {/* Member Details */}
                    <h3 className="text-white font-semibold text-xl sm:text-2xl mb-1 group-hover:text-mor transition-colors font-heading">
                      {member.name}
                    </h3>
                    <p className={`text-xs font-semibold uppercase tracking-widest mb-4 ${member.colorClass}`}>
                      {member.role}
                    </p>
                    <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xs px-2 mb-6">
                      {member.desc}
                    </p>
                  </div>

                  {/* Profile CTA Badges */}
                  <div className="w-full border-t border-white/5 pt-5 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">
                    <span className="bg-white/2 px-3 py-1.5 rounded-full border border-white/5">
                      {member.skills[0]}
                    </span>
                    <span className="text-mor font-bold flex items-center gap-1 group-hover:underline">
                      Profilə bax
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </svg>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Team Biography Modal (Adapted for type="content") */}
      <Modal
        isOpen={selectedMember !== null}
        onClose={() => setSelectedMember(null)}
        title={selectedMember?.name || 'Komanda Üzvü'}
        type="content"
      >
        {selectedMember && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
            {/* Left Column: Visual details */}
            <div className="md:col-span-4 flex flex-col items-center justify-center bg-qara/50 border border-white/5 rounded-2xl p-6 h-[260px] relative overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-mor/5 to-transparent pointer-events-none" />
              
              {/* Initials Badge */}
              <div className={`w-28 h-28 rounded-full bg-qara/80 border-4 overflow-hidden flex items-center justify-center text-white text-4xl font-semibold font-heading shadow-xl mb-4 ${
                selectedMember.id === 'ceo' ? 'border-[#00f0ff]' : 'border-mor'
              }`}>
                {selectedMember.photo ? (
                  <img src={selectedMember.photo} alt={selectedMember.name} width={112} height={112} className="w-full h-full object-cover" />
                ) : (
                  selectedMember.initials
                )}
              </div>
              
              <h4 className="text-white font-semibold text-lg font-heading">{selectedMember.name}</h4>
              <p className={`text-xs font-semibold tracking-widest uppercase mt-1 ${selectedMember.colorClass}`}>
                {selectedMember.role}
              </p>
            </div>

            {/* Right Column: Bio CV text */}
            <div className="md:col-span-8 flex flex-col justify-between h-full min-h-[260px]">
              <div>
                <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3 font-heading">Haqqında</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light mb-6">
                  {selectedMember.desc}
                </p>

                <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3 font-heading">Əsas Bacarıqlar</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMember.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-white/5 border border-white/5 text-slate-300 text-xs px-3 py-1 rounded-md font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button footer */}
              <div className="flex justify-end mt-8 border-t border-white/5 pt-5 gap-3 shrink-0">
                <Button
                  variant="outline"
                  onClick={() => setSelectedMember(null)}
                >
                  Bağla
                </Button>
                <Button
                  variant="primary"
                  onClick={handleScrollToContact}
                >
                  Əlaqə Saxla
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
