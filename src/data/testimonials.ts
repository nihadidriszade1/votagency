export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Elnur Qasımov",
    role: "Təsisçi & CEO",
    company: "Monc Group",
    text: "VOT Agency ilə işbirliyimiz sayəsində brendimizin rəqəmsal vizual kimliyi tamamilə dəyişdi. Çəkdikləri 4K reels videoları sayəsində sosial media səhifələrimizdə izləyici sayı və satışlarımız qısa müddətdə 3 dəfə artdı.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 2,
    name: "Leyla Məmmədova",
    role: "Marketinq Direktoru",
    company: "Saner Plaza",
    text: "Veb saytımızın və rezervasiya sistemimizin yenidən qurulmasını VOT Agency komandasına həvalə etdik. İdeal interfeys dizaynı, sürətli yüklənmə və möhtəşəm optimallaşdırma nəticəsində müştəri məmnuniyyətimiz əhəmiyyətli dərəcədə yüksəldi.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 3,
    name: "Fərid Əliyev",
    role: "Həmtəsisçi",
    company: "Lumera Boutique",
    text: "Avtomatlaşdırılmış CRM və süni intellekt həlləri bizim işimizi inanılmaz dərəcədə yüngülləşdirdi. Müştəri müraciətlərinin avtomatik cavablandırılması və sifarişlərin qeydiyyatı artıq heç bir gecikmə olmadan saniyələr içində baş verir.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];
