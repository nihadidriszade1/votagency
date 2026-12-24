// Yüngül siyahı: ana səhifə bütün xidmət və məsləhət mətnlərini yükləməsin deyə yalnız ünvanlar və adlar buradadır.
// Yeni səhifə əlavə edəndə bura da yazın: scripts/prerender.mjs uyğunsuzluq görsə, build dayanır.
export const XIDMET_YOLLARI = [
  'smm-xidmeti',
  'video-cekilis',
  'reklam-xidmeti',
  'seo-xidmeti',
  'veb-sayt-hazirlanmasi',
  'tanitim-videosu',
  'crm-sistemi',
  'ai-avtomatlasdirma',
  'erp-sistemi',
  'anbar-proqrami',
  'restoran-ucun-proqram',
  'klinika-ucun-crm',
  'otel-ucun-proqram',
  'tedris-merkezi-ucun-proqram',
  'zavod-ucun-erp',
  'reqemsal-agentlik',
  'qr-menyu',
  'onlayn-magaza-hazirlanmasi',
  'rezervasiya-sistemi',
  'muhasibatliq-proqrami',
]

export const REHBER_MENYU = [
  { slug: 'biznesi-reqemsallasdirmaq', ad: 'Biznesi rəqəmsallaşdırmaq' },
  { slug: 'crm-erp-anbar-ferqi', ad: 'CRM, ERP və anbar fərqi' },
  { slug: 'bakida-smm-agentliyi-nece-secilir', ad: 'SMM agentliyi seçmək' },
  { slug: 'biznese-crm-lazimdirmi', ad: 'Biznesə CRM lazımdırmı?' },
  { slug: 'whatsapp-instagram-catbot-nece-qurulur', ad: 'WhatsApp və Instagram çatbotu' },
  { slug: 'veb-sayt-qiymeti-neden-asilidir', ad: 'Veb-sayt qiyməti' },
  { slug: 'whatsapp-business-tetbiqi-yoxsa-api', ad: 'WhatsApp tətbiqi, yoxsa API?' },
  { slug: 'onlayn-magazaya-odenis-sistemi', ad: 'Onlayn ödəniş qoşmaq' },
  { slug: 'restoranda-qr-sifaris-ve-odenis', ad: 'Restoranda QR sifariş' },
  { slug: 'chatgpt-ve-google-ai-cavablarinda-cixmaq', ad: 'ChatGPT və Google AI-də çıxmaq' },
]

// Azərbaycanca səhifə → rusca qarşılığı (hreflang və dil düyməsi)
export const RU_CUT: Record<string, string> = {
  '/': '/ru',
  '/crm-sistemi': '/ru/crm-sistema',
  '/erp-sistemi': '/ru/erp-sistema',
  '/anbar-proqrami': '/ru/skladskoy-uchet',
  '/ai-avtomatlasdirma': '/ru/ai-chat-bot',
  '/qr-menyu': '/ru/qr-menu',
  '/veb-sayt-hazirlanmasi': '/ru/sozdanie-saytov',
  '/onlayn-magaza-hazirlanmasi': '/ru/internet-magazin',
  '/smm-xidmeti': '/ru/smm',
  '/reklam-xidmeti': '/ru/reklama',
  '/seo-xidmeti': '/ru/seo-prodvizhenie',
}

// Hər SMM paketinin ətraflı səhifəsi (data/paketSehifeleri.ts)
export const PAKET_YOLLARI = ['smm-paketi-mehelle', 'smm-paketi-prospekt', 'smm-paketi-seher', 'smm-paketi-paytaxt', 'sexsi-brend-paketi']

// "Bu nə deməkdir?" səhifələri (data/izahlar.ts)
export const IZAH_YOLLARI = ['loqo-ve-brend-dizayni', 'ui-ux-dizayn', 'kontent-plani', 'ai-zeng-cavablandirma', 'ferdi-ai-proqram', 'sistem-inteqrasiyasi', 'n8n-avtomatlasdirma', 'b2a-xidmeti']
