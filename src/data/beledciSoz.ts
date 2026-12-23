// Bələdçinin ingilis və rus dilində tanıdığı sözlər (sıra vot.ts-dəki siyahılarla eynidir)
type Soz = { saheler: string[][]; sistemler: string[][]; xidmetler: Record<string, string[]>; sual: string[][] }
export const SOZ: Record<'en' | 'ru', Soz> = {
 "en": {
  "saheler": [
   [
    "factory",
    "production",
    "industr",
    "manufactur"
   ],
   [
    "clinic",
    "laborator",
    "doctor",
    "hospital",
    "dentist"
   ],
   [
    "hotel",
    "guest house"
   ],
   [
    "restaurant",
    "cafe",
    "food"
   ],
   [
    "training",
    "course",
    "school",
    "student"
   ],
   [
    "city",
    "municipal"
   ]
  ],
  "sistemler": [
   [
    "crm",
    "customer base",
    "sales team"
   ],
   [
    "erp",
    "department"
   ],
   [
    "warehouse",
    "stock",
    "inventory"
   ],
   [
    "account",
    "income",
    "expense",
    "finance"
   ],
   [
    "booking",
    "queue",
    "appointment",
    "calendar"
   ],
   [
    "chatbot",
    "bot",
    "message",
    "whatsapp",
    "reply",
    "night"
   ],
   [
    "store",
    "shop",
    "sell online",
    "e-commerce"
   ],
   [
    "automat",
    "campaign",
    "remind"
   ],
   [
    "analytic",
    "report",
    "dashboard",
    "numbers"
   ],
   [
    "website",
    "landing",
    "web "
   ]
  ],
  "xidmetler": {
   "SMM": [
    "smm",
    "instagram",
    "tiktok",
    "social media"
   ],
   "Reels": [
    "reels",
    "shoot",
    "film",
    "video",
    "edit"
   ],
   "Reklam": [
    "ads",
    "advert",
    "target",
    "facebook"
   ],
   "SEO": [
    "seo",
    "google",
    "search"
   ],
   "Sayt": [
    "web development"
   ],
   "Tanıtım": [
    "promo",
    "animation",
    "commercial"
   ],
   "CRM": [
    "sales funnel"
   ],
   "AI": [
    "artificial intelligence",
    " ai "
   ]
  },
  "sual": [
   [
    "price",
    "cost",
    "how much",
    "package"
   ],
   [
    "how long",
    "how many days",
    "deadline",
    "when ready"
   ],
   [
    "address",
    "where",
    "phone",
    "number",
    "contact"
   ]
  ]
 },
 "ru": {
  "saheler": [
   [
    "завод",
    "фабрик",
    "производств",
    "промышл"
   ],
   [
    "клиник",
    "лаборатор",
    "врач",
    "больниц",
    "стоматолог"
   ],
   [
    "отел",
    "гостиниц",
    "гостев"
   ],
   [
    "ресторан",
    "кафе",
    "еда"
   ],
   [
    "учебн",
    "курс",
    "школ",
    "студент"
   ],
   [
    "город",
    "муниципал"
   ]
  ],
  "sistemler": [
   [
    "crm",
    "база клиент",
    "отдел продаж"
   ],
   [
    "erp",
    "отдел"
   ],
   [
    "склад",
    "остат",
    "товар "
   ],
   [
    "бухгалт",
    "доход",
    "расход",
    "финанс"
   ],
   [
    "брон",
    "запис",
    "очеред",
    "встреч"
   ],
   [
    "чат-бот",
    "чатбот",
    "бот",
    "сообщен",
    "отвеча",
    "whatsapp",
    "ноч"
   ],
   [
    "магазин",
    "продавать онлайн",
    "e-commerce"
   ],
   [
    "автоматиз",
    "кампани",
    "напомин"
   ],
   [
    "аналит",
    "отчет",
    "цифр",
    "дашборд"
   ],
   [
    "сайт",
    "лендинг",
    "веб"
   ]
  ],
  "xidmetler": {
   "SMM": [
    "smm",
    "instagram",
    "tiktok",
    "соцсет",
    "инстаграм"
   ],
   "Reels": [
    "reels",
    "съемк",
    "видео",
    "монтаж",
    "рилс"
   ],
   "Reklam": [
    "реклам",
    "таргет",
    "facebook"
   ],
   "SEO": [
    "seo",
    "google",
    "поиск",
    "гугл"
   ],
   "Sayt": [
    "создание сайт"
   ],
   "Tanıtım": [
    "промо",
    "анимац",
    "ролик"
   ],
   "CRM": [
    "воронк"
   ],
   "AI": [
    "искусствен",
    "нейросет",
    " ai ",
    " ии "
   ]
  },
  "sual": [
   [
    "цен",
    "стоит",
    "стоимост",
    "пакет"
   ],
   [
    "сколько времени",
    "срок",
    "сколько дней",
    "когда готов"
   ],
   [
    "адрес",
    "где ",
    "телефон",
    "номер",
    "контакт"
   ]
  ]
 }
}
