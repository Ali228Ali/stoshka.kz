export type Lang = 'ru' | 'kz'
export type Localized = Record<Lang, string>

export const company = {
  name: 'Stoshka.kz',
  tagline: 'AUTO ALMATY',
  url: 'https://stoshka.kz',
  address: {
    ru: 'г. Алматы, ул. Уалиханова, 33/2',
    kz: 'Алматы қ., Уалиханов к-сі, 33/2',
  } satisfies Localized,
  addressShort: {
    ru: 'Уалиханова, 33/2',
    kz: 'Уалиханов, 33/2',
  } satisfies Localized,
  phones: {
    main: { display: '+7 700 333 03 10', tel: '+77003330310' },
    reserve: { display: '+7 747 114 35 99', tel: '+77471143599' },
  },
  whatsapp: 'https://wa.me/77003330310',
  instagram: {
    url: 'https://www.instagram.com/stoshka.kz/',
    handle: '@stoshka.kz',
    followers: '5 000+',
    posts: '160+',
  },
  twoGis: 'https://2gis.kz/almaty/geo/70000001080216213',
  hours: {
    utcOffset: 5,
    open: 9,
    close: 17,
    weekdays: [1, 2, 3, 4, 5],
  },
} as const

export const hoursLabel = `${String(company.hours.open).padStart(2, '0')}:00–${company.hours.close}:00`

/**
 * Owner switch. While `false`, every price renders as "Уточняется при осмотре"
 * and the estimate shows no total. Set to `true` only after the owner approves
 * the draft `priceFrom` values below.
 */
export const pricing = { showPrices: false } as const

export function whatsappUrl(text?: string) {
  return text ? `${company.whatsapp}?text=${encodeURIComponent(text)}` : company.whatsapp
}

export type CategoryId = 'engine' | 'chassis' | 'electric' | 'fuel' | 'maintenance' | 'extras'

export const categories: { id: CategoryId; name: Localized }[] = [
  { id: 'engine', name: { ru: 'Двигатель и АКП', kz: 'Қозғалтқыш және АКП' } },
  { id: 'chassis', name: { ru: 'Ходовая и шины', kz: 'Жүріс бөлігі және шиналар' } },
  { id: 'electric', name: { ru: 'Электрика и диагностика', kz: 'Электрика және диагностика' } },
  { id: 'fuel', name: { ru: 'Топливная система', kz: 'Отын жүйесі' } },
  { id: 'maintenance', name: { ru: 'ТО и запчасти', kz: 'ТҚ және бөлшектер' } },
  { id: 'extras', name: { ru: 'Дооснащение', kz: 'Қосымша жабдықтау' } },
]

export type Service = {
  id: string
  category: CategoryId
  name: Localized
  description: Localized
  /** Indicative starting price in tenge. `null` = priced on request. */
  priceFrom: number | null
  duration: Localized
  /** `null` = warranty terms are agreed at vehicle intake. */
  warranty: Localized | null
}

