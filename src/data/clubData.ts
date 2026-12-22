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

export interface ClassroomModuleItem {
  name: string;
  summary: string;
}

export interface ClassroomScreenshot {
  id: string;
  number: string;
  emoji: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  modules: ClassroomModuleItem[];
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
  mntLabel: string;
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
    modules: [
      {
        name: 'START HERE',
        summary: 'Анхан шатнаас эхлэх дараалал ба клубын гарын авлага',
      },
      {
        name: 'CONTENT CREATION',
        summary: 'Анхаарал татаж борлуулалт авчрах контент бүтээх жор',
      },
      {
        name: 'E-COMMERCE',
        summary: '2026 оны Монгол зах зээлд онлайн дэлгүүр хөгжүүлэх арга',
      },
    ],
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
    modules: [
      {
        name: 'GENERATIVE AI',
        summary: 'Зураг, бичлэг, реклам, брэндийн контентыг AI-аар хийх',
      },
      {
        name: 'BUSINESS MASTERY',
        summary: 'Бүтээгдэхүүн, санал, борлуулалтын суурь бизнес сэтгэлгээ',
      },
      {
        name: 'AGENTIC AI',
        summary: 'Давтагддаг гар ажлыг AI агент, автоматжуулалтаар солих',
      },
    ],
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
    modules: [
      {
        name: 'AFFILIATE PROGRAM 2.0',
        summary: 'Клубыг бусдад санал болгоод нэмэлт орлого олох систем',
      },
      {
        name: '30 хоногийн Sprint',
        summary: 'Өдөр бүр нэг тодорхой даалгавраар бодит үр дүнд хүрэх',
      },
    ],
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
    name: 'Standard',
    subtitle: 'AI ашиглан бизнес, контентоо өсгөх суурь багц',
    monthlyPrice: 99,
    yearlyTotal: 1188,
    ctaLabel: 'JOIN STANDARD',
    mntLabel: '≈ 360,000₮ / сар',
    features: [
      'AI ашиглан e-commerce бизнесээ өсгөх аргууд',
      'Бизнесээ AI-тай эхлүүлэх алхам алхмаар заавар',
      'Олон хүнд хүрэх контент хийх жор',
      '7 хоног бүр лайв дээр бизнесийн асуултдаа хариулт авах',
    ],
  },
  {
    id: 'premium',
    emoji: '⚡',
    name: 'Premium',
    subtitle: 'Шинэ AI моделиудын хичээл ба Даваа гарагийн шууд лайвтай',
    monthlyPrice: 116,
    yearlyTotal: 1392,
    recommended: true,
    ctaLabel: 'JOIN PREMIUM',
    mntLabel: '≈ 422,000₮ / сар',
    features: [
      'Standard-ийн бүх зүйл',
      'Шинэ AI моделиуд гармагц хичээл',
      '7 хоног бүр Даваа гарагт лайв 20:30',
    ],
  },
  {
    id: 'vip',
    emoji: '👑',
    name: 'VIP',
    subtitle: 'Бүх сургалт + 24 цагийн хувийн чат дэмжлэг · Сард $58',
    monthlyPrice: 58,
    originalYearlyPrice: 1200,
    yearlyTotal: 696,
    discountPercent: 42,
    billingOnlyYearly: true,
    ctaLabel: 'JOIN VIP',
    mntLabel: 'сард ≈ 211,000₮ · нийт ≈ 2.53 сая ₮',
    features: [
      'Бүх багцын бүх сургалт',
      'Хувийн чат дэмжлэг (24 цагийн дотор хариулна)',
      'Сард $116 биш ердөө $58 төлөхтэй тэнцэнэ',
      'Жилийн турш үнийн өсөлтөд өртөхгүй тогтмол эрх',
    ],
  },
];

export const ANNUAL_COMPARISON_ROWS: AnnualComparisonRow[] = [
  {
    plan: 'Premium сар бүр төлбөл',
    monthlyEquivalent: '$116 / сар',
    yearlyCost: '$1,392 / жил',
    difference: '$696 илүү төлнө',
  },
  {
    plan: 'Standard сар бүр төлбөл',
    monthlyEquivalent: '$99 / сар',
    yearlyCost: '$1,188 / жил',
    difference: '$492 илүү төлнө',
  },
  {
    plan: '🔥 Одоогийн VIP Жилийн санал',
    monthlyEquivalent: '$58 / сар',
    yearlyCost: '$696 / жил',
    difference: '42% хямдарсан · $504 хэмнэнэ',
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
    question: 'VIP $696 / жил багц яагаад илүү ашигтай вэ?',
    answer:
      'VIP багцын энгийн жилийн үнэ $1,200 бол 12.24-ний 23:59 хүртэл ердөө $696 буюу 42% хямд ($504 хэмнэнэ). Энэ нь сард $58 төлөхтэй тэнцэхээс гадна 24 цагийн дотор хариулах хувийн чат дэмжлэг багтана. (Premium $116/сар-аар 12 сар төлбөл $1,392 болдог.)',
  },
  {
    id: 'cancel',
    question: 'Гишүүнчлэлээ хүссэн үедээ зогсоож болох уу?',
    answer:
      'Болно. Сарын багц нь ямар ч гэрээ, нэмэлт торгуульгүйгээр Skool-ийн тохиргооноос нэг товчоор цуцлагддаг. Жилийн багц нь 12 сарын турш хөнгөлөлттэй үнээр хүчинтэй.',
  },
];
