export interface ServiceItem {
  id: number;
  title: string;
  desc: string;
  slug: string;
}

export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Vebsayt Qurucusu",
    desc: "Müasir dizayna malik, sürətli və mobil uyumlu korporativ və fərdi veb-saytların sıfırdan hazırlanması.",
    slug: "website-builder"
  },
  {
    id: 2,
    title: "CRM Sistemləri",
    desc: "Müştəri məlumatlarının idarə edilməsi, satış hunisi və müştəri əlaqələrinin vahid platformadan avtomatlaşdırılması.",
    slug: "crm"
  },
  {
    id: 3,
    title: "Mühasibatlıq və Maliyyə",
    desc: "Şirkətinizin maliyyə dövriyyəsini, gəlir-xərc uçotunu və mühasibat sənədlərini izləyən rəqəmsal panel.",
    slug: "accounting"
  },
  {
    id: 4,
    title: "Marketinq Avtomatlaşdırılması",
    desc: "SMS, e-poçt və sosial media reklam kampaniyalarının avtomatik planlaşdırılması, hədəflənməsi və idarə edilməsi.",
    slug: "marketing-automation"
  },
  {
    id: 5,
    title: "Görüşlər və Layihə İdarəedilməsi",
    desc: "İşçi təqvimlərinin tənzimlənməsi, tapşırıqların planlaşdırılması və onlayn müştəri növbələşməsi.",
    slug: "appointments-project"
  },
  {
    id: 6,
    title: "ERP İnteqrasiya Sistemi",
    desc: "Şirkətin bütün daxili departamentlərini, resurslarını və iş axınlarını birləşdirən mərkəzi idarəetmə sistemi.",
    slug: "erp"
  },
  {
    id: 7,
    title: "Anbar və Resurs İdarəetməsi",
    desc: "Məhsul anbarının idarə edilməsi, təchizat zəncirinin planlaşdırılması və anlıq qalıq hesabatları.",
    slug: "inventory-resource"
  },
  {
    id: 8,
    title: "E-Ticarət Həlləri",
    desc: "Müasir onlayn mağazalar, təhlükəsiz ödəniş sistemləri və istifadəçi dostu alış-veriş platformaları.",
    slug: "ecommerce"
  },
  {
    id: 9,
    title: "Süni İntellekt (AI) Layeri",
    desc: "Biznes proseslərinizi avtomatlaşdıran ağıllı çatbotlar, AI agentləri və avtomatlaşdırma mexanizmləri.",
    slug: "ai-automation"
  },
  {
    id: 10,
    title: "Analitika və BI Dashboard",
    desc: "Satış göstəricilərini, brend performansını və biznes hesabatlarını vizual qrafiklərlə təqdim edən hesabat panelləri.",
    slug: "analytics-bi"
  }
];
