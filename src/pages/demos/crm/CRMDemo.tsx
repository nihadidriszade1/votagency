import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router';
import { 
  BarChart3, Users, Kanban, Calendar, PieChart, Search, Plus, 
  Clock, Trash2, Mail, Phone, Building2, DollarSign, TrendingUp, 
  Filter, ChevronLeft, ChevronRight, X, Briefcase, CheckCircle, 
  Award, ListFilter, Zap, Settings, 
  FileText, ArrowUp, ArrowDown, UserPlus, Lock, MessageCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart as RechartsPieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import Button from '../../../components/ui/Button';
import CRMProductTour from './CRMProductTour';
import '../../../yeni.css';

// === TYPES ===
interface Rep {
  id: string;
  name: string;
  initials: string;
  colorClass: string;
  email: string;
  role: string;
}

interface FileItem {
  name: string;
  size: string;
  date: string;
}

interface Contact {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  status: 'Yeni' | 'Əlaqə Saxlanıldı' | 'Kvalifikasiya' | 'Müştəri';
  repId: string;
  leadScore: number;
  industry: string;
  companySize: string;
  budgetRange: string;
  files?: FileItem[];
  channels?: string[];
}

interface Deal {
  id: number;
  title: string;
  company: string;
  value: number;
  stage: 'new' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost';
  contactId: number;
  repId: string;
  daysInStage: number;
  closeDate: string;
  probability: number;
  files?: FileItem[];
  contractSigned?: boolean;
  paymentReceived?: boolean;
  invoiceAttached?: boolean;
  invoiceId?: string;
}

interface ActivityLog {
  id: number;
  type: 'call' | 'email' | 'meeting' | 'task' | 'whatsapp';
  title: string;
  contactName: string;
  date: string;
  time: string;
  status: 'Upcoming' | 'Completed' | 'Overdue';
  description: string;
  assignedTo: string;
  priority: 'low' | 'medium' | 'high';
}

interface TimelineEvent {
  id: number;
  contactId?: number;
  dealId?: number;
  type: 'call' | 'email' | 'meeting' | 'task' | 'stage_change' | 'comment' | 'note' | 'whatsapp';
  title: string;
  description: string;
  date: string;
  time: string;
  actor: string;
}

interface AutomationRule {
  id: string;
  title: string;
  description: string;
  active: boolean;
}

interface AutomationLog {
  time: string;
  text: string;
}

interface Invoice {
  id: string;
  dealId: number;
  contactName: string;
  company: string;
  dealTitle: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  taxRate: number;
  items: Array<{ description: string; qty: number; price: number }>;
}

interface InboxLead {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  channel: 'WhatsApp' | 'Instagram' | 'Facebook Ads' | 'Veb sayt';
  message: string;
  budgetRange: string;
  timeAgo: string;
  status: 'pending' | 'converted';
  assignedToRepId: string;
}

interface WhatsAppMessage {
  id: number;
  sender: 'contact' | 'rep';
  text: string;
  time: string;
}

// === SEED DATA ===
const seedReps: Rep[] = [
  { id: 'rep1', name: 'Fərid Əliyev', initials: 'FƏ', colorClass: 'text-mor bg-mor/10 border-mor/20', email: 'farid@vot.az', role: 'Satış Rəhbəri' },
  { id: 'rep2', name: 'Leyla Məmmədova', initials: 'LM', colorClass: 'text-[#0E9384] bg-[#0E9384]/10 border-[#0E9384]/20', email: 'leyla@vot.az', role: 'Böyük Satış Meneceri' },
  { id: 'rep3', name: 'Orxan Hüseynov', initials: 'OH', colorClass: 'text-[#D97706] bg-[#D97706]/10 border-[#D97706]/20', email: 'orxan@vot.az', role: 'Satış Meneceri' },
  { id: 'rep4', name: 'Günel Rüstəmova', initials: 'GR', colorClass: 'text-[#2563EB] bg-[#2563EB]/10 border-[#2563EB]/20', email: 'gunel@vot.az', role: 'Satış Meneceri' }
];

const seedFiles: FileItem[] = [
  { name: 'Texniki_Tələblər_v1.pdf', size: '2.4 MB', date: '2026-06-20' },
  { name: 'Qiymət_Təklifi_Saziş.docx', size: '1.1 MB', date: '2026-06-25' },
  { name: 'Xidmət_Müqaviləsi_Qaralama.pdf', size: '850 KB', date: '2026-06-26' }
];

const seedContacts: Contact[] = [
  { id: 1, name: 'Anar Vəliyev', company: 'Samor SaaS', email: 'anar@samor.az', phone: '050 432 11 00', source: 'Vebsayt', status: 'Kvalifikasiya', repId: 'rep1', leadScore: 88, industry: 'Texnologiya', companySize: '11-50', budgetRange: '15k-50k AZN', files: [seedFiles[0], seedFiles[1]] },
  { id: 2, name: 'Nigar Həsənova', company: 'Monc Retail', email: 'nigar@monc.az', phone: '070 876 54 32', source: 'Referal', status: 'Əlaqə Saxlanıldı', repId: 'rep2', leadScore: 72, industry: 'Pərakəndə', companySize: '51-200', budgetRange: '15k-50k AZN', files: [seedFiles[1]] },
  { id: 3, name: 'Elçin Quliyev', company: 'Saner Plaza', email: 'elchin@sanerplaza.com', phone: '055 998 88 77', source: 'Sosial Media', status: 'Kvalifikasiya', repId: 'rep3', leadScore: 65, industry: 'Tikinti', companySize: '51-200', budgetRange: '5k-15k AZN', files: [] },
  { id: 4, name: 'Səbinə Əliyeva', company: 'Lumera Medical', email: 'sabina@lumera.com.az', phone: '050 111 22 33', source: 'Vebsayt', status: 'Müştəri', repId: 'rep4', leadScore: 95, industry: 'Səhiyyə', companySize: '11-50', budgetRange: '1k-5k AZN', files: [seedFiles[2]] },
  { id: 5, name: 'Rauf İsmayılov', company: 'Nexus Finance', email: 'rauf@nexus-mind.net', phone: '050 222 33 44', source: 'Soyuq Zəng', status: 'Yeni', repId: 'rep1', leadScore: 38, industry: 'Maliyyə', companySize: '1-10', budgetRange: '5k-15k AZN', files: [] },
  { id: 6, name: 'Nərmin Məmmədova', company: 'Karagöz Cafe', email: 'narmin@karagoz.az', phone: '070 333 44 55', source: 'Tədbir', status: 'Əlaqə Saxlanıldı', repId: 'rep2', leadScore: 50, industry: 'Qida', companySize: '1-10', budgetRange: '1k-5k AZN', files: [] },
  { id: 7, name: 'Vüsal Qasımov', company: 'Formachi Construction', email: 'vusal@formachi.com', phone: '055 444 55 66', source: 'Vebsayt', status: 'Kvalifikasiya', repId: 'rep3', leadScore: 82, industry: 'Tikinti', companySize: '200+', budgetRange: '15k-50k AZN', files: [seedFiles[0]] },
  { id: 8, name: 'Aysel Rzayeva', company: 'Baku Sweet', email: 'aysel@bakusweet.az', phone: '050 555 66 77', source: 'Referal', status: 'Müştəri', repId: 'rep4', leadScore: 92, industry: 'Qida', companySize: '11-50', budgetRange: '5k-15k AZN', files: [seedFiles[1], seedFiles[2]] },
  { id: 9, name: 'Emin Məmmədov', company: 'Next Level SaaS', email: 'emin@nextlevel.az', phone: '070 666 77 88', source: 'Sosial Media', status: 'Yeni', repId: 'rep1', leadScore: 45, industry: 'Texnologiya', companySize: '11-50', budgetRange: '5k-15k AZN', files: [] },
  { id: 10, name: 'Lalə Rüstəmova', company: 'Baku White City', email: 'lala@bwc.az', phone: '055 777 88 99', source: 'Tədbir', status: 'Müştəri', repId: 'rep2', leadScore: 96, industry: 'Tikinti', companySize: '200+', budgetRange: '50k+ AZN', files: [seedFiles[0], seedFiles[1], seedFiles[2]] },
  { id: 11, name: 'Cəmil Əliyev', company: 'Caspian Logistics', email: 'camil@caspianlog.az', phone: '050 888 99 00', source: 'Soyuq Zəng', status: 'Yeni', repId: 'rep3', leadScore: 28, industry: 'Nəqliyyat', companySize: '51-200', budgetRange: '5k-15k AZN', files: [] },
  { id: 12, name: 'Təranə Cəfərova', company: 'MediClinic', email: 'tarana@mediclinic.az', phone: '070 999 00 11', source: 'Vebsayt', status: 'Əlaqə Saxlanıldı', repId: 'rep4', leadScore: 55, industry: 'Səhiyyə', companySize: '51-200', budgetRange: '15k-50k AZN', files: [] },
  { id: 13, name: 'Murad Kərimov', company: 'Premium Auto', email: 'murad@premiumauto.az', phone: '055 222 11 00', source: 'Referal', status: 'Müştəri', repId: 'rep1', leadScore: 90, industry: 'Pərakəndə', companySize: '11-50', budgetRange: '1k-5k AZN', files: [] },
  { id: 14, name: 'Sevinc Şirinova', company: 'Sweet Bakery', email: 'sevinj@sweetbakery.az', phone: '050 333 22 11', source: 'Sosial Media', status: 'Əlaqə Saxlanıldı', repId: 'rep2', leadScore: 48, industry: 'Qida', companySize: '1-10', budgetRange: '1k-5k AZN', files: [] },
  { id: 15, name: 'Rəşad Nağıyev', company: 'Smart Home Tech', email: 'rashad@smarthome.az', phone: '070 444 33 22', source: 'Soyuq Zəng', status: 'Yeni', repId: 'rep3', leadScore: 30, industry: 'Texnologiya', companySize: '1-10', budgetRange: '5k-15k AZN', files: [] }
];

const seedDeals: Deal[] = [
  { id: 101, title: 'ERP Portal İnteqrasiyası', company: 'Samor SaaS', value: 15000, stage: 'qualified', contactId: 1, repId: 'rep1', daysInStage: 4, closeDate: '2026-07-15', probability: 25, files: [seedFiles[0], seedFiles[1]] },
  { id: 102, title: 'Mobil Mağaza Tətbiqi', company: 'Monc Retail', value: 22000, stage: 'proposal', contactId: 2, repId: 'rep2', daysInStage: 12, closeDate: '2026-07-28', probability: 50, files: [seedFiles[1]] },
  { id: 103, title: 'Ofis Rezervasiya Paneli', company: 'Saner Plaza', value: 8500, stage: 'negotiation', contactId: 3, repId: 'rep3', daysInStage: 8, closeDate: '2026-07-10', probability: 75, files: [] },
  { id: 104, title: 'Klinika Veb Landing Səhifəsi', company: 'Lumera Medical', value: 4500, stage: 'won', contactId: 4, repId: 'rep4', daysInStage: 20, closeDate: '2026-06-20', probability: 100, files: [seedFiles[2]] },
  { id: 105, title: 'Ağıllı AI Konsultasiya Botu', company: 'Nexus Finance', value: 12000, stage: 'negotiation', contactId: 5, repId: 'rep1', daysInStage: 15, closeDate: '2026-07-22', probability: 75, files: [] },
  { id: 106, title: 'Sosial Media Marketinq', company: 'Karagöz Cafe', value: 3200, stage: 'new', contactId: 6, repId: 'rep2', daysInStage: 1, closeDate: '2026-08-01', probability: 10, files: [] },
  { id: 107, title: 'ERP Proses Optimizasiyası', company: 'Formachi Construction', value: 32000, stage: 'proposal', contactId: 7, repId: 'rep3', daysInStage: 9, closeDate: '2026-08-15', probability: 50, files: [seedFiles[0]] },
  { id: 108, title: 'B2C E-Ticarət Platforması', company: 'Baku Sweet', value: 6800, stage: 'won', contactId: 8, repId: 'rep4', daysInStage: 14, closeDate: '2026-06-18', probability: 100, files: [seedFiles[1], seedFiles[2]] },
  { id: 109, title: 'Mərkəzi CRM Quraşdırılması', company: 'Caspian Logistics', value: 5500, stage: 'new', contactId: 11, repId: 'rep3', daysInStage: 2, closeDate: '2026-08-10', probability: 10, files: [] },
  { id: 110, title: 'SaaS Hospital Portal MVP', company: 'MediClinic', value: 18000, stage: 'qualified', contactId: 12, repId: 'rep4', daysInStage: 6, closeDate: '2026-07-30', probability: 25, files: [] },
  { id: 111, title: 'Açıq Sahə Banner Dizaynları', company: 'Premium Auto', value: 2400, stage: 'lost', contactId: 13, repId: 'rep1', daysInStage: 30, closeDate: '2026-06-10', probability: 0, files: [] }
];

const seedActivities: ActivityLog[] = [
  { id: 201, type: 'call', title: 'İlkin Görüş Zəngi', contactName: 'Rauf İsmayılov', date: '2026-06-26', time: '10:30', status: 'Completed', description: 'CRM ehtiyacları və komanda ölçüsü barədə danışıldı. Çox maraqlıdır.', assignedTo: 'rep1', priority: 'medium' },
  { id: 202, type: 'meeting', title: 'ERP Təqdimat Görüşü', contactName: 'Anar Vəliyev', date: '2026-06-26', time: '15:00', status: 'Completed', description: 'ERP sisteminin anbar modulu nümayiş etdirildi. Təklif gözləyirlər.', assignedTo: 'rep1', priority: 'high' },
  { id: 203, type: 'email', title: 'Kommersiya Təklifinin Göndərilməsi', contactName: 'Nigar Həsənova', date: '2026-06-26', time: '11:00', status: 'Completed', description: 'Mobil tətbiq üçün 22k AZN-lik təklif PDF formatında göndərildi.', assignedTo: 'rep2', priority: 'high' },
  { id: 204, type: 'task', title: 'Müqavilə Sənədlərini Hazırla', contactName: 'Sabina Əliyeva', date: '2026-06-26', time: '18:00', status: 'Upcoming', description: 'Won statuslu layihə üçün müqavilə şablonunu hazırlamaq və hüquqşünasa göndərmək.', assignedTo: 'rep4', priority: 'high' },
  { id: 205, type: 'call', title: 'Təqib (Follow-up) Zəngi', contactName: 'Elçin Quliyev', date: '2026-06-27', time: '12:00', status: 'Upcoming', description: 'Rezervasiya paneli qiymət razılaşması barədə rəy almaq.', assignedTo: 'rep3', priority: 'medium' },
  { id: 206, type: 'meeting', title: 'Layihə Başlanğıc Görüşü', contactName: 'Aysel Rzayeva', date: '2026-06-29', time: '11:30', status: 'Upcoming', description: 'İlk onboarding görüşü, dizayn detallarının müzakirəsi.', assignedTo: 'rep4', priority: 'high' },
  { id: 207, type: 'email', title: 'Klinika təklif xatırlatması', contactName: 'Təranə Cəfərova', date: '2026-06-24', time: '10:00', status: 'Overdue', description: 'Göndərilmiş ilkin sorğu anketi barədə xatırlatma məktubu yazmaq.', assignedTo: 'rep4', priority: 'low' },
  { id: 208, type: 'call', title: 'Soyuq zəng təqib', contactName: 'Cəmil Əliyev', date: '2026-06-25', time: '16:00', status: 'Overdue', description: 'Müdiriyyətin CRM təqdimatına baxa bilməsi üçün vaxt təyin edilməsi zəngi.', assignedTo: 'rep3', priority: 'low' }
];

const seedTimelineEvents: TimelineEvent[] = [
  // Anar Vəliyev (1)
  { id: 301, contactId: 1, type: 'meeting', title: 'ERP Təqdimat Görüşü', description: 'ERP sisteminin anbar modulu nümayiş etdirildi. Təklif gözləyirlər.', date: '2026-06-26', time: '15:00', actor: 'Fərid Əliyev' },
  { id: 302, contactId: 1, type: 'stage_change', title: 'Mərhələ Dəyişdi', description: 'Sövdələşmə mərhələsi "Kvalifikasiya" (Qualified) olaraq yeniləndi.', date: '2026-06-24', time: '14:15', actor: 'Fərid Əliyev' },
  { id: 303, contactId: 1, type: 'email', title: 'Demo Görüş Sonrası', description: 'Məktub: "Salam Anar bəy, texniki tələbləri və ERP modullarını müzakirə etdiyimiz görüş üçün təşəkkür edirik. Hazırladığımız təkliflə bağlı suallarınız olarsa cavablandırmağa hazırıq."', date: '2026-06-23', time: '10:00', actor: 'Fərid Əliyev' },
  { id: 304, contactId: 1, type: 'comment', title: 'Komanda Şərhi', description: 'Müştəri inteqrasiya müddətinin 3 aydan az olmasını xüsusi vurğuladı.', date: '2026-06-23', time: '16:30', actor: 'Fərid Əliyev' },
  
  // Nigar Həsənova (2)
  { id: 305, contactId: 2, type: 'email', title: 'Qiymət təklifi və şərtlər', description: 'Məktub: "Salam Nigar xanım, mobil tətbiq layihəsi üzrə 22,000 AZN dəyərindəki rəsmi kommersiya təklifimiz əlavədədir."', date: '2026-06-26', time: '11:00', actor: 'Leyla Məmmədova' },
  { id: 306, contactId: 2, type: 'call', title: 'Telefon danışığı', description: 'Layihənin həcmi barədə ilkin zəng. Müştəri 4 fərqli mağaza üçün sinxronizasiya istəyir.', date: '2026-06-25', time: '12:00', actor: 'Leyla Məmmədova' },
  
  // Elçin Quliyev (3)
  { id: 307, contactId: 3, type: 'stage_change', title: 'Mərhələ Dəyişdi', description: 'Sövdələşmə mərhələsi "Danışıqlar" (Negotiation) olaraq yeniləndi.', date: '2026-06-25', time: '10:00', actor: 'Orxan Hüseynov' },
  { id: 308, contactId: 3, type: 'note', title: 'Daxili Qeyd', description: 'Ofis zalları üçün saatlıq rezervasiya API-si inteqrasiya edilməlidir.', date: '2026-06-22', time: '15:20', actor: 'Orxan Hüseynov' },

  // Deals timeline links (we can associate events with dealId too)
  { id: 309, dealId: 101, type: 'stage_change', title: 'Mərhələ Dəyişdi', description: 'ERP Portal İnteqrasiyası sövdələşməsi "Kvalifikasiya" mərhələsinə keçirildi.', date: '2026-06-24', time: '14:15', actor: 'Fərid Əliyev' },
  { id: 310, dealId: 102, type: 'email', title: 'Təklif Göndərildi', description: 'Mobil Mağaza Tətbiqi layihəsi üçün 22k AZN təklif məktubu göndərildi.', date: '2026-06-26', time: '11:00', actor: 'Leyla Məmmədova' }
];

const seedAutomationRules: AutomationRule[] = [
  { id: 'auto1', title: 'Ləngiyən Sövdələr üzrə Xəbərdarlıq', description: 'Sövdələşmə "Təklif" mərhələsində 5 gündən çox qaldıqda owner-ə xəbərdarlıq göndər.', active: true },
  { id: 'auto2', title: 'Sayt Müraciətlərinin Bölüşdürülməsi', description: 'Vebsaytdan yeni lead daxil olduqda onu round-robin prinsipi ilə rep-lərə təyin et.', active: true },
  { id: 'auto3', title: 'Müqavilə Tamamlanma Təbriki', description: 'Sövdələşmə "Won" olaraq işarələndikdə daxili kanala təbrik bildirişi göndər.', active: false },
  { id: 'auto4', title: 'Riskli Müştəri İdentifikasiyası', description: 'Müştəri ilə 30 gündür heç bir fəaliyyət qeydə alınmayıbsa, statusunu "Riskli" et.', active: true }
];

export default function CRMDemo() {
  // === STATE ===
  const [currentView, setCurrentView] = useState<'dashboard' | 'contacts' | 'pipeline' | 'activities' | 'reports' | 'automations' | 'settings' | 'inbox' | 'invoices' | 'rules'>('dashboard');
  const [tourCompleted, setTourCompleted] = useState(false);
  const [currentRole, setCurrentRole] = useState<'ceo' | 'manager' | 'rep' | 'accountant' | 'support' | 'designer'>('ceo');
  const [supportActiveTab, setSupportActiveTab] = useState<'contacts' | 'tickets'>('contacts');

  // Multi-channel Lead Inbox seed data
  const [inboxLeads, setInboxLeads] = useState<InboxLead[]>([
    { id: 301, name: 'Tural Məmmədov', company: 'Baku Devs', email: 'tural@bakudevs.az', phone: '070 512 88 99', channel: 'WhatsApp', message: 'Salam, mobil tətbiq hazırlanması ilə bağlı qiymət öyrənmək istərdik. Təxmini büdcəmiz 15k AZN-dir.', budgetRange: '15k-50k AZN', timeAgo: '2 dəq əvvəl', status: 'pending', assignedToRepId: 'rep3' },
    { id: 302, name: 'Aydan Səlimova', company: 'Aysel Boutique', email: 'aydan@aysel.az', phone: '055 888 12 34', channel: 'Instagram', message: 'Yeni kolleksiyamızın SMM və loqo dizaynı üçün qiymət təklifi alaq.', budgetRange: '3k-15k AZN', timeAgo: '15 dəq əvvəl', status: 'pending', assignedToRepId: 'rep4' },
    { id: 303, name: 'Ramil Qasımov', company: 'Megastore MMC', email: 'ramil@megastore.az', phone: '050 333 44 55', channel: 'Veb sayt', message: 'Korporativ veb-saytın yenilənməsi və ERP inteqrasiyası layihəsi üçün təklif.', budgetRange: '50k+ AZN', timeAgo: '1 saat əvvəl', status: 'pending', assignedToRepId: 'rep2' },
    { id: 304, name: 'Elnur Quliyev', company: 'Fresh Cafe', email: 'elnur@freshcafe.az', phone: '077 123 45 67', channel: 'Facebook Ads', message: 'Kafemiz üçün QR menyu və sayt sifariş etmək istəyirik.', budgetRange: '3k-15k AZN', timeAgo: '4 saat əvvəl', status: 'converted', assignedToRepId: 'rep1' },
  ]);

  // Business Rules states
  const [businessRules, setBusinessRules] = useState([
    { id: 'rule_contract', title: 'Müqavilə Şərti (Negotiation / Won Mərhələsi)', desc: 'Sövdələşməni Negotiation (Danışıqlar) və ya Won (Qazanıldı) mərhələsinə keçirmək üçün layihə müqaviləsi mütləq imzalanmalıdır.', active: true },
    { id: 'rule_payment', title: 'İlkin Ödəniş Şərti (Won Mərhələsi)', desc: 'Sövdələşməni Won (Qazanıldı) mərhələsinə keçirmək üçün ilkin ödəniş statusu mütləq Qəbul Edildi olmalıdır.', active: true },
    { id: 'rule_invoice_won', title: 'Faktura Şərti (Won Mərhələsi)', desc: 'Sövdələşməni Won (Qazanıldı) mərhələsinə keçirmək üçün ona bağlı hesab-faktura (Invoice) mütləq yaradılmalıdır.', active: true },
    { id: 'rule_invoice_close', title: 'Faktura Ödəniş Şərti (Ödənildi Statusu)', desc: 'Fakturanı ödənilmiş (Paid) etmək üçün ona bağlı sövdələşmə mütləq Won (Qazanıldı) mərhələsində olmalıdır.', active: false },
  ]);

  // Invoices billing states
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: 'INV-2026-101', dealId: 101, contactName: 'Anar Vəliyev', company: 'Samor SaaS', dealTitle: 'ERP Portal İnteqrasiyası', amount: 17700, issueDate: '2026-06-25', dueDate: '2026-07-05', status: 'Pending', taxRate: 18, items: [{ description: 'ERP Portal İnteqrasiyası xidməti', qty: 1, price: 15000 }] },
    { id: 'INV-2026-102', dealId: 102, contactName: 'Nigar Seyidova', company: 'Kabab House', dealTitle: 'Mobil Sifariş Tətbiqi', amount: 10030, issueDate: '2026-06-20', dueDate: '2026-06-30', status: 'Paid', taxRate: 18, items: [{ description: 'Mobil Sifariş Tətbiqi dizaynı və inkişafı', qty: 1, price: 8500 }] },
    { id: 'INV-2026-103', dealId: 103, contactName: 'Elşən Qasımov', company: 'Optimal Logistika', dealTitle: 'Logistika İzləmə Paneli', amount: 29500, issueDate: '2026-06-15', dueDate: '2026-06-25', status: 'Overdue', taxRate: 18, items: [{ description: 'Logistika İzləmə Paneli inkişafı', qty: 1, price: 25000 }] }
  ]);

  const [invoiceSearch, setInvoiceSearch] = useState('');
  const [invoiceStatusFilter, setInvoiceStatusFilter] = useState<'All' | 'Paid' | 'Pending' | 'Overdue'>('All');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false);
  const [invoiceDealId, setInvoiceDealId] = useState<number | null>(null);

  // WhatsApp Chats records seeded
  const [whatsappChats, setWhatsappChats] = useState<Record<number, WhatsAppMessage[]>>({
    1: [
      { id: 10, sender: 'contact', text: 'Salam, müqaviləni nə vaxt göndərə bilərsiniz?', time: '11:00' },
      { id: 11, sender: 'rep', text: 'Salam, Anar bəy. Müqavilə layihəsi bu gün günün sonunadək e-poçtunuza göndəriləcək.', time: '11:15' }
    ],
    2: [
      { id: 20, sender: 'contact', text: 'Salam Sarah xanım. İlkin ödənişi köçürdük, qəbzini WhatsApp-la atıram.', time: '10:30' },
      { id: 21, sender: 'rep', text: 'Salam Nigar xanım. Təşəkkür edirik, maliyyə şöbəmiz yoxlayıb ödənişi təsdiqləyəcək.', time: '10:45' }
    ]
  });
  const [whatsappInput, setWhatsappInput] = useState('');

  // Support Tickets seeded
  const [supportTickets, setSupportTickets] = useState([
    { id: 'TKT-991', contactName: 'Anar Vəliyev', company: 'Samor SaaS', subject: 'ERP portal inteqrasiyasında API xətası', priority: 'High', date: '2026-06-29', status: 'Açıq' },
    { id: 'TKT-992', contactName: 'Nigar Seyidova', company: 'Kabab House', subject: 'Tətbiqdə ödəniş düyməsi işləmir', priority: 'Medium', date: '2026-06-28', status: 'Gözləmədə' },
    { id: 'TKT-993', contactName: 'Rauf Həsənov', company: 'Azeri Retail', subject: 'Admin paneldə hesabatların yüklənməsi yavaşdır', priority: 'Low', date: '2026-06-25', status: 'Həll Olunub' }
  ]);

  const [contacts, setContacts] = useState<Contact[]>(seedContacts);
  const [deals, setDeals] = useState<Deal[]>(seedDeals);
  const [activities, setActivities] = useState<ActivityLog[]>(seedActivities);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(seedTimelineEvents);
  const [automationRules, setAutomationRules] = useState<AutomationRule[]>(seedAutomationRules);
  const [reps, setReps] = useState<Rep[]>(seedReps);
  const repsList = reps;
  const setRepsList = setReps;
  
  const [automationLogs, setAutomationLogs] = useState<AutomationLog[]>([
    { time: '18:10:45', text: '🤖 SİSTEM: Ləngiyən sövdə xəbərdarlığı işə düşdü. Leyla Məmmədovaya bildiriş göndərildi.' },
    { time: '17:30:12', text: '🤖 SİSTEM: "Baku Sweet" leadi üçün avtomatlaşdırma uğurla icra olundu.' },
    { time: '14:22:00', text: '🤖 SİSTEM: Yeni lead "Emin Məmmədov" üçün Fərid Əliyevə avto-təyinat icra edildi.' }
  ]);

  const [notifPrefs, setNotifPrefs] = useState({
    emailOnNewLead: true,
    emailOnTaskDue: true,
    pushOnDealWon: true,
    weeklyReport: false
  });

  const [pipelineStages, setPipelineStages] = useState([
    { key: 'new', label: 'Yeni Lead' },
    { key: 'qualified', label: 'Kvalifikasiya' },
    { key: 'proposal', label: 'Təklif' },
    { key: 'negotiation', label: 'Danışıqlar' },
    { key: 'won', label: 'Won (Qazanıldı)' },
    { key: 'lost', label: 'Lost (İtirilən)' }
  ]);

  // Search & Filters
  const [contactSearch, setContactSearch] = useState('');
  const [contactStatusFilter, setContactStatusFilter] = useState<string>('All');
  const [contactSourceFilter, setContactSourceFilter] = useState<string>('All');
  const [contactSort, setContactSort] = useState<'none' | 'score-desc' | 'score-asc'>('none');
  
  // Activities view filters
  const [activityRepFilter, setActivityRepFilter] = useState<'all' | 'my'>('all');
  const [activityPriorityFilter, setActivityPriorityFilter] = useState<string>('all');

  // Detail Modals / Panels
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [activeContactTab, setActiveContactTab] = useState<'overview' | 'timeline' | 'notes' | 'files' | 'deals' | 'whatsapp'>('overview');
  const [activeDealTab, setActiveDealTab] = useState<'overview' | 'timeline' | 'notes' | 'files'>('overview');
  const [activeReportsTab, setActiveReportsTab] = useState<'performance' | 'forecast'>('performance');
  
  // Modals visibility
  const [isAddContactOpen, setIsAddContactOpen] = useState(false);
  const [isAddDealOpen, setIsAddDealOpen] = useState(false);
  const [isAddActivityOpen, setIsAddActivityOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isInviteRepOpen, setIsInviteRepOpen] = useState(false);
  
  // Global search query
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [isGlobalSearchFocused, setIsGlobalSearchFocused] = useState(false);

  // Layout & UI
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Form states
  const [newContactName, setNewContactName] = useState('');
  const [newContactCompany, setNewContactCompany] = useState('');
  const [newContactEmail, setNewContactEmail] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactSource, setNewContactSource] = useState<Contact['source']>('Vebsayt');
  const [newContactRep, setNewContactRep] = useState('rep1');

  const [newDealTitle, setNewDealTitle] = useState('');
  const [newDealValue, setNewDealValue] = useState('');
  const [newDealContact, setNewDealContact] = useState('1');
  const [newDealRep, setNewDealRep] = useState('rep1');

  const [newActType, setNewActType] = useState<ActivityLog['type']>('call');
  const [newActTitle, setNewActTitle] = useState('');
  const [newActContact, setNewActContact] = useState('Anar Vəliyev');
  const [newActDate, setNewActDate] = useState('');
  const [newActTime, setNewActTime] = useState('');
  const [newActDesc, setNewActDesc] = useState('');
  const [newActRep, setNewActRep] = useState('rep1');
  const [newActPriority, setNewActPriority] = useState<'low' | 'medium' | 'high'>('medium');

  // Email modal states
  const [emailTarget, setEmailTarget] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [emailContactId, setEmailContactId] = useState<number | null>(null);

  // Collaboration comment state
  const [newCommentText, setNewCommentText] = useState('');

  // Rep invite form states
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Satış Meneceri');

  // Contact details custom fields edit states
  const [editIndustry, setEditIndustry] = useState('');
  const [editCompanySize, setEditCompanySize] = useState('');
  const [editBudgetRange, setEditBudgetRange] = useState('');

  // Editable note state for contact detail drawer
  const [contactNote, setContactNote] = useState('');

  // === TOAST LOGGER ===
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // === ROLE ACCESS DATA SELECTORS ===
  const visibleContacts = useMemo(() => {
    if (currentRole === 'ceo' || currentRole === 'manager' || currentRole === 'accountant' || currentRole === 'support') {
      return contacts;
    }
    if (currentRole === 'rep') {
      return contacts.filter(c => c.repId === 'rep5');
    }
    return [];
  }, [contacts, currentRole]);

  const visibleDeals = useMemo(() => {
    if (currentRole === 'ceo' || currentRole === 'manager' || currentRole === 'accountant') {
      return deals;
    }
    if (currentRole === 'rep') {
      return deals.filter(d => d.repId === 'rep5');
    }
    return [];
  }, [deals, currentRole]);

  const visibleActivities = useMemo(() => {
    if (currentRole === 'ceo' || currentRole === 'manager' || currentRole === 'accountant' || currentRole === 'support') {
      return activities;
    }
    if (currentRole === 'rep') {
      return activities.filter(a => a.assignedTo === 'rep5');
    }
    return [];
  }, [activities, currentRole]);

  // === CALCULATED METRICS ===
  const pipelineMetrics = useMemo(() => {
    const activeDeals = visibleDeals.filter(d => d.stage !== 'won' && d.stage !== 'lost');
    const totalPipeline = activeDeals.reduce((sum, d) => sum + d.value, 0);
    const openDealsCount = activeDeals.length;
    
    const wonDeals = visibleDeals.filter(d => d.stage === 'won');
    const lostDeals = visibleDeals.filter(d => d.stage === 'lost');
    const totalClosed = wonDeals.length + lostDeals.length;
    const winRate = totalClosed > 0 ? Math.round((wonDeals.length / totalClosed) * 100) : 0;
    
    const dueTodayCount = visibleActivities.filter(a => a.date === '2026-06-26' && a.status !== 'Completed').length;

    return { totalPipeline, openDealsCount, winRate, dueTodayCount };
  }, [visibleDeals, visibleActivities]);

  // Funnel chart data (opportunities by stage)
  const pipelineFunnelData = useMemo(() => {
    const stages: { stage: Deal['stage']; label: string; color: string }[] = [
      { stage: 'new', label: 'Yeni', color: '#5B2EE5' },
      { stage: 'qualified', label: 'Kvalifikasiya', color: '#6D48F0' },
      { stage: 'proposal', label: 'Təklif', color: '#5B2EE5' },
      { stage: 'negotiation', label: 'Danışıqlar', color: '#4F46E5' }
    ];
    return stages.map(s => {
      const value = visibleDeals
        .filter(d => d.stage === s.stage)
        .reduce((sum, d) => sum + d.value, 0);
      return { name: s.label, Məbləğ: value, fill: s.color };
    });
  }, [visibleDeals]);

  // Sales monthly trend chart data (mock, 6 months)
  const revenueTrendData = [
    { ay: 'Yan', Gəlir: 24000, Hədəf: 20000 },
    { ay: 'Fev', Gəlir: 18000, Hədəf: 22000 },
    { ay: 'Mar', Gəlir: 31000, Hədəf: 25000 },
    { ay: 'Apr', Gəlir: 29000, Hədəf: 28000 },
    { ay: 'May', Gəlir: 42000, Hədəf: 30000 },
    { ay: 'İyn', Gəlir: 49500, Hədəf: 35000 }
  ];

  const wonVsLostData = useMemo(() => {
    const months = [
      { key: '01', name: 'Yan' },
      { key: '02', name: 'Fev' },
      { key: '03', name: 'Mar' },
      { key: '04', name: 'Apr' },
      { key: '05', name: 'May' },
      { key: '06', name: 'İyn' }
    ];
    return months.map(m => {
      const wonSum = visibleDeals
        .filter(d => d.stage === 'won' && d.closeDate.split('-')[1] === m.key)
        .reduce((sum, d) => sum + d.value, 0);
      const lostSum = visibleDeals
        .filter(d => d.stage === 'lost' && d.closeDate.split('-')[1] === m.key)
        .reduce((sum, d) => sum + d.value, 0);
      return { ay: m.name, Qazanılan: wonSum, İtirilən: lostSum };
    });
  }, [visibleDeals]);

  // Lead source pie data
  const leadSourceData = useMemo(() => {
    const sources = ['Vebsayt', 'Referal', 'Sosial Media', 'Soyuq Zəng', 'Tədbir'];
    const colors = ['#5B2EE5', '#0E9384', '#D97706', '#EF4444', '#5B2EE5'];
    return sources.map((src, i) => {
      const count = visibleContacts.filter(c => c.source === src).length;
      return { name: src, value: count, color: colors[i] };
    });
  }, [visibleContacts]);

  // Rep leaderboard data
  const repLeaderboardData = useMemo(() => {
    return repsList.map(r => {
      const closedWonValue = visibleDeals
        .filter(d => d.repId === r.id && d.stage === 'won')
        .reduce((sum, d) => sum + d.value, 0);
      return { rep: r.name, Satış: closedWonValue };
    }).sort((a, b) => b.Satış - a.Satış);
  }, [visibleDeals, repsList]);

  // Redirect to allowed view when role changes
  useEffect(() => {
    const allowedViewsForRole: Record<string, string[]> = {
      ceo: ['dashboard', 'inbox', 'contacts', 'pipeline', 'activities', 'invoices', 'rules', 'reports', 'settings'],
      manager: ['dashboard', 'inbox', 'contacts', 'pipeline', 'activities', 'invoices', 'rules', 'reports'],
      rep: ['dashboard', 'contacts', 'pipeline', 'activities', 'settings'],
      accountant: ['dashboard', 'contacts', 'invoices', 'reports'],
      support: ['contacts', 'activities', 'settings'],
      designer: ['settings']
    };

    const allowed = allowedViewsForRole[currentRole] || ['settings'];
    if (!allowed.includes(currentView)) {
      setCurrentView(allowed[0] as any);
    }
  }, [currentRole, currentView]);

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappInput.trim() || !selectedContact) return;
    
    const newMsg: WhatsAppMessage = {
      id: Date.now(),
      sender: 'rep',
      text: whatsappInput,
      time: new Date().toTimeString().split(' ')[0].slice(0, 5)
    };

    setWhatsappChats(prev => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), newMsg]
    }));

    const newAct: ActivityLog = {
      id: Date.now() + 1,
      type: 'whatsapp',
      title: 'WhatsApp Mesajı Göndərildi',
      contactName: selectedContact.name,
      date: '2026-06-30',
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      status: 'Completed',
      description: `Müştəriyə WhatsApp vasitəsilə yazıldı: "${whatsappInput}"`,
      assignedTo: 'rep5',
      priority: 'low'
    };
    setActivities(prev => [newAct, ...prev]);

    const newEvent: TimelineEvent = {
      id: Date.now() + 2,
      contactId: selectedContact.id,
      type: 'whatsapp',
      title: 'WhatsApp Söhbəti',
      description: `Göndərilən mesaj: "${whatsappInput}"`,
      date: '2026-06-30',
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      actor: 'Sarah Chen'
    };
    setTimelineEvents(prev => [newEvent, ...prev]);

    setWhatsappInput('');
    triggerToast('WhatsApp mesajı uğurla göndərildi!');
  };

  // === HANDLERS ===
  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName || !newContactCompany) {
      triggerToast('Zəhmət olmasa bütün vacib sahələri doldurun.');
      return;
    }

    let assignedRepId = newContactRep;
    let autoAssigned = false;

    // Simulate Round-Robin Auto Assignment if rule is ON
    if (automationRules.find(r => r.id === 'auto2')?.active) {
      const nextRepIndex = (contacts.length % repsList.length);
      const nextRep = repsList[nextRepIndex];
      assignedRepId = nextRep.id;
      autoAssigned = true;

      // Add System Automation log
      const timeStr = new Date().toTimeString().split(' ')[0];
      const logText = `🤖 SİSTEM: Yeni lead "${newContactName}" növbəli qaydada ${nextRep.name} menecerinə avto-təyin edildi.`;
      setAutomationLogs(prev => [{ time: timeStr, text: logText }, ...prev]);
    }

    const newContact: Contact = {
      id: Date.now(),
      name: newContactName,
      company: newContactCompany,
      email: newContactEmail || 'yoxdur@mail.com',
      phone: newContactPhone || 'yoxdur',
      source: newContactSource,
      status: 'Yeni',
      repId: assignedRepId,
      leadScore: Math.floor(Math.random() * 41) + 40, // Random score between 40 and 80
      industry: 'Texnologiya',
      companySize: '1-10',
      budgetRange: '1k-5k AZN',
      files: []
    };

    setContacts([newContact, ...contacts]);
    setIsAddContactOpen(false);

    const activeRep = repsList.find(r => r.id === assignedRepId);
    triggerToast(autoAssigned 
      ? `Yeni kontakt "${newContactName}" yaradıldı və avtomatik ${activeRep?.name} repinə təyin edildi.`
      : `Yeni kontakt "${newContactName}" uğurla siyahıya əlavə edildi.`
    );

    // Append to timeline
    const newEvent: TimelineEvent = {
      id: Date.now() + 1,
      contactId: newContact.id,
      type: 'note',
      title: 'Müraciət Yaradıldı',
      description: autoAssigned 
        ? `Sistem avtomatlaşdırması ilə lead yaradıldı və ${activeRep?.name} satış repinə təyin edildi.`
        : `Sistem tərəfindən yeni kontakt qeydə alındı. Məsul rep: ${activeRep?.name}`,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      actor: autoAssigned ? '🤖 Avtomatlaşdırma' : 'Fərid Əliyev'
    };
    setTimelineEvents(prev => [newEvent, ...prev]);

    // Reset fields
    setNewContactName('');
    setNewContactCompany('');
    setNewContactEmail('');
    setNewContactPhone('');
  };

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDealTitle || !newDealValue) {
      triggerToast('Zəhmət olmasa bütün vacib sahələri doldurun.');
      return;
    }
    const valNum = parseFloat(newDealValue.replace(/[^0-9.]/g, ''));
    if (isNaN(valNum)) {
      triggerToast('Məbləğ düzgün daxil edilməyib.');
      return;
    }
    const linkedCont = contacts.find(c => c.id === parseInt(newDealContact));
    const newDealOpportunity: Deal = {
      id: Date.now(),
      title: newDealTitle,
      company: linkedCont ? linkedCont.company : 'Fərdi Müştəri',
      value: valNum,
      stage: 'new',
      contactId: parseInt(newDealContact),
      repId: newDealRep,
      daysInStage: 0,
      closeDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days ahead
      probability: 10,
      files: []
    };
    setDeals([newDealOpportunity, ...deals]);
    setIsAddDealOpen(false);
    triggerToast(`"${newDealTitle}" satış imkanı pipeline-a əlavə edildi.`);

    // Add Timeline event
    const newEvent: TimelineEvent = {
      id: Date.now() + 1,
      dealId: newDealOpportunity.id,
      contactId: newDealOpportunity.contactId,
      type: 'stage_change',
      title: 'Sövdələşmə Başladı',
      description: `"${newDealTitle}" sövdələşməsi Yeni Lead mərhələsində qeydə alındı.`,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      actor: repsList.find(r => r.id === newDealRep)?.name || 'Sistem'
    };
    setTimelineEvents(prev => [newEvent, ...prev]);

    setNewDealTitle('');
    setNewDealValue('');
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActTitle || !newActDate) {
      triggerToast('Zəhmət olmasa bütün vacib sahələri doldurun.');
      return;
    }
    const newAct: ActivityLog = {
      id: Date.now(),
      type: newActType,
      title: newActTitle,
      contactName: newActContact,
      date: newActDate,
      time: newActTime || '12:00',
      status: 'Upcoming',
      description: newActDesc,
      assignedTo: newActRep,
      priority: newActPriority
    };
    setActivities([newAct, ...activities]);
    setIsAddActivityOpen(false);
    triggerToast(`"${newActTitle}" planlaşdırılmış fəaliyyətlərə əlavə edildi.`);

    // Timeline event for contact
    const linkedCont = contacts.find(c => c.name === newActContact);
    if (linkedCont) {
      const newEvent: TimelineEvent = {
        id: Date.now() + 1,
        contactId: linkedCont.id,
        type: 'task',
        title: `Tapşırıq planlaşdırıldı: ${newActTitle}`,
        description: `İcraçı: ${repsList.find(r => r.id === newActRep)?.name || 'Yoxdur'}. Mövzu: ${newActDesc} (Prioritet: ${newActPriority})`,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().split(' ')[0].slice(0, 5),
        actor: 'Fərid Əliyev'
      };
      setTimelineEvents(prev => [newEvent, ...prev]);
    }

    setNewActTitle('');
    setNewActDate('');
    setNewActTime('');
    setNewActDesc('');
  };

  const toggleActivityStatus = (id: number) => {
    setActivities(activities.map(act => {
      if (act.id === id) {
        const nextStatus = act.status === 'Completed' ? 'Upcoming' : 'Completed';
        triggerToast(nextStatus === 'Completed' ? 'Tapşırıq tamamlandı!' : 'Tapşırıq yenidən aktiv edildi.');
        return { ...act, status: nextStatus };
      }
      return act;
    }));
  };

  const deleteActivity = (id: number) => {
    setActivities(activities.filter(a => a.id !== id));
    triggerToast('Fəaliyyət sistemdən silindi.');
  };

  const changeDealStage = (id: number, targetStage: Deal['stage']) => {
    const deal = deals.find(d => d.id === id);
    if (!deal) return;

    // Evaluate Business Process Rules Gates
    if (businessRules.find(r => r.id === 'rule_contract')?.active) {
      if ((targetStage === 'negotiation' || targetStage === 'won') && !deal.contractSigned) {
        triggerToast('⚠️ Bu mərhələyə keçid üçün ilk növbədə Müqavilə İmzalanmalıdır!');
        return;
      }
    }

    if (businessRules.find(r => r.id === 'rule_payment')?.active) {
      if (targetStage === 'won' && !deal.paymentReceived) {
        triggerToast('⚠️ Layihəni Won etmək üçün ilkin ödəniş qəbul edilməlidir!');
        return;
      }
    }

    if (businessRules.find(r => r.id === 'rule_invoice_won')?.active) {
      if (targetStage === 'won' && !deal.invoiceAttached) {
        triggerToast('⚠️ Qazanıldı statusu üçün sövdələşməyə bağlı faktura (Invoice) yaradılmalıdır!');
        return;
      }
    }

    const probMap: Record<string, number> = {
      new: 10, qualified: 25, proposal: 50, negotiation: 75, won: 100, lost: 0
    };
    
    setDeals(deals.map(d => {
      if (d.id === id) {
        return { ...d, stage: targetStage, daysInStage: 0, probability: probMap[targetStage] };
      }
      return d;
    }));

    const stageLabels: Record<string, string> = {
      new: 'Yeni',
      qualified: 'Kvalifikasiya',
      proposal: 'Təklif',
      negotiation: 'Danışıqlar',
      won: 'Qazanıldı',
      lost: 'İtirilən'
    };
    triggerToast(`Sifariş mərhələsi "${stageLabels[targetStage]}" olaraq yeniləndi.`);

    if (deal) {
      const newEvent: TimelineEvent = {
        id: Date.now(),
        dealId: id,
        contactId: deal.contactId,
        type: 'stage_change',
        title: 'Sövdələşmə Mərhələsi Dəyişdi',
        description: `Sövdələşmə mərhələsi "${stageLabels[targetStage]}" olaraq yeniləndi. Ehtimal: ${probMap[targetStage]}%`,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().split(' ')[0].slice(0, 5),
        actor: 'Fərid Əliyev'
      };
      setTimelineEvents(prev => [newEvent, ...prev]);

      // If marked Won and celebration rule is ON
      if (targetStage === 'won' && automationRules.find(r => r.id === 'auto3')?.active) {
        const timeStr = new Date().toTimeString().split(' ')[0];
        const logText = `🎉 TƏBRİK: "${deal.title}" sövdələşməsi QAZANILDI! Slack kanalına təbrik bildirişi göndərildi.`;
        setAutomationLogs(prev => [{ time: timeStr, text: logText }, ...prev]);
      }
    }
  };

  // Drag over / Drag start mock for HTML5 drag-and-drop
  const handleDragStart = (e: React.DragEvent, dealId: number) => {
    e.dataTransfer.setData('dealId', String(dealId));
  };

  const handleDrop = (e: React.DragEvent, targetStage: Deal['stage']) => {
    e.preventDefault();
    const dealId = parseInt(e.dataTransfer.getData('dealId'));
    if (!isNaN(dealId)) {
      changeDealStage(dealId, targetStage);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Open Contact details drawer & pre-fill notes
  const openContactDetails = (c: Contact) => {
    setSelectedContact(c);
    setEditIndustry(c.industry || 'Texnologiya');
    setEditCompanySize(c.companySize || '1-10');
    setEditBudgetRange(c.budgetRange || '1k-5k AZN');
    
    // Notes tab contents
    const relatedNotes = timelineEvents
      .filter(e => e.contactId === c.id && e.type === 'note')
      .map(e => `${e.date} ${e.time} - ${e.description}`)
      .join('\n') || '';
    setContactNote(relatedNotes);
  };

  // Save contact custom fields and note
  const saveContactNote = () => {
    if (!selectedContact) return;
    setContacts(contacts.map(c => {
      if (c.id === selectedContact.id) {
        return {
          ...c,
          industry: editIndustry,
          companySize: editCompanySize,
          budgetRange: editBudgetRange
        };
      }
      return c;
    }));
    
    // Append a daxili note to timeline if notes are edited
    if (contactNote.trim()) {
      const newEvent: TimelineEvent = {
        id: Date.now(),
        contactId: selectedContact.id,
        type: 'note',
        title: 'Müştəri Məlumatı Yeniləndi',
        description: `Xüsusi sahələr redaktə edildi: Sektor: ${editIndustry}, Şirkət Ölçüsü: ${editCompanySize}, Büdcə: ${editBudgetRange}`,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().split(' ')[0].slice(0, 5),
        actor: 'Fərid Əliyev'
      };
      setTimelineEvents(prev => [newEvent, ...prev]);
    }
    
    triggerToast('Müştəri məlumatları və qeydləri yeniləndi.');
    setSelectedContact(null);
  };

  // Add Comment on Detail View
  const handleAddComment = (contactId?: number, dealId?: number) => {
    if (!newCommentText.trim()) return;
    const newEvent: TimelineEvent = {
      id: Date.now(),
      contactId,
      dealId,
      type: 'comment',
      title: 'Rəy Əlavə Edildi',
      description: newCommentText,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      actor: 'Fərid Əliyev'
    };
    setTimelineEvents(prev => [newEvent, ...prev]);
    setNewCommentText('');
    triggerToast('Şərhiniz əlaqə tarixçəsinə əlavə edildi.');
  };

  const simulateFileUpload = () => {
    if (!selectedContact) return;
    const mockFile: FileItem = {
      name: `Müştəri_Sənədi_${Math.floor(Math.random() * 1000)}.pdf`,
      size: `${(Math.random() * 4 + 0.5).toFixed(1)} MB`,
      date: new Date().toISOString().split('T')[0]
    };
    setContacts(contacts.map(c => {
      if (c.id === selectedContact.id) {
        const updatedFiles = c.files ? [...c.files, mockFile] : [mockFile];
        setSelectedContact({ ...c, files: updatedFiles });
        return { ...c, files: updatedFiles };
      }
      return c;
    }));
    triggerToast('Simulyasiya edilmiş fayl uğurla yükləndi!');
    
    const newEvent: TimelineEvent = {
      id: Date.now(),
      contactId: selectedContact.id,
      type: 'note',
      title: 'Fayl Əlavə Edildi',
      description: `Yeni sənəd yükləndi: ${mockFile.name} (${mockFile.size})`,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      actor: 'Fərid Əliyev'
    };
    setTimelineEvents(prev => [newEvent, ...prev]);
  };

  const simulateDealFileUpload = () => {
    if (!selectedDeal) return;
    const mockFile: FileItem = {
      name: `Sövdələşmə_Sənədi_${Math.floor(Math.random() * 1000)}.pdf`,
      size: `${(Math.random() * 4 + 0.5).toFixed(1)} MB`,
      date: new Date().toISOString().split('T')[0]
    };
    setDeals(deals.map(d => {
      if (d.id === selectedDeal.id) {
        const updatedFiles = d.files ? [...d.files, mockFile] : [mockFile];
        setSelectedDeal({ ...d, files: updatedFiles });
        return { ...d, files: updatedFiles };
      }
      return d;
    }));
    triggerToast('Simulyasiya edilmiş sənəd sövdələşməyə əlavə edildi!');
    
    const newEvent: TimelineEvent = {
      id: Date.now(),
      dealId: selectedDeal.id,
      contactId: selectedDeal.contactId,
      type: 'note',
      title: 'Fayl Əlavə Edildi (Sövdələşmə)',
      description: `Yeni sövdələşmə sənədi yükləndi: ${mockFile.name} (${mockFile.size})`,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      actor: 'Fərid Əliyev'
    };
    setTimelineEvents(prev => [newEvent, ...prev]);
  };

  // Email Template Autofill
  const handleTemplateChange = (templateKey: string, contactName: string) => {
    setSelectedTemplate(templateKey);
    const templates: Record<string, { subject: string; body: string }> = {
      demo: {
        subject: 'Demo görüşdən sonra təqib zəngi',
        body: `Salam ${contactName},\n\nBizim CRM/ERP demo sistemlərimizi təqdim etdiyimiz görüşdə iştirakınız üçün təşəkkür edirik. Layihə tələblərinizi nəzərdən keçirib, gələn həftənin əvvəli rəsmi qiymət təklifini sizə təqdim edəcəyik.\n\nSuallarınız yaranarsa, mənimlə birbaşa əlaqə saxlaya bilərsiniz.\n\nHörmətlə,\nFərid Əliyev\nSatış Rəhbəri`
      },
      proposal: {
        subject: 'Kommersiya təklifi və xidmət müqaviləsi',
        body: `Salam ${contactName},\n\nMüzakirə etdiyimiz layihə üzrə hazırladığımız rəsmi kommersiya təklifini və xidmət müqaviləsinin layihəsini bu məktuba əlavə edirəm. Təklifin detalları barədə rəylərinizi gözləyirəm.\n\nSazişi imzalamağa hazır olduğunuzda növbəti addımlara başlaya bilərik.\n\nHörmətlə,\nFərid Əliyev\nSatış Rəhbəri`
      },
      reengage: {
        subject: 'VOT Agency - Yeni CRM & Avtomatlaşdırma Həlləri',
        body: `Salam ${contactName},\n\nBir müddətdir layihəniz barədə danışa bilmədik. Biz bu yaxınlarda biznes fəaliyyətini 2x sürətləndirən yeni AI və marketing avtomatlaşdırma alətlərini istifadəyə verdik.\n\nƏgər hələ də rəqəmsal transformasiya planlarınız aktualdırsa, qısa bir zəng edib yenilikləri bölüşmək istərdim.\n\nHörmətlə,\nFərid Əliyev\nSatış Rəhbəri`
      }
    };
    if (templates[templateKey]) {
      setEmailSubject(templates[templateKey].subject);
      setEmailBody(templates[templateKey].body);
    } else {
      setEmailSubject('');
      setEmailBody('');
    }
  };

  // Send Simulated Email
  const handleSendEmailSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSubject || !emailBody) {
      triggerToast('Zəhmət olmasa mövzu və məktub mətnini doldurun.');
      return;
    }
    const newEvent: TimelineEvent = {
      id: Date.now(),
      contactId: emailContactId || undefined,
      type: 'email',
      title: `E-poçt Göndərildi: ${emailSubject}`,
      description: `Mövzu: ${emailSubject}\nMətn:\n${emailBody}`,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].slice(0, 5),
      actor: 'Fərid Əliyev'
    };
    setTimelineEvents(prev => [newEvent, ...prev]);
    setIsEmailModalOpen(false);
    triggerToast(`E-poçt uğurla "${emailTarget}" ünvanına göndərildi.`);
    setEmailSubject('');
    setEmailBody('');
    setSelectedTemplate('');
  };

  // Invite Rep Form
  const handleInviteRep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail) return;
    const colors = [
      'text-mor bg-mor/10 border-mor/20',
      'text-[#0E9384] bg-[#0E9384]/10 border-[#0E9384]/20',
      'text-[#D97706] bg-[#D97706]/10 border-[#D97706]/20',
      'text-[#2563EB] bg-[#2563EB]/10 border-[#2563EB]/20'
    ];
    const initials = inviteName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const newRep: Rep = {
      id: `rep${repsList.length + 1}`,
      name: inviteName,
      initials,
      colorClass: colors[repsList.length % colors.length],
      email: inviteEmail,
      role: inviteRole
    };
    setRepsList([...repsList, newRep]);
    setIsInviteRepOpen(false);
    triggerToast(`Dəvət məktubu "${inviteEmail}" ünvanına göndərildi.`);
    setInviteName('');
    setInviteEmail('');
  };

  // Helper score factors
  const getScoreBreakdown = (contact: Contact) => {
    const factors: string[] = [];
    if (contact.status === 'Müştəri') {
      factors.push('+50 Müqavilə imzalanıb');
      factors.push('+30 Ödəniş qəbul edilib');
      factors.push('+15 Sistem onboarding tamamlanıb');
    } else if (contact.status === 'Kvalifikasiya') {
      factors.push('+30 Ehtiyaclar müəyyən edilib');
      factors.push('+20 Büdcə aralığı təsdiqlənib');
      if (contact.leadScore > 70) factors.push('+20 Son 3 e-maili açıb');
    } else if (contact.status === 'Əlaqə Saxlanıldı') {
      factors.push('+20 İlk zəng uğurla icra edilib');
      factors.push('+15 Şirkət haqqında məlumat toplanıb');
    } else {
      factors.push('+15 Yeni müraciət qeydə alınıb');
    }
    
    if (contact.source === 'Vebsayt') {
      factors.push('+15 Qiymət səhifəsini ziyarət edib');
    } else if (contact.source === 'Referal') {
      factors.push('+25 Güvənli referal qaynağı');
    }
    
    if (contact.leadScore < 40) {
      factors.push('-20 14 gündən çoxdur əlaqə yoxdur');
      factors.push('-10 Zənglərə cavab vermir');
    }
    
    return factors;
  };

  // === FILTER LOGIC ===
  // === FILTER LOGIC ===
  const filteredContactsList = useMemo(() => {
    let result = visibleContacts.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(contactSearch.toLowerCase()) || 
                          c.company.toLowerCase().includes(contactSearch.toLowerCase()) ||
                          c.email.toLowerCase().includes(contactSearch.toLowerCase());
      
      const matchStatus = contactStatusFilter === 'All' || c.status === contactStatusFilter;
      const matchSource = contactSourceFilter === 'All' || c.source === contactSourceFilter;
      
      return matchSearch && matchStatus && matchSource;
    });

    if (contactSort === 'score-desc') {
      result = [...result].sort((a, b) => b.leadScore - a.leadScore);
    } else if (contactSort === 'score-asc') {
      result = [...result].sort((a, b) => a.leadScore - b.leadScore);
    }
    
    return result;
  }, [visibleContacts, contactSearch, contactStatusFilter, contactSourceFilter, contactSort]);

  const filteredActivities = useMemo(() => {
    return visibleActivities.filter(a => {
      const matchRep = activityRepFilter === 'all' || a.assignedTo === 'rep1';
      const matchPriority = activityPriorityFilter === 'all' || a.priority === activityPriorityFilter;
      return matchRep && matchPriority;
    });
  }, [visibleActivities, activityRepFilter, activityPriorityFilter]);

  const recentLogs = useMemo(() => {
    const list = [
      { time: '10 dəq əvvəl', text: 'Leyla Məmmədova "Monc Retail" mobil tətbiq layihəsi üçün təklif göndərdi.', icon: '✉' },
      { time: '1 saat əvvəl', text: 'Fərid Əliyev "Rauf İsmayılov" ilə ilkin telefon zəngi qeyd etdi.', icon: '📞' },
      { time: '3 saat əvvəl', text: 'Orxan Hüseynov "Saner Plaza" rezervasiya danışıqlarını davam etdirdi.', icon: '🤝' },
      { time: 'Dünən', text: 'Sistem tərəfindən "Lumera Medical" sifarişi Uğurlu Satış (Won) olaraq qeyd edildi.', icon: '🎉' }
    ];
    // Combine with automation activity logs
    const systemLogs = automationLogs.slice(0, 2).map(l => ({
      time: 'Avtomatik',
      text: l.text,
      icon: '🤖',
      iconColor: 'text-[#0E9384]'
    }));
    return [...systemLogs, ...list];
  }, [automationLogs]);

  // Global Search results filter
  const globalSearchResults = useMemo(() => {
    if (!globalSearchQuery.trim()) return { contacts: [], deals: [] };
    const query = globalSearchQuery.toLowerCase();
    const matchedContacts = visibleContacts.filter(
      c => c.name.toLowerCase().includes(query) || c.company.toLowerCase().includes(query)
    ).slice(0, 4);
    const matchedDeals = visibleDeals.filter(
      d => d.title.toLowerCase().includes(query) || d.company.toLowerCase().includes(query)
    ).slice(0, 4);
    return { contacts: matchedContacts, deals: matchedDeals };
  }, [visibleContacts, visibleDeals, globalSearchQuery]);

  const handleSearchSelect = (itemId: number, type: 'contact' | 'deal') => {
    setGlobalSearchQuery('');
    setIsGlobalSearchFocused(false);
    if (type === 'contact') {
      const c = contacts.find(contact => contact.id === itemId);
      if (c) {
        setCurrentView('contacts');
        openContactDetails(c);
      }
    } else {
      const d = deals.find(deal => deal.id === itemId);
      if (d) {
        setCurrentView('pipeline');
        setSelectedDeal(d);
      }
    }
  };

  return (
    <div className="demo-acik min-h-screen bg-[#F4F1EA] text-[#121214] font-sans antialiased flex relative">
      
      {/* Dynamic Toast popup notifier */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[9999] px-6 py-4 rounded-2xl bg-[#FFFFFF] border border-mor text-slate-900 text-xs font-bold shadow-xl shadow-mor/10 flex items-center gap-3 animate-slide-in">
          <span className="w-2.5 h-2.5 rounded-full bg-mor shadow-[0_0_10px_#5B2EE5] animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. LEFT SIDEBAR */}
      <aside id="crm-sidebar" className={`bg-[#FAFAF8] border-r border-[#E4E4E0] flex flex-col justify-between transition-all duration-300 relative shrink-0 z-40 ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}>
        {/* Sidebar Header & Toggle */}
        <div className="flex items-center justify-between p-6 border-b border-[#E4E4E0]">
          {!sidebarCollapsed ? (
            <Link to="/" className="flex items-center gap-2 text-slate-900 font-black group">
              <svg className="w-6 h-6 text-mor transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="font-heading text-lg">VOT <span className="text-mor font-bold">CRM</span></span>
            </Link>
          ) : (
            <Link to="/" className="mx-auto block text-mor">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </Link>
          )}
          
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="absolute top-7 -right-3.5 w-7 h-7 rounded-full bg-[#FFFFFF] border border-[#E4E4E0] flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer shadow-md hover:border-mor/40 transition-colors"
          >
            {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Sidebar Links stack */}
        <nav className="flex-grow py-6 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          {(() => {
            const sidebarItems = [
              { id: 'dashboard', label: 'İdarəetmə Paneli', icon: <BarChart3 size={18} />, roles: ['ceo', 'manager', 'rep', 'accountant'] },
              { id: 'inbox', label: 'Lead Mənbələri (Inbox)', icon: <UserPlus size={18} />, roles: ['ceo', 'manager'] },
              { id: 'contacts', label: 'Kontaktlar / Lead-lər', icon: <Users size={18} />, roles: ['ceo', 'manager', 'rep', 'accountant', 'support'] },
              { id: 'pipeline', label: 'Satış Kanalları', icon: <Kanban size={18} />, roles: ['ceo', 'manager', 'rep'] },
              { id: 'activities', label: 'Fəaliyyətlər & İşlər', icon: <Calendar size={18} />, roles: ['ceo', 'manager', 'rep', 'support'] },
              { id: 'invoices', label: 'Fakturalar (Billing)', icon: <FileText size={18} />, roles: ['ceo', 'manager', 'accountant'] },
              { id: 'rules', label: 'Biznes Qaydaları', icon: <Lock size={18} />, roles: ['ceo', 'manager'] },
              { id: 'reports', label: 'Hesabat & Analitika', icon: <PieChart size={18} />, roles: ['ceo', 'manager', 'accountant'] },
              { id: 'settings', label: 'Tənzimləmələr', icon: <Settings size={18} />, roles: ['ceo', 'rep', 'support', 'designer'] }
            ];

            return sidebarItems
              .filter(item => item.roles.includes(currentRole))
              .map((item) => {
                const isActive = currentView === item.id;
                const btnBg = isActive ? 'bg-[#5B2EE5] text-white border-l-4 border-[#4FD8E0]' : 'text-[#B9B3CB] hover:bg-white/[0.06] hover:text-white border-l-4 border-transparent';
                
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id as any)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${btnBg}`}
                  >
                    {item.icon}
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              });
          })()}
        </nav>

        {/* Back to Web Agency main button */}
        <div className="p-4 border-t border-[#E4E4E0] shrink-0">
          <Link to="/" className="block w-full">
            <button className={`w-full py-3 rounded-xl border border-black/5 bg-black/[0.03] hover:bg-mor/10 hover:border-mor/30 text-slate-500 hover:text-slate-900 text-xs font-bold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 ${
              sidebarCollapsed ? 'px-0' : 'px-4'
            }`}>
              🚪 {!sidebarCollapsed && <span>Agentlik Saytına Dön</span>}
            </button>
          </Link>
        </div>
      </aside>

      {/* MAIN VIEW WRAPPER */}
      <div className="flex-grow flex flex-col min-h-screen overflow-x-hidden">
        
        {/* 2. TOP BAR */}
        <header className="h-20 bg-[#FAFAF8] border-b border-[#E4E4E0] px-6 sm:px-10 flex items-center justify-between shrink-0 z-30">
          <div className="flex items-center gap-6 flex-grow">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-mor/20 bg-mor/5 text-mor text-[10px] sm:text-xs font-black uppercase tracking-wider select-none animate-pulse shrink-0">
              <span className="w-1.5 h-1.5 bg-mor rounded-full shadow-[0_0_10px_#5B2EE5]" />
              Live Demo Mode
            </div>
            <span className="text-slate-500 text-xs hidden sm:inline font-medium shrink-0">İn-Memory sessiya</span>
            
            {/* Global Search input */}
            <div className="relative max-w-xs sm:max-w-md w-full hidden md:block z-[9999]">
              <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="CRM-də axtarın (ad, şirkət, sövdə)..."
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                onFocus={() => setIsGlobalSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsGlobalSearchFocused(false), 200)}
                className="w-full bg-[#FFFFFF] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor pl-9 pr-4 py-2 rounded-xl text-xs text-slate-900 placeholder-slate-500 outline-none transition-all focus:w-80"
              />
              
              {/* Grouped results dropdown */}
              {isGlobalSearchFocused && globalSearchQuery && (
                <div className="absolute top-full left-0 w-80 mt-2 bg-[#FFFFFF] border border-[#E4E4E0] rounded-2xl shadow-2xl p-4 overflow-y-auto max-h-80 animate-slide-in text-xs z-[9999]">
                  {globalSearchResults.contacts.length === 0 && globalSearchResults.deals.length === 0 ? (
                    <div className="text-slate-600 p-2 text-center">Nəticə tapılmadı</div>
                  ) : (
                    <div className="space-y-4">
                      {globalSearchResults.contacts.length > 0 && (
                        <div>
                          <h6 className="text-[#64646C] font-black uppercase tracking-wider text-[10px] mb-2 px-2 border-b border-[#E4E4E0] pb-1">Müştərilər ({globalSearchResults.contacts.length})</h6>
                          <div className="space-y-1.5">
                            {globalSearchResults.contacts.map(c => (
                              <button 
                                key={c.id} 
                                type="button"
                                onMouseDown={() => handleSearchSelect(c.id, 'contact')}
                                className="w-full text-left p-2 rounded-lg hover:bg-black/[0.03] flex items-center justify-between text-slate-700 cursor-pointer"
                              >
                                <span className="font-bold">{c.name}</span>
                                <span className="text-slate-600">{c.company}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {globalSearchResults.deals.length > 0 && (
                        <div>
                          <h6 className="text-[#64646C] font-black uppercase tracking-wider text-[10px] mb-2 px-2 border-b border-[#E4E4E0] pb-1">Satış İmkanları ({globalSearchResults.deals.length})</h6>
                          <div className="space-y-1.5">
                            {globalSearchResults.deals.map(d => (
                              <button 
                                key={d.id} 
                                type="button"
                                onMouseDown={() => handleSearchSelect(d.id, 'deal')}
                                className="w-full text-left p-2 rounded-lg hover:bg-black/[0.03] flex items-center justify-between text-slate-700 cursor-pointer"
                              >
                                <span className="font-bold">{d.title}</span>
                                <span className="text-mor font-bold">{d.value.toLocaleString()} AZN</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Dynamic Role Switcher Dropdown */}
            <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#E4E4E0] px-3 py-2 rounded-xl text-xs">
              <span className="text-slate-600 font-bold uppercase tracking-wider text-[9px] hidden md:inline">Görünüş Rolu:</span>
              <select 
                value={currentRole}
                onChange={(e) => {
                  const newRole = e.target.value as any;
                  setCurrentRole(newRole);
                  triggerToast(`Rol "${newRole.toUpperCase()}" olaraq dəyişdirildi.`);
                }}
                className="bg-transparent text-slate-600 font-semibold outline-none cursor-pointer text-xs"
              >
                <option value="ceo">CEO (Bütün Hüquqlar)</option>
                <option value="manager">Satış Meneceri (Manager)</option>
                <option value="rep">Satış Rep (Sarah Chen)</option>
                <option value="accountant">Mühasib (Accountant)</option>
                <option value="support">Dəstək (Support)</option>
                <option value="designer">Dizayner (Designer)</option>
              </select>
            </div>

            {/* Active Rep Indicator */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="font-heading text-slate-900 font-extrabold text-xs leading-none">
                  {currentRole === 'rep' ? 'Sarah Chen' :
                   currentRole === 'accountant' ? 'Leyla M. (Mühasib)' :
                   currentRole === 'support' ? 'Əli H. (Dəstək)' :
                   currentRole === 'designer' ? 'Elmin R. (Dizayn)' : 'Fərid Əliyev'}
                </p>
                <span className="text-[10px] text-slate-600 font-bold uppercase mt-1 block">
                  {currentRole === 'ceo' ? 'Baş Direktor (CEO)' :
                   currentRole === 'manager' ? 'Satış Rəhbəri (Manager)' :
                   currentRole === 'rep' ? 'Satış Nümayəndəsi (Rep)' :
                   currentRole === 'accountant' ? 'Baş Mühasib' :
                   currentRole === 'support' ? 'Texniki Dəstək' : 'Qrafik Dizayner'}
                </span>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-mor flex items-center justify-center text-slate-900 text-sm font-black font-heading shadow-md shadow-mor/5 bg-mor/10 select-none">
                {currentRole === 'rep' ? 'SC' :
                 currentRole === 'accountant' ? 'LM' :
                 currentRole === 'support' ? 'ƏH' :
                 currentRole === 'designer' ? 'ER' : 'FƏ'}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic restricted access notification banner */}
        {currentRole !== 'ceo' && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 sm:px-10 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs font-sans text-amber-700">
            <div className="flex items-center gap-2">
              <Lock size={14} className="text-amber-500 shrink-0" />
              <span>
                Hazırda <strong>{currentRole.toUpperCase()}</strong> rolunda simulyasiya edirsiniz. Mövcud görünüşünüz məhdudlaşdırılıb və bəzi əməliyyatlar oxunaqlı (read-only) rejimdədir.
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentRole('ceo');
                triggerToast('CEO görünüşünə geri dönüldü.');
              }}
              className="text-amber-600 hover:text-amber-600 font-extrabold uppercase text-[10px] tracking-wider border-b border-amber-400 border-dashed hover:border-solid shrink-0 transition-colors cursor-pointer"
            >
              Tam CEO Səlahiyyətinə Keç
            </button>
          </div>
        )}

        {/* 3. SCROLLABLE SCREEN BODY */}
        <main className="flex-grow p-6 sm:p-10 bg-[#F4F1EA] overflow-y-auto">
          
          {/* A. DASHBOARD VIEW */}
          {currentView === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              {/* Dashboard Headline */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">İdarəetmə Paneli (CRM Dashboard)</h2>
                  <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Real-vaxt satış hunisi, müştəri müraciətləri və komanda fəallığı jurnalı.</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => setIsAddDealOpen(true)} variant="primary" size="sm" className="gap-1.5">
                    <Plus size={16} /> Satış İmkanı
                  </Button>
                </div>
              </div>

              {/* Top Metric Cards */}
              <div id="crm-metric-cards" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Metric 1: Pipeline Value */}
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[120px] shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-[#64646C] text-[10px] sm:text-xs font-bold uppercase tracking-wider">Aktiv Satış Dəyəri</span>
                    <span className="text-mor text-base p-1.5 rounded-lg bg-mor/5 border border-mor/10"><TrendingUp size={16} /></span>
                  </div>
                  <span className="text-slate-900 text-2xl sm:text-3xl font-black font-heading mt-3">{pipelineMetrics.totalPipeline.toLocaleString()} AZN</span>
                  <span className="text-[9px] text-[#0E9384] font-bold mt-1.5 block">⚡ 9 aktiv təklif üzrə</span>
                  <div className="w-1.5 h-full bg-mor absolute left-0 top-0" />
                </div>

                {/* Metric 2: Open Deals */}
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[120px] shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-[#64646C] text-[10px] sm:text-xs font-bold uppercase tracking-wider">Açıq Müqavilələr</span>
                    <span className="text-[#0891B2] text-base p-1.5 rounded-lg bg-[#0891B2]/5 border border-[#0891B2]/10"><Kanban size={16} /></span>
                  </div>
                  <span className="text-slate-900 text-2xl sm:text-3xl font-black font-heading mt-3">{pipelineMetrics.openDealsCount} Satış İmkanı</span>
                  <span className="text-[9px] text-slate-600 font-bold mt-1.5 block">Görüşlər və danışıqlar davam edir</span>
                  <div className="w-1.5 h-full bg-[#0891B2] absolute left-0 top-0" />
                </div>

                {/* Metric 3: Win Rate */}
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[120px] shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-[#64646C] text-[10px] sm:text-xs font-bold uppercase tracking-wider">Uğurlu Satış Faizi</span>
                    <span className="text-[#0E9384] text-base p-1.5 rounded-lg bg-[#0E9384]/5 border border-[#0E9384]/10"><Award size={16} /></span>
                  </div>
                  <span className="text-[#0E9384] text-2xl sm:text-3xl font-black font-heading mt-3">{pipelineMetrics.winRate}% Win-Rate</span>
                  <span className="text-[9px] text-[#0E9384] font-bold mt-1.5 block">▲ +3% (Ötən rübdən)</span>
                  <div className="w-1.5 h-full bg-[#0E9384] absolute left-0 top-0" />
                </div>

                {/* Metric 4: Tasks Due */}
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[120px] shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-[#64646C] text-[10px] sm:text-xs font-bold uppercase tracking-wider">Bugünki Tapşırıqlar</span>
                    <span className="text-[#D97706] text-base p-1.5 rounded-lg bg-[#D97706]/5 border border-[#D97706]/10"><Clock size={16} /></span>
                  </div>
                  <span className="text-[#D97706] text-2xl sm:text-3xl font-black font-heading mt-3">{pipelineMetrics.dueTodayCount} Aktiv Tapşırıq</span>
                  <span className="text-[9px] text-[#EF4444] font-bold mt-1.5 block">Tamamlanmalı olan əməliyyatlar</span>
                  <div className="w-1.5 h-full bg-[#D97706] absolute left-0 top-0" />
                </div>
              </div>

              {/* Main Dashboard Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* 1. Monthly Revenue Trend Chart (Recharts) */}
                <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl">
                  <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-6">Maliyyə Artım Trendi (Son 6 Ay)</h3>
                  <div className="w-full h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorGəlir" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#5B2EE5" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#5B2EE5" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E0" />
                        <XAxis dataKey="ay" stroke="#64646C" fontSize={11} fontWeight="bold" />
                        <YAxis stroke="#64646C" fontSize={11} fontWeight="bold" />
                        <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E0', borderRadius: '12px', color: '#121214' }} />
                        <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                        <Area type="monotone" dataKey="Gəlir" stroke="#5B2EE5" strokeWidth={3} fillOpacity={1} fill="url(#colorGəlir)" name="Faktiki Gəlir (AZN)" />
                        <Area type="monotone" dataKey="Hədəf" stroke="#64646C" strokeWidth={1.5} strokeDasharray="5 5" fill="none" name="Planlaşdırılan Hədəf" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 2. Pipeline Stage Value Funnel Chart (Recharts) */}
                <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl">
                  <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-6">Kanallara görə Dəyər</h3>
                  <div className="w-full h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={pipelineFunnelData} layout="vertical" margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E0" />
                        <XAxis type="number" stroke="#64646C" fontSize={9} />
                        <YAxis dataKey="name" type="category" stroke="#64646C" fontSize={10} fontWeight="bold" width={80} />
                        <Tooltip formatter={(value) => value ? `${Number(value).toLocaleString()} AZN` : ''} contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E0', borderRadius: '12px' }} />
                        <Bar dataKey="Məbləğ" radius={[0, 8, 8, 0]}>
                          {pipelineFunnelData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

              {/* Lower Section Grid: Task Widget & Audit Logs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* 1. Upcoming Tasks Widget */}
                <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-between min-h-[380px]">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-3 mb-4">
                      <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading">Növbəti Tapşırıqlar & Görüşlər</h3>
                      <button onClick={() => setCurrentView('activities')} className="text-mor hover:underline text-xs font-bold">Hamısına bax</button>
                    </div>

                    <div className="space-y-3.5 max-h-[260px] overflow-y-auto pr-1">
                      {activities.filter(a => a.status !== 'Completed').slice(0, 4).map((act) => {
                        const isOverdue = act.status === 'Overdue';
                        const badgeColor = isOverdue ? 'bg-red-500/10 text-red-600 border border-red-500/10 animate-pulse' : 'bg-mor/10 text-mor border border-mor/10';
                        
                        return (
                          <div key={act.id} className="p-3 rounded-xl bg-white/25 border border-[#E4E4E0] flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="text-lg">
                                {act.type === 'call' && '📞'}
                                {act.type === 'meeting' && '🤝'}
                                {act.type === 'email' && '✉'}
                                {act.type === 'task' && '✏'}
                              </span>
                              <div>
                                <h4 className="text-slate-900 font-bold text-xs sm:text-sm">{act.title}</h4>
                                <span className="text-slate-600 text-[10px] sm:text-xs block mt-0.5">{act.contactName} // {act.time}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${badgeColor}`}>
                                {isOverdue ? 'Gecikir' : act.date}
                              </span>
                              <button 
                                onClick={() => toggleActivityStatus(act.id)}
                                className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-500 hover:text-emerald-600 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all cursor-pointer"
                                aria-label="Tamamla"
                              >
                                ✓
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-[#E4E4E0] pt-4 mt-6">
                    <Button onClick={() => setIsAddActivityOpen(true)} variant="glass" className="w-full text-center py-2.5 justify-center text-xs">
                      + Yeni Tapşırıq Yaradın
                    </Button>
                  </div>
                </div>

                {/* 2. Recent Sales Rep Action Feed */}
                <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl">
                  <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-4">Son Əməliyyatların Axını</h3>
                  <div className="space-y-4">
                    {recentLogs.map((log, idx) => (
                      <div key={idx} className="flex gap-4 text-xs sm:text-sm leading-relaxed items-start pb-4 border-b border-[#E4E4E0]/50 last:border-b-0 last:pb-0">
                        <span className="text-lg shrink-0 w-8 h-8 rounded-full bg-black/[0.03] border border-black/5 flex items-center justify-center select-none">
                          {log.icon}
                        </span>
                        <div>
                          <p className="text-slate-600 font-light">{log.text}</p>
                          <span className="text-slate-600 text-[10px] font-bold block mt-1">{log.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* MULTI-CHANNEL LEAD INBOX SCREEN */}
          {currentView === 'inbox' && (
            <div id="crm-inbox-content" className="space-y-8 animate-fade-in font-sans">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Lead Mənbələri (Gələnlər)</h2>
                  <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Multi-kanal müraciətlərinin vahid gələnlər qutusu və avtomatik menecer təyinatı.</p>
                </div>
              </div>

              {/* Metrics bar and channel distribution visualizer */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-center">
                  <span className="text-[#64646C] text-[10px] font-bold uppercase tracking-wider block">Gözləyən Leadlər</span>
                  <span className="text-slate-900 text-3xl font-black font-heading mt-2">
                    {inboxLeads.filter(l => l.status === 'pending').length} / {inboxLeads.length}
                  </span>
                </div>
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-center">
                  <span className="text-[#64646C] text-[10px] font-bold uppercase tracking-wider block">Ortalama Cavab Müddəti</span>
                  <span className="text-[#0E9384] text-3xl font-black font-heading mt-2">1.8 Dəq</span>
                </div>
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-center">
                  <span className="text-[#64646C] text-[10px] font-bold uppercase tracking-wider block">Avto-Yönləndirmə Faizi</span>
                  <span className="text-slate-900 text-3xl font-black font-heading mt-2">98.4%</span>
                </div>
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-center">
                  <span className="text-[#64646C] text-[10px] font-bold uppercase tracking-wider block">Birləşdirilmiş Kanallar</span>
                  <span className="text-[#5B2EE5] text-3xl font-black font-heading mt-2">4 Aktiv</span>
                </div>
              </div>

              {/* Segmented Channel Attribution Bar */}
              <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-[#64646C]">
                  <span>Kanalların Bölüşdürülməsi</span>
                  <span className="text-slate-600">Son 30 Gün</span>
                </div>
                <div className="h-3.5 w-full rounded-full bg-black/[0.05] overflow-hidden flex">
                  <div className="h-full bg-blue-500" style={{ width: '40%' }} title="Instagram (40%)" />
                  <div className="h-full bg-emerald-500" style={{ width: '30%' }} title="WhatsApp (30%)" />
                  <div className="h-full bg-[#5B2EE5]" style={{ width: '15%' }} title="Website Form (15%)" />
                  <div className="h-full bg-sky-500" style={{ width: '15%' }} title="Facebook Ads (15%)" />
                </div>
                <div className="flex flex-wrap items-center gap-6 text-[10px] sm:text-xs font-semibold mt-2">
                  <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> <span className="text-slate-600">Instagram (40%)</span></div>
                  <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> <span className="text-slate-600">WhatsApp (30%)</span></div>
                  <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#5B2EE5]" /> <span className="text-slate-600">Sayt Formu (15%)</span></div>
                  <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> <span className="text-slate-600">Facebook Reklamları (15%)</span></div>
                </div>
              </div>

              {/* Inbox Lead list card sheet */}
              <div className="bg-[#FFFFFF] border border-[#E4E4E0] rounded-2xl overflow-hidden">
                <div className="p-4 bg-[#FAFAF8] border-b border-[#E4E4E0] flex justify-between items-center">
                  <h3 className="text-slate-900 font-extrabold text-xs sm:text-sm uppercase tracking-wider">Müraciət Axını</h3>
                  <span className="bg-mor/10 text-mor border border-mor/20 px-2 py-0.5 rounded text-[10px] font-black uppercase">Canlı Yenilənir</span>
                </div>

                <div className="divide-y divide-[#E4E4E0]">
                  {inboxLeads.map((lead) => {
                    const rep = reps.find(r => r.id === lead.assignedToRepId) || reps[0];
                    return (
                      <div key={lead.id} className="p-6 hover:bg-black/[0.03] transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs sm:text-sm">
                        <div className="space-y-2 flex-grow">
                          <div className="flex items-center gap-3">
                            <span className="text-slate-900 font-extrabold text-base">{lead.name}</span>
                            <span className="text-slate-500 font-light">•</span>
                            <span className="text-slate-500 font-bold">{lead.company}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                              lead.channel === 'WhatsApp' ? 'bg-emerald-500/10 text-emerald-600' :
                              lead.channel === 'Instagram' ? 'bg-blue-500/10 text-blue-600' :
                              lead.channel === 'Facebook Ads' ? 'bg-sky-500/10 text-sky-600' :
                              'bg-purple-500/10 text-purple-600'
                            }`}>
                              {lead.channel}
                            </span>
                          </div>
                          
                          <p className="text-slate-600 text-xs sm:text-sm font-semibold max-w-2xl bg-white/20 p-2.5 rounded-xl border border-black/5 font-sans">
                            &quot;{lead.message}&quot;
                          </p>

                          <div className="flex items-center gap-6 text-[10px] text-slate-600 font-bold mt-2">
                            <span>📧 {lead.email}</span>
                            <span>📞 {lead.phone}</span>
                            <span>💰 {lead.budgetRange}</span>
                            <span>⏳ {lead.timeAgo}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t border-black/5 md:border-t-0 pt-3 md:pt-0 shrink-0">
                          <div className="flex items-center gap-1.5 bg-black/[0.05] px-2.5 py-1 rounded-lg border border-black/5">
                            <span className="text-[9px] text-slate-600 font-extrabold uppercase tracking-wider block">Avto-yönləndirmə:</span>
                            <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[8px] font-black ${rep.colorClass}`}>
                              {rep.initials}
                            </span>
                            <span className="text-slate-600 text-[10px] font-bold">{rep.name}</span>
                          </div>

                          {lead.status === 'pending' ? (
                            <button
                              type="button"
                              onClick={() => {
                                // Convert lead to Contact
                                const contactId = Date.now();
                                const newC: Contact = {
                                  id: contactId,
                                  name: lead.name,
                                  company: lead.company,
                                  email: lead.email,
                                  phone: lead.phone,
                                  source: lead.channel === 'WhatsApp' ? 'WhatsApp' : lead.channel === 'Instagram' ? 'Instagram' : 'Vebsayt',
                                  status: 'Yeni',
                                  repId: lead.assignedToRepId,
                                  leadScore: 50,
                                  industry: 'Məlum deyil',
                                  companySize: '1-10',
                                  budgetRange: lead.budgetRange,
                                  channels: [lead.channel === 'WhatsApp' ? 'whatsapp' : lead.channel === 'Instagram' ? 'instagram' : 'email']
                                };
                                
                                // Convert lead to Deal
                                const newD: Deal = {
                                  id: contactId + 1,
                                  title: `${lead.company} - Layihə Sifarişi`,
                                  company: lead.company,
                                  value: lead.budgetRange === '50k+ AZN' ? 60000 : lead.budgetRange === '15k-50k AZN' ? 25000 : 3500,
                                  stage: 'new',
                                  contactId: contactId,
                                  repId: lead.assignedToRepId,
                                  daysInStage: 0,
                                  closeDate: '2026-07-30',
                                  probability: 10,
                                  contractSigned: false,
                                  paymentReceived: false,
                                  invoiceAttached: false
                                };

                                setContacts(prev => [newC, ...prev]);
                                setDeals(prev => [newD, ...prev]);

                                // Update lead status
                                setInboxLeads(prev => prev.map(l => l.id === lead.id ? { ...l, status: 'converted' } : l));

                                // Log timeline event
                                const timeStr = new Date().toTimeString().split(' ')[0];
                                const newEvent: TimelineEvent = {
                                  id: Date.now() + 2,
                                  contactId: contactId,
                                  dealId: newD.id,
                                  type: 'stage_change',
                                  title: 'Lead CRM-ə Çevrildi',
                                  description: `${lead.channel} kanalından daxil olan müraciət uğurla müştəri və sövdələşmə kimi qeydə alındı.`,
                                  date: '2026-06-30',
                                  time: timeStr.slice(0, 5),
                                  actor: 'Sistem'
                                };
                                setTimelineEvents(prev => [newEvent, ...prev]);
                                triggerToast(`"${lead.name}" uğurla CRM bazasına kontakt və sövdələşmə kimi əlavə olundu.`);
                              }}
                              className="px-4 py-2 bg-gradient-to-r from-mor to-[#6D48F0] hover:from-[#4320C4] hover:to-[#7c3aed] text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md shadow-mor/20"
                            >
                              CRM-ə Əlavə Et
                            </button>
                          ) : (
                            <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider">
                              ✓ Əlavə Olundu
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* B. CONTACTS / LEADS VIEW */}
          {currentView === 'contacts' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Kontaktlar və Potensial Müştərilər</h2>
                  <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Hədəf auditoriyası, lead bazası və onların müraciət detalları.</p>
                </div>
                <Button onClick={() => setIsAddContactOpen(true)} variant="primary" size="sm" className="gap-1.5">
                  <Plus size={16} /> Yeni Kontakt
                </Button>
              </div>

              {/* Support active tab selector (only visible for Support or CEO roles) */}
              {(currentRole === 'support' || currentRole === 'ceo') && (
                <div className="flex border-b border-[#E4E4E0] gap-6 text-xs font-bold font-heading mb-6">
                  <button
                    type="button"
                    onClick={() => setSupportActiveTab('contacts')}
                    className={`pb-3 border-b-2 cursor-pointer transition-all ${
                      supportActiveTab === 'contacts' ? 'border-mor text-slate-900' : 'border-transparent text-slate-600 hover:text-slate-600'
                    }`}
                  >
                    Kontaktlar (Contacts)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSupportActiveTab('tickets')}
                    className={`pb-3 border-b-2 cursor-pointer transition-all ${
                      supportActiveTab === 'tickets' ? 'border-mor text-slate-900' : 'border-transparent text-slate-600 hover:text-slate-600'
                    }`}
                  >
                    Dəstək Biletləri (Support Tickets)
                  </button>
                </div>
              )}

              {supportActiveTab === 'tickets' && (currentRole === 'support' || currentRole === 'ceo') ? (
                /* SUPPORT TICKETS TABLE SUB-TAB */
                <div className="bg-[#FFFFFF] border border-[#E4E4E0] rounded-2xl overflow-hidden shadow-sm font-sans animate-fade-in">
                  <div className="p-4 bg-[#FAFAF8] border-b border-[#E4E4E0] flex justify-between items-center">
                    <h3 className="text-slate-900 font-extrabold text-xs sm:text-sm uppercase tracking-wider">Aktiv Dəstək Biletləri</h3>
                    <span className="bg-mor/10 text-mor border border-mor/20 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                      {supportTickets.length} Müraciət
                    </span>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E4E4E0] text-[#64646C] text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/10">
                          <th className="p-4 pl-6">ID</th>
                          <th className="p-4">Müştəri</th>
                          <th className="p-4">Mövzu (Xəta/Sual)</th>
                          <th className="p-4">Prioritet</th>
                          <th className="p-4">Tarix</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right pr-6">Əməliyyat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {supportTickets.map((tkt) => {
                          let statusColor = 'bg-slate-400/10 text-slate-500 border border-slate-300/10';
                          if (tkt.status === 'Açıq') statusColor = 'bg-red-500/10 text-red-600 border border-red-500/20';
                          if (tkt.status === 'Həll Olunub') statusColor = 'bg-[#0E9384]/10 text-[#0E9384] border border-[#0E9384]/20';
                          if (tkt.status === 'Gözləmədə') statusColor = 'bg-amber-500/10 text-amber-500 border border-amber-500/20';

                          return (
                            <tr key={tkt.id} className="border-b border-[#E4E4E0] hover:bg-black/[0.03] transition-colors text-xs">
                              <td className="p-4 pl-6 font-bold text-slate-900">{tkt.id}</td>
                              <td className="p-4">
                                <div className="font-bold text-slate-700">{tkt.contactName}</div>
                                <span className="text-[#64646C] text-[10px] font-light mt-0.5 inline-block">{tkt.company}</span>
                              </td>
                              <td className="p-4 text-slate-600 font-semibold">{tkt.subject}</td>
                              <td className="p-4 font-bold">
                                <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                                  tkt.priority === 'High' ? 'bg-red-500/10 text-red-600' :
                                  tkt.priority === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                                  'bg-slate-400/10 text-slate-500'
                                }`}>
                                  {tkt.priority}
                                </span>
                              </td>
                              <td className="p-4 text-slate-500 font-medium">{tkt.date}</td>
                              <td className="p-4">
                                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${statusColor}`}>
                                  {tkt.status}
                                </span>
                              </td>
                              <td className="p-4 text-right pr-6">
                                {tkt.status !== 'Həll Olunub' ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSupportTickets(prev => prev.map(item => item.id === tkt.id ? { ...item, status: 'Həll Olunub' } : item));
                                      triggerToast(`"${tkt.id}" nömrəli bilet həll edilmiş kimi qeyd edildi.`);
                                    }}
                                    className="px-2 py-1 rounded bg-[#0E9384]/15 hover:bg-[#0E9384]/25 text-[#0E9384] text-[10px] font-black uppercase transition-all cursor-pointer border border-[#0E9384]/10"
                                  >
                                    Həll Et
                                  </button>
                                ) : (
                                  <span className="text-slate-600 text-[10px] font-bold">Tamamlandı</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <>
                  {/* Table search & dropdown filters bar */}
                  <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E0] flex flex-col md:flex-row justify-between items-stretch gap-4">
                {/* Search bar input */}
                <div className="flex-grow relative">
                  <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Müştəri adı, şirkət və ya e-poçt ilə axtar..."
                    value={contactSearch}
                    onChange={(e) => setContactSearch(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor pl-10 pr-4 py-3 rounded-xl text-slate-900 text-xs sm:text-sm font-semibold outline-none transition-all"
                  />
                </div>

                {/* Filters stack */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Filter 1: Status */}
                  <div className="flex items-center gap-2 bg-[#F4F1EA] border border-[#E4E4E0] px-3 py-2 rounded-xl text-xs">
                    <Filter size={12} className="text-slate-600" />
                    <select 
                      value={contactStatusFilter}
                      onChange={(e) => setContactStatusFilter(e.target.value)}
                      className="bg-transparent text-slate-600 font-semibold outline-none cursor-pointer"
                    >
                      <option value="All">Bütün Statuslar</option>
                      <option value="Yeni">Yeni Lead</option>
                      <option value="Əlaqə Saxlanıldı">Əlaqə Saxlanıldı</option>
                      <option value="Kvalifikasiya">Kvalifikasiya</option>
                      <option value="Müştəri">Müştəri</option>
                    </select>
                  </div>

                  {/* Filter 2: Source */}
                  <div className="flex items-center gap-2 bg-[#F4F1EA] border border-[#E4E4E0] px-3 py-2 rounded-xl text-xs">
                    <ListFilter size={12} className="text-slate-600" />
                    <select 
                      value={contactSourceFilter}
                      onChange={(e) => setContactSourceFilter(e.target.value)}
                      className="bg-transparent text-slate-600 font-semibold outline-none cursor-pointer"
                    >
                      <option value="All">Bütün Mənbələr</option>
                      <option value="Vebsayt">Vebsayt</option>
                      <option value="Referal">Referal</option>
                      <option value="Sosial Media">Sosial Media</option>
                      <option value="Soyuq Zəng">Soyuq Zəng</option>
                      <option value="Tədbir">Tədbir</option>
                    </select>
                  </div>

                  {/* Filter 3: Sort by Lead Score */}
                  <div className="flex items-center gap-2 bg-[#F4F1EA] border border-[#E4E4E0] px-3 py-2 rounded-xl text-xs">
                    <TrendingUp size={12} className="text-slate-600" />
                    <select 
                      value={contactSort}
                      onChange={(e) => setContactSort(e.target.value as any)}
                      className="bg-transparent text-slate-600 font-semibold outline-none cursor-pointer"
                    >
                      <option value="none">Sıralama yoxdur</option>
                      <option value="score-desc">Lead Skoru (Yüksəkdən)</option>
                      <option value="score-asc">Lead Skoru (Aşağıdan)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Contacts Table Card */}
              <div id="crm-contacts-table" className="bg-[#FFFFFF] border border-[#E4E4E0] rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E4E4E0] text-[#64646C] text-xs font-bold uppercase tracking-wider bg-[#FAFAF8]">
                        <th className="p-4 pl-6 font-semibold">Müştəri & Şirkət</th>
                        <th className="p-4 font-semibold">Əlaqə Məlumatı</th>
                        <th className="p-4 font-semibold">Mənbə</th>
                        <th className="p-4 font-semibold">Skor</th>
                        <th className="p-4 font-semibold">Status</th>
                        <th className="p-4 font-semibold">Məsul Rep</th>
                        <th className="p-4 text-right pr-6"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredContactsList.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-10 text-center text-slate-600 text-sm font-medium">Baza üzrə heç bir kontakt tapılmadı.</td>
                        </tr>
                      ) : (
                        filteredContactsList.map((contact) => {
                          const rep = reps.find(r => r.id === contact.repId) || reps[0];
                          
                          // Badge color config
                          let badgeStyle = 'bg-slate-400/10 text-slate-500 border border-slate-300/10';
                          if (contact.status === 'Yeni') badgeStyle = 'bg-blue-500/10 text-blue-600 border border-blue-500/10';
                          if (contact.status === 'Əlaqə Saxlanıldı') badgeStyle = 'bg-amber-500/10 text-amber-500 border border-amber-500/10';
                          if (contact.status === 'Kvalifikasiya') badgeStyle = 'bg-purple-500/10 text-purple-600 border border-purple-500/10';
                          if (contact.status === 'Müştəri') badgeStyle = 'bg-[#0E9384]/10 text-[#0E9384] border border-[#0E9384]/10';

                          return (
                            <tr 
                              key={contact.id} 
                              onClick={() => openContactDetails(contact)}
                              className="border-b border-[#E4E4E0] hover:bg-black/[0.03] cursor-pointer transition-colors text-xs sm:text-sm"
                            >
                              <td className="p-4 pl-6">
                                <div className="font-bold text-slate-900 text-base">{contact.name}</div>
                                <div className="flex items-center gap-2 mt-1.5">
                                  <span className="text-[#64646C] text-xs font-light">{contact.company}</span>
                                  <span className="text-slate-500 text-[10px]">•</span>
                                  <div className="flex items-center gap-1.5 bg-black/[0.05] border border-black/10 px-1.5 py-0.5 rounded-md" title="Bağlı Kanallar">
                                    {(contact.channels || ["email"]).map((chan) => (
                                      <span key={chan} title={chan === "whatsapp" ? "WhatsApp" : chan === "email" ? "E-poçt" : "Instagram"}>
                                        {chan === "whatsapp" && <MessageCircle size={10} className="text-emerald-600" />}
                                        {chan === "email" && <Mail size={10} className="text-[#5B2EE5]" />}
                                        {chan === "instagram" && <span className="text-[8px] text-blue-600 font-extrabold uppercase">IG</span>}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 font-medium text-slate-600">
                                <div className="flex items-center gap-1.5"><Mail size={12} className="text-slate-600" /> {contact.email}</div>
                                <div className="flex items-center gap-1.5 mt-1.5"><Phone size={12} className="text-slate-600" /> {contact.phone}</div>
                              </td>
                              <td className="p-4 text-slate-500 font-semibold">{contact.source}</td>
                              <td id="crm-lead-score-badge" className="p-4">
                                <div className="flex items-center gap-1.5 font-bold">
                                  <span className={`w-2 h-2 rounded-full ${
                                    contact.leadScore >= 70 ? 'bg-[#0E9384] shadow-[0_0_8px_#0E9384]' :
                                    contact.leadScore >= 40 ? 'bg-[#D97706] shadow-[0_0_8px_#D97706]' : 'bg-red-500 shadow-[0_0_8px_#EF4444]'
                                  }`} />
                                  <span className="text-slate-900">{contact.leadScore}</span>
                                </div>
                              </td>
                              <td className="p-4">
                                <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${badgeStyle}`}>
                                  {contact.status}
                                </span>
                              </td>
                              <td className="p-4">
                                <div className="flex items-center gap-2">
                                  <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-[9px] font-black ${rep.colorClass}`}>
                                    {rep.initials}
                                  </span>
                                  <span className="text-slate-600 text-xs font-bold">{rep.name}</span>
                                </div>
                              </td>
                              <td className="p-4 text-right pr-6" onClick={(e) => e.stopPropagation()}>
                                <button 
                                  onClick={() => {
                                    setContacts(contacts.filter(c => c.id !== contact.id));
                                    triggerToast('Kontakt silindi.');
                                  }}
                                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-red-600 hover:border-red-500/20 hover:bg-red-500/5 transition-all cursor-pointer"
                                  aria-label="Sil"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}

          {/* C. SALES PIPELINE (KANBAN BOARD VIEW) */}
          {currentView === 'pipeline' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Satış Kanalları & Mərhələləri</h2>
                  <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Müqavilə layihələri, sövdələşmələr və anlıq satış hunisi (Kanban).</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => setIsAddDealOpen(true)} variant="primary" size="sm" className="gap-1.5">
                    <Plus size={16} /> Satış İmkanı
                  </Button>
                </div>
              </div>

              {/* Kanban Grid columns layout */}
              <div id="crm-pipeline-board" className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-5 overflow-x-auto pb-4">
                {pipelineStages.map((col) => {
                  const colDeals = visibleDeals.filter(d => d.stage === col.key);
                  const stageSum = colDeals.reduce((sum, d) => sum + d.value, 0);

                  const colorMap: Record<string, { border: string; bg: string }> = {
                    new: { border: 'border-t-mor', bg: 'bg-mor/10 text-mor border-mor/20' },
                    qualified: { border: 'border-t-indigo-500', bg: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' },
                    proposal: { border: 'border-t-purple-500', bg: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
                    negotiation: { border: 'border-t-blue-500', bg: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
                    won: { border: 'border-t-[#0E9384]', bg: 'bg-[#0E9384]/10 text-[#0E9384] border-[#0E9384]/20' },
                    lost: { border: 'border-t-red-500', bg: 'bg-red-500/10 text-red-600 border-red-500/20' }
                  };
                  const colStyle = colorMap[col.key] || { border: 'border-t-slate-500', bg: 'bg-slate-400/10 text-slate-500 border-slate-300/20' };

                  return (
                    <div 
                      key={col.key} 
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, col.key as any)}
                      className={`flex flex-col rounded-2xl bg-[#FFFFFF] border-x border-b border-black/5 border-t-4 min-w-[220px] min-h-[460px] flex-grow ${colStyle.border}`}
                    >
                      {/* Column Title */}
                      <div className="p-4 border-b border-black/5 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <h3 className="text-slate-900 font-extrabold text-xs sm:text-sm font-heading">{col.label}</h3>
                          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${colStyle.bg}`}>
                            {colDeals.length}
                          </span>
                        </div>
                        <span className="text-slate-600 text-[10px] font-bold block">{stageSum.toLocaleString()} AZN</span>
                      </div>

                      {/* Drop Area Content */}
                      <div className="p-3 space-y-3.5 overflow-y-auto flex-grow max-h-[500px] custom-scrollbar">
                        {colDeals.length === 0 ? (
                          <div className="text-slate-500 text-[10px] text-center py-12 font-medium">Bura boşdur</div>
                        ) : (
                          colDeals.map((deal) => {
                            const rep = reps.find(r => r.id === deal.repId) || reps[0];
                            return (
                              <div
                                key={deal.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, deal.id)}
                                onClick={() => setSelectedDeal(deal)}
                                className="bg-[#FAFAF8] border border-black/5 p-4 rounded-xl flex flex-col gap-3 shadow-md hover:border-mor/30 cursor-grab active:cursor-grabbing transition-all hover:-translate-y-0.5 group"
                              >
                                <div>
                                  <h4 className="text-slate-900 font-extrabold text-xs leading-snug group-hover:text-mor transition-colors">{deal.title}</h4>
                                  <span className="text-slate-600 text-[9px] block mt-0.5 font-bold uppercase">{deal.company}</span>
                                </div>

                                {/* Business Process Warnings on Kanban cards */}
                                {(businessRules.find(r => r.id === 'rule_contract')?.active && !deal.contractSigned && (deal.stage === 'proposal' || deal.stage === 'negotiation')) && (
                                  <div className="bg-red-500/10 text-red-600 border border-red-500/20 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider w-fit">
                                    ⚠️ Müqavilə yoxdur
                                  </div>
                                )}
                                {(businessRules.find(r => r.id === 'rule_payment')?.active && !deal.paymentReceived && (deal.stage === 'negotiation' || deal.stage === 'won')) && (
                                  <div className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider w-fit">
                                    ⏳ Ödəniş gözlənilir
                                  </div>
                                )}
                                {(businessRules.find(r => r.id === 'rule_invoice_won')?.active && !deal.invoiceAttached && deal.stage === 'won') && (
                                  <div className="bg-purple-500/10 text-purple-600 border border-purple-500/20 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider w-fit">
                                    📄 Faktura yoxdur
                                  </div>
                                )}

                                <div className="flex justify-between items-center border-t border-black/5 pt-3 mt-1">
                                  <span className="text-slate-900 text-xs font-black">{deal.value.toLocaleString()} AZN</span>
                                  
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[8px] text-slate-600 font-bold">{deal.daysInStage} gün</span>
                                    <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[8px] font-black ${rep.colorClass}`}>
                                      {rep.initials}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* D. ACTIVITIES / TASKS VIEW */}
          {currentView === 'activities' && (
            <div id="crm-activities-content" className="space-y-8 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Fəaliyyətlər, Görüşlər və Tapşırıqlar</h2>
                  <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Günlük zənglər, e-poçt yazışmaları və planlaşdırılan görüş təqvimi.</p>
                </div>
                <Button onClick={() => setIsAddActivityOpen(true)} variant="primary" size="sm" className="gap-1.5">
                  <Plus size={16} /> Yeni Tapşırıq
                </Button>
              </div>

              {/* Filter controls */}
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E0] flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Tapşırıq Süzgəci:</span>
                  <div className="flex rounded-xl bg-[#F4F1EA] border border-[#E4E4E0] p-0.5">
                    <button
                      onClick={() => setActivityRepFilter('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activityRepFilter === 'all'
                          ? 'bg-mor text-white shadow-md shadow-mor/20'
                          : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      Bütün Komanda
                    </button>
                    <button
                      onClick={() => setActivityRepFilter('my')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activityRepFilter === 'my'
                          ? 'bg-mor text-white shadow-md shadow-mor/20'
                          : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      Mənim İşlərim
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto bg-[#F4F1EA] border border-[#E4E4E0] px-3 py-2 rounded-xl text-xs">
                  <Filter size={12} className="text-slate-600" />
                  <select
                    value={activityPriorityFilter}
                    onChange={(e) => setActivityPriorityFilter(e.target.value)}
                    className="bg-transparent text-slate-600 font-semibold outline-none cursor-pointer w-full sm:w-auto"
                  >
                    <option value="all">Bütün Prioritetlər</option>
                    <option value="high">Yüksək Prioritet</option>
                    <option value="medium">Orta Prioritet</option>
                    <option value="low">Aşağı Prioritet</option>
                  </select>
                </div>
              </div>

              {/* Task list list structure */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Active/Upcoming list column */}
                <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl space-y-4">
                  <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-4">Gözləmədə Olan Tapşırıqlar</h3>
                  
                  <div className="space-y-3.5">
                    {filteredActivities.filter(a => a.status !== 'Completed').length === 0 ? (
                      <div className="text-slate-600 text-xs text-center py-10 font-medium">Bütün tapşırıqlar tamamlanıb!</div>
                    ) : (
                      filteredActivities.filter(a => a.status !== 'Completed').map((act) => {
                        const isOverdue = act.status === 'Overdue';
                        const badgeColor = isOverdue ? 'bg-red-500/10 text-red-600 border border-red-500/10 animate-pulse' : 'bg-mor/10 text-mor border border-mor/10';
                        const assignedRep = repsList.find(r => r.id === act.assignedTo) || repsList[0];

                        return (
                          <div key={act.id} className="p-4 rounded-xl bg-white/25 border border-black/5 flex items-start justify-between gap-4">
                            <div className="flex gap-3">
                              <span className="text-xl mt-0.5 select-none shrink-0 w-8 h-8 rounded-full bg-black/[0.03] border border-black/5 flex items-center justify-center">
                                {act.type === 'call' && '📞'}
                                {act.type === 'meeting' && '🤝'}
                                {act.type === 'email' && '✉'}
                                {act.type === 'task' && '✏'}
                              </span>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="text-slate-900 font-extrabold text-sm leading-snug">{act.title}</h4>
                                  {act.priority === 'high' && <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#EF4444] shrink-0" title="Yüksək prioritet" />}
                                  {act.priority === 'medium' && <span className="w-2 h-2 rounded-full bg-[#D97706] shadow-[0_0_8px_#D97706] shrink-0" title="Orta prioritet" />}
                                  {act.priority === 'low' && <span className="w-2 h-2 rounded-full bg-mor shadow-[0_0_8px_#5B2EE5] shrink-0" title="Aşağı prioritet" />}
                                </div>
                                <span className="text-slate-600 text-xs block mt-0.5">Müştəri: <span className="text-slate-600 font-bold">{act.contactName}</span> // Saat: {act.time}</span>
                                <p className="text-[#64646C] text-xs font-light mt-2 leading-relaxed">{act.description}</p>
                                
                                <div className="flex items-center gap-1.5 mt-3">
                                  <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[8px] font-black ${assignedRep?.colorClass}`}>
                                    {assignedRep?.initials}
                                  </span>
                                  <span className="text-slate-600 text-[10px]">{assignedRep?.name}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              <span className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded ${badgeColor}`}>
                                {isOverdue ? 'Gecikir' : act.date}
                              </span>
                              <button 
                                onClick={() => toggleActivityStatus(act.id)}
                                className="w-8 h-8 rounded-xl bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-500 hover:text-emerald-600 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all cursor-pointer"
                                aria-label="Tamamla"
                              >
                                ✓
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Completed items list column */}
                <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl space-y-4">
                  <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-4">Tamamlanan İşlər Arxiv Jurnalı</h3>
                  
                  <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
                    {filteredActivities.filter(a => a.status === 'Completed').length === 0 ? (
                      <div className="text-slate-600 text-xs text-center py-10 font-medium font-light">Tamamlanan iş yoxdur.</div>
                    ) : (
                      filteredActivities.filter(a => a.status === 'Completed').map((act) => {
                        const assignedRep = repsList.find(r => r.id === act.assignedTo) || repsList[0];
                        return (
                          <div key={act.id} className="p-3 rounded-xl bg-black/[0.03] border border-black/5 flex items-center justify-between gap-3 opacity-60">
                            <div className="flex items-center gap-3">
                              <span className="text-base select-none">
                                {act.type === 'call' && '📞'}
                                {act.type === 'meeting' && '🤝'}
                                {act.type === 'email' && '✉'}
                                {act.type === 'task' && '✏'}
                              </span>
                              <div>
                                <h4 className="text-slate-900 font-bold text-xs sm:text-sm line-through leading-snug">{act.title}</h4>
                                <span className="text-slate-600 text-[10px] sm:text-xs block mt-0.5">{act.contactName} // {act.date}</span>
                                <div className="flex items-center gap-1.5 mt-1 text-[8px] text-slate-600">
                                  <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[7px] font-black ${assignedRep?.colorClass}`}>
                                    {assignedRep?.initials}
                                  </span>
                                  <span>{assignedRep?.name}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() => toggleActivityStatus(act.id)}
                                className="w-6 h-6 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                                aria-label="Yenidən aktiv et"
                              >
                                ↺
                              </button>
                              <button
                                onClick={() => deleteActivity(act.id)}
                                className="w-6 h-6 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-red-600 transition-all cursor-pointer"
                                aria-label="Sil"
                              >
                                🗑
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* INVOICES / BILLING VIEW */}
          {currentView === 'invoices' && (
            <div className="space-y-8 animate-fade-in font-sans">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Fakturalar və Hesab-fakturalar</h2>
                  <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Layihələrə bağlı ödəniş tələbləri, hesab-faktura siyahıları və status izləmə.</p>
                </div>
              </div>

              {/* Filters bar */}
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E0] flex flex-col md:flex-row justify-between items-stretch gap-4">
                <div className="flex-grow relative">
                  <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Müştəri adı və ya Faktura ID ilə axtar..."
                    value={invoiceSearch}
                    onChange={(e) => setInvoiceSearch(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor pl-10 pr-4 py-3 rounded-xl text-slate-900 text-xs sm:text-sm font-semibold outline-none transition-all"
                  />
                </div>
                <div className="flex items-center gap-2 bg-[#F4F1EA] border border-[#E4E4E0] px-3 py-2 rounded-xl text-xs">
                  <Filter size={12} className="text-slate-600" />
                  <select 
                    value={invoiceStatusFilter}
                    onChange={(e) => setInvoiceStatusFilter(e.target.value as any)}
                    className="bg-transparent text-slate-600 font-semibold outline-none cursor-pointer"
                  >
                    <option value="All">Bütün Statuslar</option>
                    <option value="Paid">Ödənilib (Paid)</option>
                    <option value="Pending">Gözləyir (Pending)</option>
                    <option value="Overdue">Müddəti Keçib (Overdue)</option>
                  </select>
                </div>
              </div>

              {/* Invoices list sheet */}
              <div className="bg-[#FFFFFF] border border-[#E4E4E0] rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E4E4E0] text-[#64646C] text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#FAFAF8]">
                        <th className="p-4 pl-6">Faktura Nömrəsi</th>
                        <th className="p-4">Layihə / Şirkət</th>
                        <th className="p-4">Müştəri</th>
                        <th className="p-4">Məbləğ</th>
                        <th className="p-4">Tarix / Son Tarix</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right pr-6">Əməliyyat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(() => {
                        const filteredInvoices = invoices.filter(inv => {
                          const matchSearch = inv.id.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
                                              inv.contactName.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
                                              inv.company.toLowerCase().includes(invoiceSearch.toLowerCase());
                          const matchStatus = invoiceStatusFilter === 'All' || inv.status === invoiceStatusFilter;
                          return matchSearch && matchStatus;
                        });

                        if (filteredInvoices.length === 0) {
                          return (
                            <tr>
                              <td colSpan={7} className="p-10 text-center text-slate-600 text-sm font-medium">Faktura tapılmadı.</td>
                            </tr>
                          );
                        }

                        return filteredInvoices.map((inv) => {
                          let statusBadge = 'bg-slate-400/10 text-slate-500 border border-slate-300/20';
                          if (inv.status === 'Paid') statusBadge = 'bg-[#0E9384]/10 text-[#0E9384] border border-[#0E9384]/20';
                          if (inv.status === 'Pending') statusBadge = 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
                          if (inv.status === 'Overdue') statusBadge = 'bg-red-500/10 text-red-500 border border-red-500/20';

                          return (
                            <tr key={inv.id} className="border-b border-[#E4E4E0] hover:bg-black/[0.03] transition-all text-xs sm:text-sm">
                              <td className="p-4 pl-6 font-extrabold text-slate-900">{inv.id}</td>
                              <td className="p-4">
                                <div className="font-bold text-slate-700">{inv.dealTitle}</div>
                                <span className="text-[#64646C] text-[10px] font-light mt-0.5 inline-block">{inv.company}</span>
                              </td>
                              <td className="p-4 font-semibold text-slate-600">{inv.contactName}</td>
                              <td className="p-4 font-black text-slate-900">{inv.amount.toLocaleString()} AZN</td>
                              <td className="p-4 text-slate-500 font-semibold">
                                <div>{inv.issueDate}</div>
                                <div className="text-[10px] text-slate-600 font-medium">Son: {inv.dueDate}</div>
                              </td>
                              <td className="p-4">
                                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${statusBadge}`}>
                                  {inv.status === 'Paid' ? 'Ödənilib' : inv.status === 'Pending' ? 'Gözləyir' : 'Müddəti keçib'}
                                </span>
                              </td>
                              <td className="p-4 text-right pr-6" onClick={(e) => e.stopPropagation()}>
                                <button
                                  type="button"
                                  onClick={() => setSelectedInvoice(inv)}
                                  className="px-3 py-1 bg-black/[0.05] border border-black/10 hover:bg-black/[0.05] rounded-xl text-xs font-bold text-slate-900 transition-all cursor-pointer mr-2"
                                >
                                  Faktura Sənədi
                                </button>
                                {inv.status !== 'Paid' && (currentRole === 'ceo' || currentRole === 'accountant') && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      // Rule 4: Paid transition requires Won stage
                                      if (businessRules.find(r => r.id === 'rule_invoice_close')?.active) {
                                        const deal = deals.find(d => d.id === inv.dealId);
                                        if (deal && deal.stage !== 'won') {
                                          triggerToast('⚠️ Qayda Aktivdir: Əlaqədar layihə "Won" statusunda olmayanadək fakturanı ödənildi etmək olmaz!');
                                          return;
                                        }
                                      }

                                      setInvoices(prev => prev.map(i => i.id === inv.id ? { ...i, status: 'Paid' } : i));
                                      // Update corresponding deal payment status
                                      setDeals(prev => prev.map(d => d.id === inv.dealId ? { ...d, paymentReceived: true } : d));
                                      triggerToast('Faktura ödənilmiş kimi işarələndi.');
                                    }}
                                    className="px-3 py-1 bg-[#0E9384]/15 hover:bg-[#0E9384]/25 text-[#0E9384] rounded-xl text-xs font-black uppercase transition-all cursor-pointer border border-[#0E9384]/10"
                                  >
                                    Ödə
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        });
                      })()}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* BUSINESS PROCESS RULES SCREEN */}
          {currentView === 'rules' && (
            <div id="crm-rules-content" className="space-y-8 animate-fade-in font-sans">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Biznes Qaydaları (Process Gates)</h2>
                  <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Layihələrin satınalma/tamamlama mərhələləri üzrə keçid məhdudiyyətləri və keyfiyyət qapıları.</p>
                </div>
              </div>

              {currentRole === 'manager' && (
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-2.5 text-xs text-red-700">
                  <Lock size={16} className="text-red-500" />
                  <span><strong>Məhdudiyyətli Giriş:</strong> Satış Meneceri olaraq qaydaları yalnız oxuya bilərsiniz. Tənzimləmələrin dəyişdirilməsi üçün CEO rolu tələb olunur.</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {businessRules.map((rule) => (
                  <div key={rule.id} className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-between gap-6 relative overflow-hidden group">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base">
                        <span>{rule.title}</span>
                        {currentRole === 'manager' && <Lock size={12} className="text-slate-600" />}
                      </div>
                      <p className="text-slate-500 font-light text-xs sm:text-sm leading-relaxed">{rule.desc}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">
                        Status: {rule.active ? 'Aktiv' : 'Qeyri-aktiv'}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          if (currentRole === 'manager') {
                            triggerToast('⚠️ Qaydaları yalnız Baş Direktor (CEO) aktivləşdirib/deaktiv edə bilər!');
                            return;
                          }
                          setBusinessRules(prev => prev.map(r => r.id === rule.id ? { ...r, active: !r.active } : r));
                          triggerToast(`"${rule.title}" statusu dəyişdirildi.`);
                        }}
                        className={`w-12 h-6.5 rounded-full p-1 transition-all cursor-pointer flex items-center ${
                          rule.active ? 'bg-mor justify-end' : 'bg-black/[0.05] border border-black/10 justify-start'
                        } ${currentRole === 'manager' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <span className="w-4.5 h-4.5 rounded-full bg-white shadow-sm block" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* E. REPORTS / ANALYTICS VIEW */}
          {currentView === 'reports' && (() => {
            const wonDealsValue = deals.filter(d => d.stage === 'won').reduce((sum, d) => sum + d.value, 0);
            const activeDealsValue = deals.filter(d => d.stage !== 'won' && d.stage !== 'lost').reduce((sum, d) => sum + d.value, 0);
            const activeWeightedValue = deals.filter(d => d.stage !== 'won' && d.stage !== 'lost').reduce((sum, d) => sum + d.value * (d.probability / 100), 0);
            const bestCaseValue = wonDealsValue + activeDealsValue;
            const weightedForecastValue = Math.round(wonDealsValue + activeWeightedValue);
            const quotaPct = Math.round((wonDealsValue / 150000) * 100);

            const forecastChartData = [
              { name: 'Qazanılan (Won)', Məbləğ: wonDealsValue, fill: '#0E9384' },
              { name: 'Çəkili Proqnoz', Məbləğ: weightedForecastValue, fill: '#5B2EE5' },
              { name: 'Ən Yaxşı Hal', Məbləğ: bestCaseValue, fill: '#5B2EE5' }
            ];

            return (
              <div id="crm-reports-content" className="space-y-8 animate-fade-in">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Maliyyə & Performans Hesabatları</h2>
                    <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Closed-won dövriyyəsi, lead yayılması mənbələri və satış reps liderlər sıralaması.</p>
                  </div>
                  
                  {/* Tab Selector */}
                  <div className="flex bg-[#FFFFFF] border border-[#E4E4E0] p-0.5 rounded-xl self-start sm:self-auto">
                    <button
                      onClick={() => setActiveReportsTab('performance')}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeReportsTab === 'performance'
                          ? 'bg-mor text-white shadow-md shadow-mor/20'
                          : 'text-[#64646C] hover:text-white'
                      }`}
                    >
                      Performans Analizi
                    </button>
                    <button
                      onClick={() => setActiveReportsTab('forecast')}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeReportsTab === 'forecast'
                          ? 'bg-mor text-white shadow-md shadow-mor/20'
                          : 'text-[#64646C] hover:text-white'
                      }`}
                    >
                      Satış Proqnozu (Forecast)
                    </button>
                  </div>
                </div>

                {activeReportsTab === 'performance' ? (
                  /* PERFORMANCE VIEW */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* 1. Won vs Lost Opportunity bar chart */}
                    <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl">
                      <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-6">Sövdələşmələr: Won vs Lost (AZN)</h3>
                      <div className="w-full h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={wonVsLostData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E0" />
                            <XAxis dataKey="ay" stroke="#64646C" fontSize={11} fontWeight="bold" />
                            <YAxis stroke="#64646C" fontSize={11} fontWeight="bold" />
                            <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E0', borderRadius: '12px', color: '#121214' }} />
                            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                            <Bar dataKey="Qazanılan" fill="#0E9384" radius={[4, 4, 0, 0]} name="Qazanılmış (AZN)" />
                            <Bar dataKey="İtirilən" fill="#EF4444" radius={[4, 4, 0, 0]} name="İtirilmiş (AZN)" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* 2. Rep closed deals ranking leader list */}
                    <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-between min-h-[340px]">
                      <div>
                        <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-6">Məsul Satış Repslərinin Reytinqi</h3>
                        <div className="w-full h-[200px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={repLeaderboardData} layout="vertical" margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E0" />
                              <XAxis type="number" stroke="#64646C" fontSize={9} />
                              <YAxis dataKey="rep" type="category" stroke="#64646C" fontSize={11} fontWeight="bold" width={110} />
                              <Tooltip formatter={(value) => value ? `${Number(value).toLocaleString()} AZN` : ''} contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E0', borderRadius: '12px' }} />
                              <Bar dataKey="Satış" fill="#5B2EE5" radius={[0, 4, 4, 0]} name="Uğurlu Satış (AZN)" />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                      
                      <div className="border-t border-[#E4E4E0] pt-3 text-[10px] text-slate-600 font-bold text-center">
                        Göstəricilər closed-won statuslu müqavilə məbləğləri əsasında hesablanır.
                      </div>
                    </div>

                    {/* 3. Lead Source Doughnut Chart */}
                    <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-between min-h-[380px]">
                      <div>
                        <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-6">Müraciət Mənbələrinin Bölgüsü</h3>
                        <div className="w-full h-[220px] flex items-center justify-center relative">
                          <ResponsiveContainer width="100%" height="100%">
                            <RechartsPieChart>
                              <Pie
                                data={leadSourceData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                              >
                                {leadSourceData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E0', borderRadius: '12px' }} />
                            </RechartsPieChart>
                          </ResponsiveContainer>
                          {/* Doughnut center label */}
                          <div className="absolute inset-0 m-auto flex flex-col items-center justify-center h-16 w-16 text-center select-none pointer-events-none">
                            <span className="text-slate-600 text-[10px] font-bold uppercase tracking-wider block">Cəmi</span>
                            <span className="text-slate-900 text-xl font-black font-heading block">{contacts.length}</span>
                          </div>
                        </div>
                      </div>

                      {/* Legend list indicators */}
                      <div className="grid grid-cols-3 gap-2 border-t border-[#E4E4E0] pt-4">
                        {leadSourceData.map((d, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-[10px] sm:text-xs text-slate-500">
                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                            <span className="truncate">{d.name} ({d.value})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 4. Client Funnel Summary Panel */}
                    <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl flex flex-col justify-between min-h-[380px]">
                      <div>
                        <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-6">Müraciət Statusunun Analizi</h3>
                        
                        <div className="space-y-4">
                          {[
                            { label: 'Yeni Lead müraciətləri', count: contacts.filter(c => c.status === 'Yeni').length, color: 'bg-blue-500', pct: 25 },
                            { label: 'Əlaqə saxlanılan potensial', count: contacts.filter(c => c.status === 'Əlaqə Saxlanıldı').length, color: 'bg-amber-500', pct: 40 },
                            { label: 'Kvalifikasiyalı fürsətlər', count: contacts.filter(c => c.status === 'Kvalifikasiya').length, color: 'bg-purple-500', pct: 60 },
                            { label: 'Tamamlanmış real müştərilər', count: contacts.filter(c => c.status === 'Müştəri').length, color: 'bg-[#0E9384]', pct: 85 }
                          ].map((item, idx) => (
                            <div key={idx} className="space-y-1.5">
                              <div className="flex justify-between text-xs font-bold">
                                <span className="text-slate-500">{item.label}</span>
                                <span className="text-slate-900">{item.count} kontakt</span>
                              </div>
                              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                                <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="text-[10px] text-slate-600 font-bold text-center border-t border-[#E4E4E0] pt-4 mt-6">
                        Aktiv Müştəri statusu qazanılmış müqavilələrin gedişatına birbaşa inteqrasiya edir.
                      </div>
                    </div>

                  </div>
                ) : (
                  /* FORECAST VIEW */
                  <div className="space-y-8">
                    {/* Forecast Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Weighted Pipeline Forecast Card */}
                      <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[140px] shadow-sm">
                        <div className="flex justify-between items-start">
                          <span className="text-[#64646C] text-xs font-bold uppercase tracking-wider">Çəkili Satış Proqnozu</span>
                          <span className="text-mor text-base p-1.5 rounded-lg bg-mor/5 border border-mor/10"><TrendingUp size={16} /></span>
                        </div>
                        <span className="text-slate-900 text-2xl sm:text-3xl font-black font-heading mt-3">
                          {weightedForecastValue.toLocaleString()} AZN
                        </span>
                        <p className="text-[10px] text-slate-500 mt-2">
                          Won + (Açıq Sövdələr × Ehtimal %)
                        </p>
                        <div className="w-1.5 h-full bg-mor absolute left-0 top-0" />
                      </div>

                      {/* Quota Progress widget */}
                      <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[140px] shadow-sm">
                        <div className="flex justify-between items-start">
                          <span className="text-[#64646C] text-xs font-bold uppercase tracking-wider">Aylıq Satış Kvotası</span>
                          <span className="text-[#0E9384] text-base p-1.5 rounded-lg bg-[#0E9384]/5 border border-[#0E9384]/10"><Award size={16} /></span>
                        </div>
                        <div>
                          <div className="flex justify-between items-baseline mt-3">
                            <span className="text-slate-900 text-2xl font-black font-heading">
                              {wonDealsValue.toLocaleString()} AZN
                            </span>
                            <span className="text-slate-500 text-xs font-bold">
                              Hədəf: 150,000 AZN
                            </span>
                          </div>
                          
                          {/* Progress bar */}
                          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden mt-3 relative">
                            <div className="h-full bg-[#0E9384] rounded-full transition-all duration-500" style={{ width: `${Math.min(quotaPct, 100)}%` }} />
                          </div>
                          <div className="flex justify-between text-[10px] text-[#0E9384] font-bold mt-1.5">
                            <span>Kvota tamamlama faizi</span>
                            <span>{quotaPct}%</span>
                          </div>
                        </div>
                        <div className="w-1.5 h-full bg-[#0E9384] absolute left-0 top-0" />
                      </div>

                      {/* Open Deal pipeline total */}
                      <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[140px] shadow-sm">
                        <div className="flex justify-between items-start">
                          <span className="text-[#64646C] text-xs font-bold uppercase tracking-wider">Cəmi Sövdələr Həcmi</span>
                          <span className="text-purple-600 text-base p-1.5 rounded-lg bg-purple-500/5 border border-purple-500/10"><Briefcase size={16} /></span>
                        </div>
                        <span className="text-slate-900 text-2xl sm:text-3xl font-black font-heading mt-3">
                          {bestCaseValue.toLocaleString()} AZN
                        </span>
                        <p className="text-[10px] text-slate-500 mt-2">
                          Bütün Won + Açıq fürsətlər
                        </p>
                        <div className="w-1.5 h-full bg-purple-500 absolute left-0 top-0" />
                      </div>

                    </div>

                    {/* Forecast Chart */}
                    <div className="grid grid-cols-1 gap-8">
                      <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl">
                        <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-6">Satış Ssenariləri və Proqnoz Müqayisəsi (AZN)</h3>
                        <div className="w-full h-[320px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={forecastChartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E0" />
                              <XAxis dataKey="name" stroke="#64646C" fontSize={11} fontWeight="bold" />
                              <YAxis stroke="#64646C" fontSize={11} fontWeight="bold" />
                              <Tooltip formatter={(value) => `${Number(value).toLocaleString()} AZN`} contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E0', borderRadius: '12px', color: '#121214' }} />
                              <Bar dataKey="Məbləğ" radius={[8, 8, 0, 0]} maxBarSize={60}>
                                {forecastChartData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="text-[10px] text-slate-600 font-bold text-center border-t border-[#E4E4E0] pt-4 mt-6">
                          * <b>Real (Won)</b>: Tam Qazanılmış məbləğ // <b>Çəkili Proqnoz</b>: Mərhələ ehtimalına vurulmuş çəkili pipeline // <b>Ən Yaxşı Hal</b>: Bütün sövdələrin uğurla bağlanacağı halda cəmi məbləğ.
                        </div>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })()}

          {/* F. AUTOMATIONS VIEW */}
          {currentView === 'automations' && (
            <div id="crm-automations-content" className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">Sistem Avtomatlaşdırması</h2>
                <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Gündəlik təkrarlanan əməliyyatların və robot-təyinat qaydalarının idarə edilməsi.</p>
              </div>

              {/* Automation rules switches */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {automationRules.map((rule) => (
                  <div key={rule.id} className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E0] flex justify-between items-start gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Zap size={16} className={rule.active ? "text-mor animate-pulse" : "text-slate-600"} />
                        <h4 className="text-slate-900 font-extrabold text-sm sm:text-base">{rule.title}</h4>
                      </div>
                      <p className="text-slate-500 text-xs font-light leading-relaxed">{rule.description}</p>
                    </div>

                    {/* Custom Toggle Switch */}
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input 
                        type="checkbox" 
                        checked={rule.active} 
                        onChange={() => {
                          setAutomationRules(rules => rules.map(r => r.id === rule.id ? { ...r, active: !r.active } : r));
                          triggerToast(`"${rule.title}" qaydası ${!rule.active ? 'aktiv edildi' : 'söndürüldü'}.`);
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-slate-100 rounded-full peer peer-focus:ring-2 peer-focus:ring-mor/20 peer-checked:after:translate-x-full peer-checked:after:border-black/10 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-400 peer-checked:after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mor"></div>
                    </label>
                  </div>
                ))}
              </div>

              {/* Logs section */}
              <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl space-y-4">
                <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading border-b border-[#E4E4E0] pb-3 mb-4">Robot Əməliyyat Jurnalı (Simulyasiya)</h3>
                <div className="bg-[#F4F1EA] border border-[#E4E4E0] p-4 rounded-xl font-mono text-[11px] text-slate-500 space-y-2.5 max-h-60 overflow-y-auto custom-scrollbar">
                  {automationLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-4 items-start py-1 border-b border-black/5 last:border-0">
                      <span className="text-slate-500 font-bold shrink-0">{log.time}</span>
                      <span className="text-slate-600">{log.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* G. SETTINGS VIEW */}
          {currentView === 'settings' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-heading">CRM Tənzimləmələri</h2>
                <p className="text-[#64646C] text-xs sm:text-sm font-light mt-1">Pipeline mərhələlərinin strukturu, istifadəçi rolları və bildiriş üstünlükləri.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* 1. Pipeline Stages Configuration */}
                <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl space-y-6">
                  <div>
                    <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading">Pipeline Mərhələ Redaktoru</h3>
                    <p className="text-[#64646C] text-[10px] sm:text-xs font-light mt-0.5">Kanban lövhəsindəki sütunların adlandırılmasını və ardıcıllığını dəyişin.</p>
                  </div>

                  <div className="space-y-3">
                    {pipelineStages.map((stage, index) => (
                      <div key={stage.key} className="flex items-center gap-3 p-3.5 bg-white/20 border border-black/5 rounded-xl">
                        {/* Drag / Reorder Buttons */}
                        <div className="flex flex-col gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => {
                              const updated = [...pipelineStages];
                              const temp = updated[index];
                              updated[index] = updated[index - 1];
                              updated[index - 1] = temp;
                              setPipelineStages(updated);
                              triggerToast('Mərhələ ardıcıllığı yeniləndi.');
                            }}
                            className="p-1 rounded bg-black/[0.03] hover:bg-black/[0.05] text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ArrowUp size={10} />
                          </button>
                          <button
                            type="button"
                            disabled={index === pipelineStages.length - 1}
                            onClick={() => {
                              const updated = [...pipelineStages];
                              const temp = updated[index];
                              updated[index] = updated[index + 1];
                              updated[index + 1] = temp;
                              setPipelineStages(updated);
                              triggerToast('Mərhələ ardıcıllığı yeniləndi.');
                            }}
                            className="p-1 rounded bg-black/[0.03] hover:bg-black/[0.05] text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ArrowDown size={10} />
                          </button>
                        </div>

                        {/* Rename Input */}
                        <input
                          type="text"
                          value={stage.label}
                          onChange={(e) => {
                            setPipelineStages(pipelineStages.map(s => s.key === stage.key ? { ...s, label: e.target.value } : s));
                          }}
                          className="flex-grow bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor px-3 py-2 rounded-lg text-slate-900 text-xs font-semibold outline-none transition-all font-sans"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Team management & Notification Settings */}
                <div className="lg:col-span-6 space-y-8">
                  {/* Sales Reps list & Form */}
                  <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl space-y-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading">Satış Komandası</h3>
                        <p className="text-[#64646C] text-[10px] sm:text-xs font-light mt-0.5">Sistemə daxil olan satış menecerlərinin siyahısı.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsInviteRepOpen(true)}
                        className="px-3 py-1.5 rounded-lg bg-mor hover:bg-mor-hover text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                      >
                        <UserPlus size={14} /> Dəvət et
                      </button>
                    </div>

                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {repsList.map(r => (
                        <div key={r.id} className="p-3 bg-white/25 border border-black/5 rounded-xl flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className={`w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-black shrink-0 ${r.colorClass}`}>
                              {r.initials}
                            </span>
                            <div>
                              <p className="font-heading text-slate-900 text-xs font-bold">{r.name}</p>
                              <span className="text-[10px] text-slate-600 font-medium">{r.role} // {r.email}</span>
                            </div>
                          </div>
                          {r.id !== 'rep1' && (
                            <button
                              type="button"
                              onClick={() => {
                                setRepsList(repsList.filter(rep => rep.id !== r.id));
                                triggerToast(`"${r.name}" meneceri komandadan silindi.`);
                              }}
                              className="text-slate-600 hover:text-red-600 transition-colors"
                              title="Sil"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Notification preferences */}
                  <div className="bg-[#FFFFFF] border border-[#E4E4E0] p-6 rounded-2xl space-y-6">
                    <div>
                      <h3 className="text-slate-900 font-extrabold text-sm sm:text-base font-heading">Xəbərdarlıq & Bildirişlər</h3>
                      <p className="text-[#64646C] text-[10px] sm:text-xs font-light mt-0.5">Sistem bildirişlərinin göndərilmə qaydaları.</p>
                    </div>

                    <div className="space-y-4">
                      {[
                        { key: 'emailOnNewLead', label: 'Yeni lead qeydiyyatdan keçəndə e-poçt göndər' },
                        { key: 'emailOnTaskDue', label: 'Tapşırıq vaxtı çatanda sistem xəbərdarlığı et' },
                        { key: 'pushOnDealWon', label: 'Yeni müqavilə qazanıldıqda push bildirişi al' },
                        { key: 'weeklyReport', label: 'Hər həftə sonu satış xülasəsini e-poçtla göndər' }
                      ].map((item) => (
                        <label key={item.key} className="flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={(notifPrefs as any)[item.key]}
                            onChange={() => {
                              setNotifPrefs({
                                ...notifPrefs,
                                [item.key]: !(notifPrefs as any)[item.key]
                              });
                              triggerToast('Bildiriş parametrləri yeniləndi.');
                            }}
                            className="w-4 h-4 bg-slate-100 border-[#E4E4E0] rounded focus:ring-mor text-mor focus:ring-offset-slate-900"
                          />
                          <span className="text-slate-600 text-xs font-semibold">{item.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* visual invite modal inside Settings screen */}
              {isInviteRepOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                  <form
                    onSubmit={handleInviteRep}
                    className="w-full max-w-sm bg-[#FFFFFF] border border-[#E4E4E0] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative animate-scale-up"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-4">
                        <h3 className="text-slate-900 font-extrabold text-base sm:text-lg font-heading">Yeni Menecer Dəvət Et</h3>
                        <button
                          type="button"
                          onClick={() => setIsInviteRepOpen(false)}
                          className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                          aria-label="Bağla"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Adı Soyadı</label>
                          <input
                            type="text"
                            required
                            placeholder="Məs. Nərmin Əliyeva"
                            value={inviteName}
                            onChange={(e) => setInviteName(e.target.value)}
                            className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">E-poçt Ünvanı</label>
                          <input
                            type="email"
                            required
                            placeholder="Məs. narmin@vot.az"
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                            className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Rol / Vəzifə</label>
                          <select
                            value={inviteRole}
                            onChange={(e) => setInviteRole(e.target.value)}
                            className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer font-sans"
                          >
                            <option value="Satış Meneceri">Satış Meneceri</option>
                            <option value="Böyük Satış Meneceri">Böyük Satış Meneceri</option>
                            <option value="Satış Təmsilçisi">Satış Təmsilçisi</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#E4E4E0] pt-4 mt-6 flex justify-end gap-3 shrink-0">
                      <Button type="button" onClick={() => setIsInviteRepOpen(false)} variant="glass" size="sm">Ləğv Et</Button>
                      <Button type="submit" variant="primary" size="sm">Dəvət Məktubu Göndər</Button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* ================= MODALS & DRAWERS ================= */}

      {/* 1. CONTACT DETAIL DRAWER/MODAL */}
      {selectedContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md h-full bg-[#FFFFFF] border-l border-[#E4E4E0] p-6 flex flex-col justify-between shadow-2xl relative overflow-y-auto animate-slide-in">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-6">
                <h3 className="text-slate-900 font-extrabold text-lg sm:text-xl font-heading">Kontakt Kartı</h3>
                <button 
                  onClick={() => setSelectedContact(null)} 
                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Bağla"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Contact Main Profile Info */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-white/20 p-4 rounded-2xl border border-black/5">
                  <div className="w-14 h-14 rounded-full border-2 border-mor bg-mor/5 flex items-center justify-center text-slate-900 text-xl font-black font-heading shadow-md shadow-mor/5 animate-pulse">
                    {selectedContact.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-extrabold text-lg leading-snug">{selectedContact.name}</h4>
                    <span className="text-[#64646C] text-xs font-light block mt-0.5">{selectedContact.company}</span>
                  </div>
                </div>

                {/* Tab Selector */}
                <div className="flex border-b border-[#E4E4E0] mb-6">
                  {[
                    { key: 'overview', label: 'Məlumat' },
                    { key: 'timeline', label: 'Tarixçə' },
                    { key: 'notes', label: 'Qeydlər' },
                    { key: 'files', label: 'Fayllar' },
                    { key: 'deals', label: 'Sövdələr' },
                    ...(selectedContact.channels?.includes('whatsapp') ? [{ key: 'whatsapp', label: 'WhatsApp' }] : [])
                  ].map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setActiveContactTab(t.key as any)}
                      className={`flex-1 pb-3 text-xs font-bold text-center border-b-2 transition-all cursor-pointer ${
                        activeContactTab === t.key
                          ? 'border-mor text-slate-900'
                          : 'border-transparent text-slate-600 hover:text-slate-600'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Tab Contents */}
                {activeContactTab === 'overview' && (
                  <div className="space-y-4">
                    {/* Lead Score card */}
                    <div className="p-4 rounded-xl bg-[#FAFAF8] border border-black/5 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 text-xs font-bold uppercase">Lead Skoru</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          selectedContact.leadScore >= 70 ? 'bg-[#0E9384]/15 text-[#0E9384]' :
                          selectedContact.leadScore >= 40 ? 'bg-[#D97706]/15 text-[#D97706]' : 'bg-red-500/15 text-red-600'
                        }`}>{selectedContact.leadScore} / 100</span>
                      </div>
                      
                      {/* Progress bar */}
                      <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className={`h-full rounded-full ${
                          selectedContact.leadScore >= 70 ? 'bg-[#0E9384]' :
                          selectedContact.leadScore >= 40 ? 'bg-[#D97706]' : 'bg-red-500'
                        }`} style={{ width: `${selectedContact.leadScore}%` }} />
                      </div>

                      {/* Factors breakdown */}
                      <div className="space-y-1.5 pt-2 border-t border-black/5">
                        <span className="text-[10px] text-slate-600 font-extrabold uppercase block">Skor Səbəbləri:</span>
                        {getScoreBreakdown(selectedContact).map((factor, fIdx) => (
                          <div key={fIdx} className={`text-[10px] font-semibold ${
                            factor.startsWith('+') ? 'text-[#0E9384]' : 'text-red-600'
                          }`}>
                            {factor}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Editable Fields: Industry, Company Size, Budget Range */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-2">Sektor (Sənaye)</label>
                        <select
                          value={editIndustry}
                          onChange={(e) => setEditIndustry(e.target.value)}
                          className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer font-sans"
                        >
                          <option value="Texnologiya">Texnologiya</option>
                          <option value="Pərakəndə">Pərakəndə</option>
                          <option value="Tikinti">Tikinti</option>
                          <option value="Səhiyyə">Səhiyyə</option>
                          <option value="Maliyyə">Maliyyə</option>
                          <option value="Qida">Qida (Restoran/Kafe)</option>
                          <option value="Nəqliyyat">Nəqliyyat & Logistika</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-2">Şirkət Ölçüsü (Komanda)</label>
                        <select
                          value={editCompanySize}
                          onChange={(e) => setEditCompanySize(e.target.value)}
                          className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer font-sans"
                        >
                          <option value="1-10">1-10 əməkdaş</option>
                          <option value="11-50">11-50 əməkdaş</option>
                          <option value="51-200">51-200 əməkdaş</option>
                          <option value="200+">200+ əməkdaş</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-2">Büdcə Aralığı (Təxmini)</label>
                        <select
                          value={editBudgetRange}
                          onChange={(e) => setEditBudgetRange(e.target.value)}
                          className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer font-sans"
                        >
                          <option value="1k-5k AZN">1k-5k AZN</option>
                          <option value="5k-15k AZN">5k-15k AZN</option>
                          <option value="15k-50k AZN">15k-50k AZN</option>
                          <option value="50k+ AZN">50k+ AZN</option>
                        </select>
                      </div>
                    </div>

                    {/* Details List */}
                    <div className="space-y-3 pt-4 border-t border-black/5 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <Mail size={13} className="text-slate-600" />
                        <span>{selectedContact.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={13} className="text-slate-600" />
                        <span>{selectedContact.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase size={13} className="text-slate-600" />
                        <span>Lead Mənbəyi: <b>{selectedContact.source}</b></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle size={13} className="text-slate-600" />
                        <span>Statusu: <b>{selectedContact.status}</b></span>
                      </div>
                    </div>
                  </div>
                )}

                {activeContactTab === 'timeline' && (
                  <div className="space-y-4">
                    {/* Email Compose Trigger */}
                    <button
                      type="button"
                      onClick={() => {
                        setEmailTarget(selectedContact.email);
                        setEmailContactId(selectedContact.id);
                        setIsEmailModalOpen(true);
                      }}
                      className="w-full py-2.5 rounded-xl border border-mor/30 bg-mor/5 hover:bg-mor/10 text-slate-900 text-xs font-bold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Mail size={14} /> E-poçt Göndər (Simulyator)
                    </button>

                    <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-2 border-b border-[#E4E4E0] pb-2">Əlaqə Tarixçəsi</h4>
                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                      {timelineEvents.filter(e => e.contactId === selectedContact.id).length === 0 ? (
                        <span className="text-slate-600 text-xs font-medium block text-center py-6">Heç bir tarixçə qeydi tapılmadı.</span>
                      ) : (
                        timelineEvents.filter(e => e.contactId === selectedContact.id).map(e => (
                          <div key={e.id} className="flex gap-3 text-xs leading-relaxed items-start border-b border-[#E4E4E0]/30 pb-3 last:border-b-0">
                            <span className="text-sm shrink-0 w-6 h-6 rounded-full bg-black/[0.03] border border-black/5 flex items-center justify-center select-none">
                              {e.type === 'call' && '📞'}
                              {e.type === 'meeting' && '🤝'}
                              {e.type === 'email' && '✉'}
                              {e.type === 'task' && '✏'}
                              {e.type === 'stage_change' && '🔄'}
                              {e.type === 'comment' && '💬'}
                              {e.type === 'note' && '📝'}
                            </span>
                            <div className="flex-grow">
                              <p className="font-heading text-slate-900 font-extrabold">{e.title}</p>
                              <p className="text-slate-500 font-light mt-0.5 whitespace-pre-line">{e.description}</p>
                              <div className="flex gap-2 text-[9px] text-slate-600 mt-1 font-bold">
                                <span>{e.actor}</span>
                                <span>•</span>
                                <span>{e.date} {e.time}</span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Collaboration Comment Input */}
                    <div className="border-t border-[#E4E4E0] pt-3 mt-3">
                      <label className="block text-slate-900 font-extrabold text-[10px] uppercase tracking-wider mb-1.5">Yeni rəy yaz</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Komanda üçün qeyd və ya şərh..."
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          className="flex-grow bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-2 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all font-sans"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddComment(selectedContact.id, undefined)}
                          className="px-3.5 bg-mor hover:bg-mor-hover text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                        >
                          Yaz
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeContactTab === 'notes' && (
                  <div className="space-y-4">
                    <label className="block text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-2">Daxili Qeydlər</label>
                    <textarea 
                      rows={8} 
                      value={contactNote}
                      onChange={(e) => setContactNote(e.target.value)}
                      placeholder="Müştəri ilə danışıqların əsas xülasəsini bura qeyd edə bilərsiniz..."
                      className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-600 text-xs font-medium outline-none transition-all resize-none font-sans"
                    />
                  </div>
                )}

                {activeContactTab === 'files' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-[#E4E4E0] pb-2 mb-3">
                      <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider">Əlavə Edilmiş Sənədlər</h4>
                      <button
                        type="button"
                        onClick={simulateFileUpload}
                        className="px-2.5 py-1.5 rounded-lg bg-black/[0.03] hover:bg-black/[0.05] border border-black/5 hover:border-mor/30 text-slate-900 text-[10px] font-bold transition-all cursor-pointer"
                      >
                        📎 Sənəd Yüklə
                      </button>
                    </div>

                    <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                      {!selectedContact.files || selectedContact.files.length === 0 ? (
                        <span className="text-slate-600 text-xs font-medium block text-center py-6">Bu kontakt üçün sənəd əlavə edilməyib.</span>
                      ) : (
                        selectedContact.files.map((file, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-white/20 border border-black/5 flex items-center justify-between text-xs hover:border-slate-200 transition-all">
                            <div className="flex items-center gap-2">
                              <FileText size={16} className="text-slate-600 shrink-0" />
                              <div>
                                <span className="text-slate-700 font-bold block truncate max-w-[200px]" title={file.name}>{file.name}</span>
                                <span className="text-[10px] text-slate-600">{file.size} // {file.date}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => triggerToast(`"${file.name}" yüklənilməsi simulyasiya edildi.`)}
                              className="text-mor hover:underline font-bold text-[10px]"
                            >
                              Yüklə
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {activeContactTab === 'deals' && (
                  <div className="space-y-3">
                    <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-2 border-b border-[#E4E4E0] pb-2">Əlaqəli Sövdələşmələr</h4>
                    {deals.filter(d => d.contactId === selectedContact.id).length === 0 ? (
                      <span className="text-slate-600 text-xs font-medium block text-center py-6">Bu kontakt üçün heç bir satış imkanı yoxdur.</span>
                    ) : (
                      deals.filter(d => d.contactId === selectedContact.id).map(d => (
                        <div key={d.id} className="p-3.5 rounded-xl bg-white/20 border border-black/5 flex items-center justify-between text-xs hover:border-slate-200 transition-all">
                          <div>
                            <p className="font-heading text-slate-900 font-bold">{d.title}</p>
                            <span className="text-slate-600 text-[10px] font-bold uppercase block mt-0.5">{d.stage}</span>
                          </div>
                          <span className="text-mor font-black text-sm">{d.value.toLocaleString()} AZN</span>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeContactTab === 'whatsapp' && (
                  <div className="space-y-4 flex flex-col h-[380px] font-sans">
                    <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider border-b border-[#E4E4E0] pb-2">WhatsApp Çat Tarixçəsi</h4>
                    
                    {/* Chat Messages container */}
                    <div className="flex-grow overflow-y-auto space-y-3 p-3 bg-white/30 rounded-2xl border border-black/5 flex flex-col custom-scrollbar">
                      {(() => {
                        const chatMessages = whatsappChats[selectedContact.id] || [];
                        if (chatMessages.length === 0) {
                          return <div className="text-center py-10 text-xs text-slate-600 font-semibold">WhatsApp söhbət tarixçəsi yoxdur. İlk mesajı yazın.</div>;
                        }
                        return chatMessages.map((msg) => {
                          const isContact = msg.sender === 'contact';
                          return (
                            <div 
                              key={msg.id} 
                              className={`flex flex-col max-w-[80%] ${
                                isContact ? 'self-start items-start' : 'self-end items-end ml-auto'
                              }`}
                            >
                              <div className={`p-3 rounded-2xl text-xs font-semibold ${
                                isContact 
                                  ? 'bg-emerald-50 text-emerald-100 border border-emerald-900/30 rounded-tl-none text-left' 
                                  : 'bg-mor/10 text-slate-800 border border-mor/20 rounded-tr-none text-right'
                              }`}>
                                {msg.text}
                              </div>
                              <span className="text-[8px] text-slate-600 mt-1 font-bold px-1">{msg.time}</span>
                            </div>
                          );
                        });
                      })()}
                    </div>
                    
                    {/* Text Input Footer */}
                    <form onSubmit={handleSendWhatsApp} className="flex gap-2 border-t border-[#E4E4E0] pt-3 mt-auto shrink-0">
                      <input 
                        type="text" 
                        placeholder="WhatsApp mesajı yazın..."
                        value={whatsappInput}
                        onChange={(e) => setWhatsappInput(e.target.value)}
                        className="flex-grow bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-emerald-600 p-2.5 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all font-sans"
                      />
                      <button 
                        type="submit"
                        className="px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md shadow-emerald-900/20"
                      >
                        Göndər
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons in Drawer footer */}
            <div className="border-t border-[#E4E4E0] pt-5 mt-8 flex justify-end gap-3 shrink-0">
              <Button onClick={() => setSelectedContact(null)} variant="glass" size="sm">Bağla</Button>
              <Button onClick={saveContactNote} variant="primary" size="sm">Yadda Saxla</Button>
            </div>
          </div>
        </div>
      )}

      {/* 2. DEAL DETAIL MODAL */}
      {selectedDeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E4E4E0] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative animate-scale-up max-h-[90vh] overflow-y-auto">
            <div>
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-5">
                <div>
                  <h3 className="text-slate-900 font-extrabold text-base sm:text-lg font-heading">Sövdələşmə Kartı</h3>
                  <span className="text-slate-600 text-[10px] font-bold block uppercase mt-0.5">ID: {selectedDeal.id}</span>
                </div>
                <button 
                  onClick={() => setSelectedDeal(null)} 
                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Bağla"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Tab Selector */}
              <div className="flex border-b border-[#E4E4E0] mb-6">
                {[
                  { key: 'overview', label: 'Məlumat' },
                  { key: 'timeline', label: 'Tarixçə' },
                  { key: 'notes', label: 'Qeydlər' },
                  { key: 'files', label: 'Fayllar' }
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveDealTab(t.key as any)}
                    className={`flex-1 pb-3 text-xs font-bold text-center border-b-2 transition-all cursor-pointer ${
                      activeDealTab === t.key
                        ? 'border-mor text-slate-900'
                        : 'border-transparent text-slate-600 hover:text-slate-600'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Deal Details Contents */}
              {activeDealTab === 'overview' && (
                <div className="space-y-5 text-xs sm:text-sm">
                  <div>
                    <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Satış İmkanının Adı</label>
                    <span className="text-slate-900 text-base font-extrabold">{selectedDeal.title}</span>
                  </div>

                  <div>
                    <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Müştəri Şirkət</label>
                    <span className="text-slate-700 font-bold flex items-center gap-1.5"><Building2 size={13} className="text-slate-600" /> {selectedDeal.company}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Dəyər (Məbləğ)</label>
                      <span className="text-mor text-base font-black flex items-center gap-1"><DollarSign size={13} className="text-mor" /> {selectedDeal.value.toLocaleString()} AZN</span>
                    </div>
                    <div>
                      <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Hədəf Tarix</label>
                      <span className="text-slate-600 font-bold flex items-center gap-1.5"><Calendar size={13} className="text-slate-600" /> {selectedDeal.closeDate}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Ehtimal faizi</label>
                      <span className="text-[#0E9384] font-black">{selectedDeal.probability}%</span>
                    </div>
                    <div>
                      <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Gedişat müddəti</label>
                      <span className="text-slate-600 font-bold">{selectedDeal.daysInStage} gün</span>
                    </div>
                  </div>

                  {/* Rep Owner Details */}
                  <div>
                    <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-2">Satış Rəhbəri (Owner)</label>
                    <div className="flex items-center gap-2">
                      <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-[9px] font-black ${
                        reps.find(r => r.id === selectedDeal.repId)?.colorClass
                      }`}>
                        {reps.find(r => r.id === selectedDeal.repId)?.initials}
                      </span>
                      <span className="text-slate-600 font-bold">{reps.find(r => r.id === selectedDeal.repId)?.name}</span>
                    </div>
                  </div>

                  {/* Contract status, Payment received, Invoice status control group */}
                  <div className="bg-[#FAFAF8] border border-black/5 p-4 rounded-2xl space-y-3.5 mt-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#64646C] font-bold">Müqavilə İmzalanıb:</span>
                      <button
                        type="button"
                        onClick={() => {
                          if (currentRole === 'support' || currentRole === 'designer') {
                            triggerToast('⚠️ Sövdələşmə kartı bu rol üçün oxunaqlı (read-only) rejimdədir!');
                            return;
                          }
                          const updatedVal = !selectedDeal.contractSigned;
                          setDeals(prev => prev.map(d => d.id === selectedDeal.id ? { ...d, contractSigned: updatedVal } : d));
                          setSelectedDeal(prev => prev ? { ...prev, contractSigned: updatedVal } : null);
                          triggerToast(`Müqavilə statusu yeniləndi.`);
                        }}
                        className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                          selectedDeal.contractSigned 
                            ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' 
                            : 'bg-red-500/10 text-red-600 border border-red-500/20'
                        }`}
                      >
                        {selectedDeal.contractSigned ? '✓ İmzalanıb' : '✗ İmzalanmayıb'}
                      </button>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#64646C] font-bold">İlkin Ödəniş Alınıb:</span>
                      <button
                        type="button"
                        onClick={() => {
                          if (currentRole === 'support' || currentRole === 'designer') {
                            triggerToast('⚠️ Sövdələşmə kartı bu rol üçün oxunaqlı (read-only) rejimdədir!');
                            return;
                          }
                          if (currentRole === 'rep') {
                            triggerToast('⚠️ Ödəniş statusunu yalnız Mühasib və ya CEO dəyişə bilər!');
                            return;
                          }
                          const updatedVal = !selectedDeal.paymentReceived;
                          setDeals(prev => prev.map(d => d.id === selectedDeal.id ? { ...d, paymentReceived: updatedVal } : d));
                          setSelectedDeal(prev => prev ? { ...prev, paymentReceived: updatedVal } : null);
                          triggerToast(`Ödəniş statusu yeniləndi.`);
                        }}
                        className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                          selectedDeal.paymentReceived 
                            ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                        }`}
                      >
                        {selectedDeal.paymentReceived ? '✓ Qəbul Edilib' : '⏳ Gözlənilir'}
                      </button>
                    </div>

                    <div className="flex justify-between items-center text-xs pt-1.5 border-t border-black/5">
                      <span className="text-[#64646C] font-bold">Hesab-Faktura (Invoice):</span>
                      {selectedDeal.invoiceAttached ? (() => {
                        const inv = invoices.find(i => i.dealId === selectedDeal.id);
                        return (
                          <button
                            type="button"
                            onClick={() => {
                              if (inv) {
                                setSelectedInvoice(inv);
                              } else {
                                triggerToast('Əlaqədar faktura tapılmadı.');
                              }
                            }}
                            className="text-[#0E9384] hover:text-[#0E9384]/80 font-black text-[10px] uppercase tracking-wider border-b border-[#0E9384] border-dashed hover:border-solid cursor-pointer"
                          >
                            #{selectedDeal.invoiceId || 'Faktura'} ({inv?.status === 'Paid' ? 'Ödənilib' : 'Gözləyir'})
                          </button>
                        );
                      })() : (
                        <button
                          type="button"
                          onClick={() => {
                            if (currentRole === 'support' || currentRole === 'designer') {
                              triggerToast('⚠️ Sövdələşmə kartı bu rol üçün oxunaqlı (read-only) rejimdədir!');
                              return;
                            }
                            setInvoiceDealId(selectedDeal.id);
                            setIsCreateInvoiceOpen(true);
                          }}
                          className="px-3 py-1 bg-[#5B2EE5]/15 hover:bg-[#5B2EE5]/25 text-[#5B2EE5] border border-[#5B2EE5]/20 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                        >
                          + Faktura Yarat
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Change Stage Button Options */}
                  <div className="border-t border-[#E4E4E0] pt-4">
                    <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-3">Sifariş Mərhələsini Dəyişin</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { key: 'new', label: 'Yeni' },
                        { key: 'qualified', label: 'Kvalifikasiya' },
                        { key: 'proposal', label: 'Təklif' },
                        { key: 'negotiation', label: 'Danışıqlar' },
                        { key: 'won', label: 'Qazanıldı' },
                        { key: 'lost', label: 'İtirilən' }
                      ].map(st => (
                        <button
                          key={st.key}
                          type="button"
                          onClick={() => {
                            changeDealStage(selectedDeal.id, st.key as any);
                            setSelectedDeal(null);
                          }}
                          className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-bold uppercase tracking-wide transition-all cursor-pointer ${
                            selectedDeal.stage === st.key 
                              ? 'bg-mor text-white border-mor shadow-md shadow-mor/20' 
                              : 'bg-black/[0.03] border-black/5 hover:border-slate-200 text-slate-500 hover:text-white'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeDealTab === 'timeline' && (
                <div className="space-y-4">
                  <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-2 border-b border-[#E4E4E0] pb-2">Əməliyyat Logu</h4>
                  <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
                    {timelineEvents.filter(e => e.dealId === selectedDeal.id).length === 0 ? (
                      <span className="text-slate-600 text-xs font-medium block text-center py-6">Bu sövdələşmə üzrə qeyd yoxdur.</span>
                    ) : (
                      timelineEvents.filter(e => e.dealId === selectedDeal.id).map(e => (
                        <div key={e.id} className="flex gap-3 text-xs leading-relaxed items-start border-b border-[#E4E4E0]/30 pb-3 last:border-b-0">
                          <span className="text-sm shrink-0 w-6 h-6 rounded-full bg-black/[0.03] border border-black/5 flex items-center justify-center select-none">
                            {e.type === 'stage_change' && '🔄'}
                            {e.type === 'comment' && '💬'}
                            {e.type === 'note' && '📝'}
                            {e.type === 'email' && '✉'}
                          </span>
                          <div className="flex-grow">
                            <p className="font-heading text-slate-900 font-extrabold">{e.title}</p>
                            <p className="text-slate-500 font-light mt-0.5">{e.description}</p>
                            <div className="flex gap-2 text-[9px] text-slate-600 mt-1 font-bold">
                              <span>{e.actor}</span>
                              <span>•</span>
                              <span>{e.date} {e.time}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Comment Input */}
                  <div className="border-t border-[#E4E4E0] pt-3 mt-3">
                    <label className="block text-slate-900 font-extrabold text-[10px] uppercase tracking-wider mb-1.5">Şərh əlavə edin</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Satış komandası üçün rəy yazın..."
                        value={newCommentText}
                        onChange={(e) => setNewCommentText(e.target.value)}
                        className="flex-grow bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-2 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all font-sans"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddComment(undefined, selectedDeal.id)}
                        className="px-3.5 bg-mor hover:bg-mor-hover text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        Yaz
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeDealTab === 'notes' && (
                <div className="space-y-4">
                  <label className="block text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-2">Qeydlər</label>
                  <textarea 
                    rows={6} 
                    value={contactNote}
                    onChange={(e) => setContactNote(e.target.value)}
                    placeholder="Sövdələşmə və texniki razılaşmalar barədə qeyd yazın..."
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-600 text-xs font-medium outline-none transition-all resize-none font-sans"
                  />
                </div>
              )}

              {activeDealTab === 'files' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-[#E4E4E0] pb-2 mb-3">
                    <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider">Əlavə Edilmiş Sənədlər</h4>
                    <button
                      type="button"
                      onClick={simulateDealFileUpload}
                      className="px-2.5 py-1.5 rounded-lg bg-black/[0.03] hover:bg-black/[0.05] border border-black/5 hover:border-mor/30 text-slate-900 text-[10px] font-bold transition-all cursor-pointer"
                    >
                      📎 Sənəd Yüklə
                    </button>
                  </div>

                  <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                    {!selectedDeal.files || selectedDeal.files.length === 0 ? (
                      <span className="text-slate-600 text-xs font-medium block text-center py-6">Bu sövdələşmə üçün sənəd yoxdur.</span>
                    ) : (
                      selectedDeal.files.map((file, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-white/20 border border-black/5 flex items-center justify-between text-xs hover:border-slate-200 transition-all">
                          <div className="flex items-center gap-2">
                            <FileText size={16} className="text-slate-600 shrink-0" />
                            <div>
                              <span className="text-slate-700 font-bold block truncate max-w-[200px]" title={file.name}>{file.name}</span>
                              <span className="text-[10px] text-slate-600">{file.size} // {file.date}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => triggerToast(`"${file.name}" sənədi yükləndi.`)}
                            className="text-mor hover:underline font-bold text-[10px]"
                          >
                            Yüklə
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions Footer */}
            <div className="border-t border-[#E4E4E0] pt-4 mt-6 flex justify-end gap-3 shrink-0">
              <Button onClick={() => setSelectedDeal(null)} variant="glass" size="sm">Bağla</Button>
            </div>
          </div>
        </div>
      )}

      {/* INVOICE CREATION MODAL */}
      {isCreateInvoiceOpen && invoiceDealId && (() => {
        const deal = deals.find(d => d.id === invoiceDealId);
        const contact = contacts.find(c => c.id === deal?.contactId);
        if (!deal) return null;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
            <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E4E4E0] rounded-3xl p-6 shadow-2xl relative animate-scale-up">
              <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-4">
                <h3 className="text-slate-900 font-extrabold text-base sm:text-lg font-heading">Faktura Yarat</h3>
                <button 
                  type="button" 
                  onClick={() => setIsCreateInvoiceOpen(false)} 
                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Müştəri / Şirkət</label>
                  <div className="text-slate-900 font-bold">{contact?.name || 'Məlum deyil'}</div>
                  <div className="text-slate-600 font-semibold">{deal.company}</div>
                </div>

                <div>
                  <label className="block text-[#64646C] text-[10px] font-bold uppercase tracking-wider mb-1">Satış İmkanı / Dəyər</label>
                  <div className="text-slate-600 font-bold">{deal.title}</div>
                  <div className="text-mor font-black">{deal.value.toLocaleString()} AZN</div>
                </div>

                <div className="bg-white/20 p-4 rounded-xl border border-black/5 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-medium">ƏDV Dərəcəsi:</span>
                    <span className="text-slate-900 font-bold">18% (Standart)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-medium">Toplam Hesab:</span>
                    <span className="text-slate-900 font-black">{(deal.value * 1.18).toLocaleString()} AZN (ƏDV daxil)</span>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <Button onClick={() => setIsCreateInvoiceOpen(false)} variant="glass" size="sm">Ləğv Et</Button>
                  <Button 
                    onClick={() => {
                      const invId = `INV-2026-${100 + invoices.length + 1}`;
                      const newInvoice: Invoice = {
                        id: invId,
                        dealId: deal.id,
                        contactName: contact?.name || 'Məlum deyil',
                        company: deal.company,
                        dealTitle: deal.title,
                        amount: deal.value * 1.18,
                        issueDate: new Date().toISOString().split('T')[0],
                        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 10 days due
                        status: 'Pending',
                        taxRate: 18,
                        items: [
                          { description: `${deal.title} üzrə xidmət haqqı`, qty: 1, price: deal.value }
                        ]
                      };

                      setInvoices(prev => [newInvoice, ...prev]);
                      
                      // Mark deal as invoice attached
                      setDeals(prev => prev.map(d => d.id === deal.id ? { ...d, invoiceAttached: true, invoiceId: invId } : d));
                      
                      setIsCreateInvoiceOpen(false);
                      triggerToast(`"${invId}" nömrəli hesab-faktura uğurla yaradıldı!`);
                    }} 
                    variant="primary" 
                    size="sm"
                  >
                    Faktura Yaradılmasını Təsdiqlə
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* PRINTABLE INVOICE DETAIL SHEET MODAL */}
      {selectedInvoice && (() => {
        const subtotal = selectedInvoice.items.reduce((sum, i) => sum + (i.price * i.qty), 0);
        const vatAmount = subtotal * (selectedInvoice.taxRate / 100);
        const total = subtotal + vatAmount;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in font-sans">
            <div className="w-full max-w-2xl bg-[#121214] border border-slate-300 rounded-3xl p-8 flex flex-col justify-between shadow-2xl max-h-[90vh] overflow-y-auto text-slate-300 animate-scale-up">
              
              {/* Modal header with controls */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-300 mb-6 shrink-0">
                <span className="text-slate-600 font-extrabold text-xs uppercase tracking-wider">Faktura Önizləmə</span>
                <div className="flex items-center gap-2">
                  <button 
                    type="button"
                    onClick={() => {
                      triggerToast('Çap rejimi aktivləşdirildi...');
                      window.print();
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold text-slate-400 cursor-pointer transition-all shadow-sm"
                  >
                    🖨️ Çap Et (Print)
                  </button>
                  <button 
                    type="button"
                    onClick={() => setSelectedInvoice(null)} 
                    className="w-7 h-7 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Printable Area with Light Style */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8 shadow-inner flex-grow overflow-y-auto">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-200 font-heading">VOT AGENCY</h1>
                    <span className="text-[10px] text-slate-600 font-bold block mt-1">Bakı, Azərbaycan</span>
                  </div>
                  <div className="text-right">
                    <h2 className="text-base sm:text-lg font-black text-slate-200 font-heading">FAKTURA</h2>
                    <span className="text-xs font-bold text-slate-500 block mt-1"># {selectedInvoice.id}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 font-extrabold uppercase text-[9px] block">Kimə göndərilib (Client):</span>
                    <strong className="text-slate-300 text-sm block mt-1">{selectedInvoice.contactName}</strong>
                    <span className="text-slate-500 font-medium">{selectedInvoice.company}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 font-extrabold uppercase text-[9px] block">Faktura Tarixləri:</span>
                    <span className="text-slate-400 font-bold block mt-1">Verilmə: {selectedInvoice.issueDate}</span>
                    <span className="text-red-600 font-bold block">Son Tarix: {selectedInvoice.dueDate}</span>
                  </div>
                </div>

                {/* Items list table */}
                <table className="w-full text-left border-collapse text-xs mt-4">
                  <thead>
                    <tr className="border-b border-slate-300 bg-slate-50 text-slate-500 font-bold">
                      <th className="p-3">Təsvir (Item)</th>
                      <th className="p-3 text-center">Miqdar (Qty)</th>
                      <th className="p-3 text-right">Qiymət (Unit)</th>
                      <th className="p-3 text-right pr-4">Cəm (Subtotal)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items.map((item, idx) => (
                      <tr key={idx} className="border-b border-slate-200 text-slate-400 font-medium">
                        <td className="p-3 font-semibold text-slate-300">{item.description}</td>
                        <td className="p-3 text-center">{item.qty}</td>
                        <td className="p-3 text-right">{item.price.toLocaleString()} AZN</td>
                        <td className="p-3 text-right pr-4 font-bold">{(item.price * item.qty).toLocaleString()} AZN</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Totals computation */}
                <div className="flex justify-end pt-4">
                  <div className="w-64 space-y-2.5 text-xs text-slate-500">
                    <div className="flex justify-between items-center">
                      <span>Cəm (Subtotal):</span>
                      <span className="text-slate-300 font-bold">{subtotal.toLocaleString()} AZN</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>ƏDV (VAT 18%):</span>
                      <span className="text-slate-300 font-bold">{vatAmount.toLocaleString()} AZN</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-300 pt-2 text-sm text-slate-200 font-black">
                      <span>Toplam Cəm (Total Due):</span>
                      <span>{total.toLocaleString()} AZN</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Toggle status control (Only CEO / Accountant) */}
              <div className="border-t border-slate-300 pt-4 mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 text-xs">
                <div>
                  <span className="text-slate-600 font-bold">Faktura Statusu: </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                    selectedInvoice.status === 'Paid' 
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                      : 'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}>
                    {selectedInvoice.status === 'Paid' ? 'Ödənilib' : 'Gözləyir'}
                  </span>
                </div>

                <div className="flex gap-2 w-full sm:w-auto justify-end">
                  {selectedInvoice.status !== 'Paid' && (currentRole === 'ceo' || currentRole === 'accountant') && (
                    <button
                      type="button"
                      onClick={() => {
                        // Rule 4: Paid transition requires Won stage
                        if (businessRules.find(r => r.id === 'rule_invoice_close')?.active) {
                          const deal = deals.find(d => d.id === selectedInvoice.dealId);
                          if (deal && deal.stage !== 'won') {
                            triggerToast('⚠️ Qayda Aktivdir: Əlaqədar layihə "Won" statusunda olmayanadək fakturanı ödənildi etmək olmaz!');
                            return;
                          }
                        }

                        setInvoices(prev => prev.map(i => i.id === selectedInvoice.id ? { ...i, status: 'Paid' } : i));
                        setDeals(prev => prev.map(d => d.id === selectedInvoice.dealId ? { ...d, paymentReceived: true } : d));
                        setSelectedInvoice({ ...selectedInvoice, status: 'Paid' });
                        triggerToast('Faktura ödənilmiş kimi işarələndi.');
                      }}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wide cursor-pointer transition-all shadow-sm shadow-emerald-700/20"
                    >
                      Ödənişi Qəbul Et (Mark Paid)
                    </button>
                  )}
                  <button 
                    type="button"
                    onClick={() => setSelectedInvoice(null)} 
                    className="px-4 py-2 bg-slate-300 hover:bg-slate-400 text-slate-400 rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
                  >
                    Bağla
                  </button>
                </div>
              </div>

            </div>
          </div>
        );
      })()}

      {/* 3. ADD NEW CONTACT MODAL FORM */}
      {isAddContactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleAddContact}
            className="w-full max-w-md bg-[#FFFFFF] border border-[#E4E4E0] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative animate-scale-up"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-4">
                <h3 className="text-slate-900 font-extrabold text-base sm:text-lg font-heading">Yeni Kontakt Əlavə Et</h3>
                <button 
                  type="button" 
                  onClick={() => setIsAddContactOpen(false)} 
                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Bağla"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Müştərinin Adı Soyadı *</label>
                  <input 
                    type="text" 
                    placeholder="Məs. Fərid Alıyev"
                    required
                    value={newContactName}
                    onChange={(e) => setNewContactName(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Şirkət Adı *</label>
                  <input 
                    type="text" 
                    placeholder="Məs. Monc Retail"
                    required
                    value={newContactCompany}
                    onChange={(e) => setNewContactCompany(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">E-poçt Ünvanı</label>
                  <input 
                    type="email" 
                    placeholder="Məs. info@monc.az"
                    value={newContactEmail}
                    onChange={(e) => setNewContactEmail(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Telefon Nömrəsi</label>
                  <input 
                    type="text" 
                    placeholder="Məs. 050 123 45 67"
                    value={newContactPhone}
                    onChange={(e) => setNewContactPhone(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Lead Mənbəyi</label>
                    <select 
                      value={newContactSource}
                      onChange={(e) => setNewContactSource(e.target.value as any)}
                      className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
                    >
                      <option value="Vebsayt">Vebsayt</option>
                      <option value="Referal">Referal</option>
                      <option value="Sosial Media">Sosial Media</option>
                      <option value="Soyuq Zəng">Soyuq Zəng</option>
                      <option value="Tədbir">Tədbir</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Məsul Rep</label>
                    <select 
                      value={newContactRep}
                      onChange={(e) => setNewContactRep(e.target.value)}
                      className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
                    >
                      {reps.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4E4E0] pt-4 mt-6 flex justify-end gap-3 shrink-0">
              <Button type="button" onClick={() => setIsAddContactOpen(false)} variant="glass" size="sm">Ləğv Et</Button>
              <Button type="submit" variant="primary" size="sm">Kontaktı Yarat</Button>
            </div>
          </form>
        </div>
      )}

      {/* 4. ADD NEW Opportunity/Deal MODAL FORM */}
      {isAddDealOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleAddDeal}
            className="w-full max-w-md bg-[#FFFFFF] border border-[#E4E4E0] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative animate-scale-up"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-4">
                <h3 className="text-slate-900 font-extrabold text-base sm:text-lg font-heading">Yeni Sövdələşmə Əlavə Et</h3>
                <button 
                  type="button" 
                  onClick={() => setIsAddDealOpen(false)} 
                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Bağla"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Fürsət / Sövdələşmə Başlığı *</label>
                  <input 
                    type="text" 
                    placeholder="Məs. ERP İnteqrasiyası Layihəsi"
                    required
                    value={newDealTitle}
                    onChange={(e) => setNewDealTitle(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Məbləğ (AZN) *</label>
                  <input 
                    type="text" 
                    placeholder="Məs. 15,000"
                    required
                    value={newDealValue}
                    onChange={(e) => setNewDealValue(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Əlaqəli Müştəri Kontaktı</label>
                  <select 
                    value={newDealContact}
                    onChange={(e) => setNewDealContact(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
                  >
                    {contacts.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Məsul Satış Repi</label>
                  <select 
                    value={newDealRep}
                    onChange={(e) => setNewDealRep(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
                  >
                    {reps.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4E4E0] pt-4 mt-6 flex justify-end gap-3 shrink-0">
              <Button type="button" onClick={() => setIsAddDealOpen(false)} variant="glass" size="sm">Ləğv Et</Button>
              <Button type="submit" variant="primary" size="sm">Fürsəti Yarat</Button>
            </div>
          </form>
        </div>
      )}

      {/* 5. LOG NEW ACTIVITY MODAL FORM */}
      {isAddActivityOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleAddActivity}
            className="w-full max-w-md bg-[#FFFFFF] border border-[#E4E4E0] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative animate-scale-up"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-4">
                <h3 className="text-slate-900 font-extrabold text-base sm:text-lg font-heading">Yeni Tapşırıq / Fəaliyyət Logu</h3>
                <button 
                  type="button" 
                  onClick={() => setIsAddActivityOpen(false)} 
                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Bağla"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Fəaliyyət Tipi</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { key: 'call', label: 'Zəng', icon: '📞' },
                      { key: 'meeting', label: 'Görüş', icon: '🤝' },
                      { key: 'email', label: 'E-poçt', icon: '✉' },
                      { key: 'task', label: 'Tapşırıq', icon: '✏' }
                    ].map(t => (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => setNewActType(t.key as any)}
                        className={`py-2 rounded-lg border text-[10px] font-bold uppercase tracking-wide cursor-pointer transition-all ${
                          newActType === t.key 
                            ? 'bg-mor text-white border-mor shadow-md shadow-mor/20' 
                            : 'bg-black/[0.03] border-black/5 hover:border-slate-200 text-slate-500'
                        }`}
                      >
                        {t.icon} {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Fəaliyyət Başlığı *</label>
                  <input 
                    type="text" 
                    placeholder="Məs. Qiymətləndirmə təklifini göndər"
                    required
                    value={newActTitle}
                    onChange={(e) => setNewActTitle(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Əlaqəli Müştəri Kontaktı</label>
                  <select 
                    value={newActContact}
                    onChange={(e) => setNewActContact(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
                  >
                    {contacts.map(c => (
                      <option key={c.id} value={c.name}>{c.name} ({c.company})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Tarix *</label>
                    <input 
                      type="date" 
                      required
                      value={newActDate}
                      onChange={(e) => setNewActDate(e.target.value)}
                      className="w-full bg-[#F4F1EA] border border-[#E4E4E0] p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Saat</label>
                    <input 
                      type="time" 
                      value={newActTime}
                      onChange={(e) => setNewActTime(e.target.value)}
                      className="w-full bg-[#F4F1EA] border border-[#E4E4E0] p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Məsul Rep</label>
                    <select 
                      value={newActRep}
                      onChange={(e) => setNewActRep(e.target.value)}
                      className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer font-sans"
                    >
                      {repsList.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Prioritet</label>
                    <select 
                      value={newActPriority}
                      onChange={(e) => setNewActPriority(e.target.value as any)}
                      className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer font-sans"
                    >
                      <option value="low">Aşağı (Low)</option>
                      <option value="medium">Orta (Medium)</option>
                      <option value="high">Yüksək (High)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Əlavə Təsvir / Qeydlər</label>
                  <textarea 
                    rows={3} 
                    placeholder="Məs. Müqavilə detalları razılaşdırıldı..."
                    value={newActDesc}
                    onChange={(e) => setNewActDesc(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4E4E0] pt-4 mt-6 flex justify-end gap-3 shrink-0">
              <Button type="button" onClick={() => setIsAddActivityOpen(false)} variant="glass" size="sm">Ləğv Et</Button>
              <Button type="submit" variant="primary" size="sm">Planlaşdır</Button>
            </div>
          </form>
        </div>
      )}

      {/* 6. EMAIL COMPOSITION MODAL SIMULATOR */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleSendEmailSim}
            className="w-full max-w-md bg-[#FFFFFF] border border-[#E4E4E0] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative animate-scale-up"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-4 mb-4">
                <h3 className="text-slate-900 font-extrabold text-base sm:text-lg font-heading">E-poçt Yaz (Simulyator)</h3>
                <button 
                  type="button" 
                  onClick={() => setIsEmailModalOpen(false)} 
                  className="w-7 h-7 rounded-lg bg-black/[0.03] border border-black/5 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Bağla"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Kimə</label>
                  <input 
                    type="email" 
                    readOnly
                    value={emailTarget}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] p-3 rounded-xl text-slate-500 text-xs font-semibold outline-none cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Şablon Seçin</label>
                  <select 
                    value={selectedTemplate}
                    onChange={(e) => {
                      const linkedCont = contacts.find(c => c.id === emailContactId);
                      handleTemplateChange(e.target.value, linkedCont ? linkedCont.name : 'Müştəri');
                    }}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all cursor-pointer font-sans"
                  >
                    <option value="">Şablon yoxdur (Boş məktub)</option>
                    <option value="demo">Demo görüş sonrası</option>
                    <option value="proposal">Kommersiya təklifi</option>
                    <option value="reengage">Yenidən əlaqə</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Mövzu *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Mövzu başlığı..."
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all font-sans"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Məktub Mətni *</label>
                  <textarea 
                    rows={6} 
                    required
                    placeholder="Məktubun mətni..."
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    className="w-full bg-[#F4F1EA] border border-[#E4E4E0] hover:border-slate-200 focus:border-mor p-3 rounded-xl text-slate-900 text-xs font-semibold outline-none transition-all resize-none font-sans"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4E4E0] pt-4 mt-6 flex justify-end gap-3 shrink-0">
              <Button type="button" onClick={() => setIsEmailModalOpen(false)} variant="glass" size="sm">Ləğv Et</Button>
              <Button type="submit" variant="primary" size="sm">Göndər</Button>
            </div>
          </form>
        </div>
      )}

      {/* ─── GUIDED PRODUCT TOUR ─── */}
      <CRMProductTour
        currentView={currentView}
        setCurrentView={(view: string) => setCurrentView(view as any)}
        onComplete={() => setTourCompleted(true)}
        autoStart={!tourCompleted}
      />

    </div>
  );
}