// Owner-editable. `priceFrom` values are DRAFTS, not agreed with the owner; hidden while `pricing.showPrices` is false.
export const services: Service[] = [
  {
    id: 'diagnostics',
    category: 'electric',
    name: { ru: 'Компьютерная диагностика', kz: 'Компьютерлік диагностика' },
    description: {
      ru: 'Сканер, чтение ошибок, проверка датчиков и живых параметров.',
      kz: 'Сканер, қателерді оқу, датчиктер мен параметрлерді тексеру.',
    },
    priceFrom: 5000,
    duration: { ru: '30–60 мин', kz: '30–60 мин' },
    warranty: null,
  },
  {
    id: 'electrician',
    category: 'electric',
    name: { ru: 'Автоэлектрик полного цикла', kz: 'Толық циклді автоэлектрик' },
    description: {
      ru: 'Проводка, генератор, стартер, свет, поиск утечек тока.',
      kz: 'Сымдар, генератор, стартер, жарық, ток ағуын іздеу.',
    },
    priceFrom: 5000,
    duration: { ru: 'По итогам диагностики', kz: 'Диагностика нәтижесі бойынша' },
    warranty: null,
  },
  {
    id: 'engine-repair',
    category: 'engine',
    name: { ru: 'Мелкосрочный ремонт ДВС', kz: 'ІЖҚ-ны жедел жөндеу' },
    description: {
      ru: 'Течи, прокладки, навесное, ремонт без полной разборки.',
      kz: 'Ағулар, төсемдер, аспалы жабдық, толық бөлшектеусіз жөндеу.',
    },
    priceFrom: 15000,
    duration: { ru: 'От 2 часов', kz: '2 сағаттан бастап' },
    warranty: null,
  },
  {
    id: 'gearbox',
    category: 'engine',
    name: { ru: 'Замена АКП', kz: 'АКП ауыстыру' },
    description: {
      ru: 'Замена автоматической коробки с подбором агрегата.',
      kz: 'Агрегатты іріктеп, автоматты қорапты ауыстыру.',
    },
    priceFrom: 40000,
    duration: { ru: 'От 1 дня', kz: '1 күннен бастап' },
    warranty: null,
  },
  {
    id: 'suspension',
    category: 'chassis',
    name: { ru: 'Ремонт ходовой и подвески', kz: 'Жүріс бөлігі мен аспаны жөндеу' },
    description: {
      ru: 'Рычаги, сайлентблоки, амортизаторы, ШРУСы, тормоза.',
      kz: 'Иінтіректер, сайлентблоктар, амортизаторлар, ШРУС, тежегіштер.',
    },
    priceFrom: 10000,
    duration: { ru: 'От 1 часа', kz: '1 сағаттан бастап' },
    warranty: null,
  },
  {
    id: 'tires',
    category: 'chassis',
    name: { ru: 'Шиномонтаж полного цикла', kz: 'Толық циклді шиномонтаж' },
    description: {
      ru: 'Снятие, монтаж, балансировка, сезонная переобувка.',
      kz: 'Шешу, орнату, теңгерімдеу, маусымдық ауыстыру.',
    },
    priceFrom: 8000,
    duration: { ru: '40–60 мин', kz: '40–60 мин' },
    warranty: null,
  },
  {
    id: 'fuel-system',
    category: 'fuel',
    name: { ru: 'Ремонт топливной системы', kz: 'Отын жүйесін жөндеу' },
    description: {
      ru: 'Насос, регулятор давления, топливные магистрали.',
      kz: 'Сорғы, қысым реттегіші, отын құбырлары.',
    },
    priceFrom: 15000,
    duration: { ru: 'От 2 часов', kz: '2 сағаттан бастап' },
    warranty: null,
  },
  {
    id: 'injectors',
    category: 'fuel',
    name: { ru: 'Чистка форсунок', kz: 'Форсункаларды тазалау' },
    description: {
      ru: 'Ультразвуковая чистка и проверка факела распыла.',
      kz: 'Ультрадыбыстық тазалау және шашырау алауын тексеру.',
    },
    priceFrom: 15000,
    duration: { ru: '2–3 часа', kz: '2–3 сағат' },
    warranty: null,
  },
  {
    id: 'maintenance',
    category: 'maintenance',
    name: { ru: 'Техническое обслуживание', kz: 'Техникалық қызмет көрсету' },
    description: {
      ru: 'Масла, фильтры, жидкости и регламентные работы.',
      kz: 'Майлар, сүзгілер, сұйықтықтар және регламенттік жұмыстар.',
    },
    priceFrom: 8000,
    duration: { ru: 'Около 1 часа', kz: 'Шамамен 1 сағат' },
    warranty: null,
  },
  {
    id: 'parts',
    category: 'maintenance',
    name: { ru: 'Автозапчасти под заказ', kz: 'Тапсырыспен автобөлшектер' },
    description: {
      ru: 'Подбор по VIN и заказ запчастей под ваш ремонт.',
      kz: 'VIN бойынша іріктеу және жөндеуге бөлшектерге тапсырыс.',
    },
    priceFrom: null,
    duration: { ru: 'Срок поставки уточняется', kz: 'Жеткізу мерзімі нақтыланады' },
    warranty: null,
  },
  {
    id: 'alarm',
    category: 'extras',
    name: { ru: 'Установка сигнализации', kz: 'Сигнализация орнату' },
    description: {
      ru: 'Подбор и установка охранных систем и автозапуска.',
      kz: 'Күзет жүйелері мен автоіске қосуды іріктеу және орнату.',
    },
    priceFrom: 25000,
    duration: { ru: '3–5 часов', kz: '3–5 сағат' },
    warranty: null,
  },
  {
    id: 'audio',
    category: 'extras',
    name: { ru: 'Установка музыки и автозвука', kz: 'Музыка мен автодыбыс орнату' },
    description: {
      ru: 'Магнитолы, акустика, усилители, сабвуферы.',
      kz: 'Магнитолалар, акустика, күшейткіштер, сабвуферлер.',
    },
    priceFrom: 15000,
    duration: { ru: 'От 2 часов', kz: '2 сағаттан бастап' },
    warranty: null,
  },
]

export const serviceById = new Map(services.map((s) => [s.id, s]))

// Owner-editable: replace with a real photo from the bay and set `isIllustration` to false.
export const workPhoto = {
  src: '/images/work-process.webp',
  width: 1400,
  height: 1050,
  isIllustration: true,
  alt: {
    ru: 'Мастер осматривает рычаг подвески и тормозной диск автомобиля на подъёмнике',
    kz: 'Шебер көтергіштегі көліктің аспа иінтірегі мен тежегіш дискісін тексеруде',
  } satisfies Localized,
}

export type CaseStudy = {
  id: string
  category: CategoryId
  car: string | null
  issue: Localized | null
  done: Localized | null
  term: Localized | null
  photo: { src: string; width: number; height: number; alt: Localized } | null
}

// Owner-editable: fill in real cases. Empty fields render as "being prepared".
export const cases: CaseStudy[] = [
  { id: 'case-1', category: 'electric', car: null, issue: null, done: null, term: null, photo: null },
  { id: 'case-2', category: 'chassis', car: null, issue: null, done: null, term: null, photo: null },
  { id: 'case-3', category: 'fuel', car: null, issue: null, done: null, term: null, photo: null },
]

export const marqueeBrands = [
  'Toyota',
  'Lexus',
  'Hyundai',
  'Kia',
  'Chevrolet',
  'Volkswagen',
  'Nissan',
  'Mitsubishi',
  'Mercedes-Benz',
  'BMW',
  'Audi',
  'Subaru',
]
