export const SKOOL_AFFILIATE_URL =
  'https://www.skool.com/oneperson/about?ref=daadda8aec2c4acdbd499f05cc538a3b';

export const CLUB_IMAGES = {
  heroBanner: '/assets/aistudio/Screenshot_2026-12-19_074926_48216188.png',
  classroomStart: '/assets/classroom/classroom_start_0pct.png',
  classroomAi: '/assets/classroom/classroom_ai_0pct.png',
  classroomSprint: '/assets/classroom/classroom_sprint_0pct.png',
} as const;

export interface ProofStat {
  emoji: string;
  value: string;
  label: string;
  detail: string;
}

export interface ClassroomScreenshot {
  id: string;
  number: string;
  emoji: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface ShiftRow {
  emoji: string;
  task: string;
  traditionalHours: number;
  systemHours: number;
  note: string;
}

export interface PricingTier {
  id: 'standard' | 'premium' | 'vip';
  emoji: string;
  name: string;
  subtitle: string;
  originalMonthlyPrice?: number;
  monthlyPrice: number;
  originalYearlyPrice?: number;
  yearlyTotal: number;
  discountPercent?: number;
  billingOnlyYearly?: boolean;
  recommended?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface AnnualComparisonRow {
  plan: string;
  monthlyEquivalent: string;
  yearlyCost: string;
  difference: string;
  highlight?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROOF_STATS: ProofStat[] = [
  {
    emoji: '📚',
    value: '8 модуль',
    label: 'Бүрэн хөтөлбөр',
    detail: 'Start Here-ээс Business Mastery хүртэл',
  },
  {
    emoji: '🎥',
    value: 'Даваа 20:30',
    label: 'Долоо хоногийн Live',
    detail: 'Шууд асуулт хариулт, бодит шийдэл',
  },
  {
    emoji: '🏆',
    value: '$100',
    label: '7 хоног бүрийн тэмцээн',
    detail: 'Үр дүнгээ тоогоор нотолж өрсөлдөнө',
  },
  {
    emoji: '⚡',
    value: '1 цаг / өдөр',
    label: 'Зарцуулах хугацаа',
    detail: 'Монгол хэлээр, copy-paste заавар',
  },
];

export const CLASSROOM_SCREENSHOTS: ClassroomScreenshot[] = [
  {
    id: 'start-group',
    number: '01',
    emoji: '🚀',
    title: 'START HERE · CONTENT CREATION · E-COMMERCE',
    subtitle:
      'Шинэ эхлэлээс эхлээд сошиал брэнд бүтээх, 2026 оны Монголын зах зээлд онлайн худалдаа хөгжүүлэх суурь модулиуд.',
    image: CLUB_IMAGES.classroomStart,
    alt: 'The One Person Club Skool доторх Start Here, Content Creation, E-Commerce модулиуд',
  },
  {
    id: 'ai-group',
    number: '02',
    emoji: '🤖',
    title: 'GENERATIVE AI · BUSINESS MASTERY · AGENTIC AI',
    subtitle:
      'Хиймэл ухаанаар контент бүтээх, ажлаа AI агентаар автоматжуулах болон жинхэнэ бизнес сэтгэлгээг эзэмших гол хичээлүүд.',
    image: CLUB_IMAGES.classroomAi,
    alt: 'The One Person Club Skool доторх Generative AI, Business Mastery, Agentic AI модулиуд',
  },
  {
    id: 'sprint-group',
    number: '03',
    emoji: '🔥',
    title: 'AFFILIATE PROGRAM 2.0 · 30 хоногийн Sprint',
    subtitle:
      'Бусдад туслаад орлого олох Affiliate хөтөлбөр болон өдөр бүр нэг алхмаар бизнесээ бүтээх 30 хоногийн хэрэгжүүлэлтийн хөтөлбөр.',
    image: CLUB_IMAGES.classroomSprint,
    alt: 'The One Person Club Skool доторх Affiliate Program 2.0 болон 30 хоногийн Sprint модулиуд',
  },
];

export const SHIFT_ROWS: ShiftRow[] = [
  {
    emoji: '🎬',
    task: 'Контент санаа, зохиол, эвлүүлэг',
    traditionalHours: 14,
    systemHours: 3.5,
    note: 'Долоо хоногийн багц скрипт ба загварууд',
  },
  {
    emoji: '💬',
    task: 'Чат, DM, захиалгын давтагддаг хариулт',
    traditionalHours: 11,
    systemHours: 2,
    note: 'AI туслах эхний шатны шүүлт хийнэ',
  },
  {
    emoji: '🎨',
    task: 'Сурталчилгааны зураг ба туршилтын хувилбар',
    traditionalHours: 8,
    systemHours: 2,
    note: 'Бүтээгдэхүүний суурь зургаас олон хувилбар',
  },
  {
    emoji: '📊',
    task: 'Тайлан, хүснэгт, төлөвлөлт',
    traditionalHours: 6,
    systemHours: 1,
    note: 'Ням гарагийн автомат хураангуй',
  },
  {
    emoji: '🚀',
    task: 'Бүтээгдэхүүн хөгжүүлэлт ба стратегийн ажил',
    traditionalHours: 5,
    systemHours: 16,
    note: 'Хэмнэсэн цагаа орлого өсгөх ажилд зориулна',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'standard',
    emoji: '🛠️',
    name: 'Стандарт',
    subtitle: 'Бүх үндсэн модуль, системүүдийг бие даан эзэмших багц',
    originalMonthlyPrice: 99,
    monthlyPrice: 79,
    discountPercent: 20,
    yearlyTotal: 948,
    ctaLabel: 'Skool-д нэгдэх',
    features: [
      'Start Here, Agentic AI, Generative AI зэрэг суурь модулиуд',
      'Долоо хоног бүрийн Даваа гарагийн 20:30 Live',
      'Бүх өмнөх бичлэг, copy-paste заавар, загварын сан',
      'Гишүүдийн хаалттай хэлэлцүүлэг, санал солилцох орчин',
      'Хэзээ ч сарын төлбөрөө зогсоох боломжтой',
    ],
  },
  {
    id: 'premium',
    emoji: '⚡',
    name: 'Премиум',
    subtitle: 'Шууд дэмжлэг, 30 хоногийн Sprint, бүрэн хандалттай багц',
    originalMonthlyPrice: 116,
    monthlyPrice: 99,
    discountPercent: 15,
    yearlyTotal: 1188,
    recommended: true,
    ctaLabel: 'Премиум эрхээр нэгдэх',
    features: [
      'Стандарт багцын бүх эрх бүрэн багтана',
      '7 хоног бүрийн $100 тэмцээнд оролцох боломж',
      '30 хоногийн Sprint хэрэгжүүлэлтийн хөтөлбөр',
      'Шинэ AI хэрэгсэл, автоматжуулалтын сар бүрийн шинэчлэл',
      'Affiliate Program 2.0-д нэгдэх боломж',
    ],
  },
  {
    id: 'vip',
    emoji: '👑',
    name: 'VIP Жилийн',
    subtitle: '12 сарын бүтэн эрхийг $1,200 биш $900-аар түгжих санал',
    monthlyPrice: 75,
    originalYearlyPrice: 1200,
    yearlyTotal: 900,
    discountPercent: 25,
    billingOnlyYearly: true,
    ctaLabel: '$900-аар жилийн эрх авах',
    features: [
      'Премиум багцын бүх эрх 12 сарын турш',
      '$1,200 үнээс шууд 25% хямдарч $300 хэмнэнэ',
      'Сард дунджаар $99 биш ердөө $75 төлөхтэй тэнцэнэ',
      'Жилийн турш үнийн өсөлтөд өртөхгүй тогтмол эрх',
      'Бизнесийнхээ систем, төслийг тэргүүн ээлжид хянуулах',
    ],
  },
];

export const ANNUAL_COMPARISON_ROWS: AnnualComparisonRow[] = [
  {
    plan: 'Энгийн жилийн үнэ',
    monthlyEquivalent: '$100 / сар',
    yearlyCost: '$1,200 / жил',
    difference: 'Үндсэн үнэ',
  },
  {
    plan: 'Премиум сар бүр төлбөл',
    monthlyEquivalent: '$99 / сар',
    yearlyCost: '$1,188 / жил',
    difference: '$288 илүү төлнө',
  },
  {
    plan: 'Стандарт сар бүр төлбөл',
    monthlyEquivalent: '$79 / сар',
    yearlyCost: '$948 / жил',
    difference: '$48 илүү төлнө',
  },
  {
    plan: '🔥 Одоогийн VIP Жилийн санал',
    monthlyEquivalent: '$75 / сар',
    yearlyCost: '$900 / жил',
    difference: '25% хямдарсан · $300 хэмнэнэ',
    highlight: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'coding',
    question: 'Програмчлалын мэдлэггүй хүн суралцаж чадах уу?',
    answer:
      'Тийм. Бүх хичээл, загварууд код бичих шаардлагагүйгээр copy-paste түвшний заавраар бэлдэгдсэн. Энгийн браузер ашиглаж чаддаг бол эхний долоо хоногоос л системээ ажиллуулна.',
  },
  {
    id: 'english',
    question: 'Англи хэлний өндөр мэдлэг хэрэгтэй юу?',
    answer:
      'Бүх тайлбар, Live хичээл, промптын загвар, нийгэмлэгийн харилцаа монгол хэлээр явагдана. AI хэрэгслүүд өөрөө монгол хэлээр ойлгож ажилладаг тул анхан шатны ойлголт хангалттай.',
  },
  {
    id: 'time',
    question: 'Ажлын хажуугаар өдөрт хэдэн цаг зарцуулах вэ?',
    answer:
      'Өдөрт ердөө 1 цаг гаргахад хангалттай. Даваа гараг бүрийн 20:30 Live хичээлд амжихгүй бол бичлэгээс нь өөртөө таарах цагаар үзэж болно.',
  },
  {
    id: 'who-is-it-for',
    question: 'Бараа, үйлчилгээ хараахан зараагүй хүнд тохирох уу?',
    answer:
      'Бид шууд хэлдэг: энэ клуб нь аль хэдийн бараа, үйлчилгээ, ур чадвараа зарж байгаа хүнд зориулагдсан. Тэгээс 30 хоногт анхны мөнгөө олох амлалт өгөхгүй.',
  },
  {
    id: 'annual-benefit',
    question: 'Жилийн $900 багц яагаад илүү ашигтай вэ?',
    answer:
      'Үндсэн жилийн үнэ $1,200 байснаас 25% хямдарч $900 болсон ($300 шууд хэмнэнэ). Нэг удаа төлөхөд сард $99 эсвэл $79 биш ердөө $75 төлж байгаатай тэнцэхээс гадна жилийн турш ямар ч үнийн өсөлтөд өртөхгүй.',
  },
  {
    id: 'cancel',
    question: 'Гишүүнчлэлээ хүссэн үедээ зогсоож болох уу?',
    answer:
      'Болно. Сарын багц нь ямар ч гэрээ, нэмэлт торгуульгүйгээр Skool-ийн тохиргооноос нэг товчоор цуцлагддаг. Жилийн багц нь 12 сарын турш хөнгөлөлттэй үнээр хүчинтэй.',
  },
];
