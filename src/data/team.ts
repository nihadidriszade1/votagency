export interface TeamMember {
  id: 'ceo' | 'cto';
  name: string;
  role: string;
  initials: string;
  photo?: string;
  colorClass: string;
  desc: string;
  skills: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: 'ceo',
    name: 'Tamerlan Nəsrullayev',
    role: 'CEO & FOUNDER',
    initials: 'TN',
    photo: '/komanda/tamerlan-nesrullayev.webp',
    colorClass: 'text-[#00f0ff]',
    desc: 'Tamerlan Nəsrullayev - VOT Agency-nin təsisçisi və rəhbəridir. Rəqəmsal marketinq, biznesin inkişafı, SWOT analizi və strateji planlaşdırma sahəsində geniş təcrübəyə malikdir. Müştərilərin rəqəmsal ekosistemlərinin qurulmasında və böyümə strategiyalarının (Roadmap) hazırlanmasında birbaşa rəhbərlik edir.',
    skills: ['Biznes Strategiyası', 'Rəqəmsal Marketinq', 'SWOT Analiz', 'Müştəri Əlaqələri', 'Layihə İdarəetməsi']
  },
  {
    id: 'cto',
    name: 'Rafiq Safarov',
    role: 'CTO',
    initials: 'RS',
    colorClass: 'text-mor',
    desc: 'Rafiq Safarov - VOT Agency-nin texniki direktorudur (CTO). Kompleks veb platformaların, verilənlər bazalarının idarə edilməsi, süni intellekt avtomatlaşdırmaları (Make, n8n, OpenAI API) və bulud infrastrukturlarının qurulması sahəsində peşəkar mütəxəssisdir. Layihələrin texniki mükəmməlliyinə və təhlükəsizliyinə cavabdehdir.',
    skills: ['React / TypeScript', 'Node.js', 'AI Avtomatlaşdırma', 'Server & Cloud Ops', 'Sistem Arxitekturası']
  }
];
