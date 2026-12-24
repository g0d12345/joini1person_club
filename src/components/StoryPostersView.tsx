import { ArrowLeft, Download } from 'lucide-react';
import v3Hook from '../assets/images/story_v3_01_hook_1798124880530.jpg';
import v3Value from '../assets/images/story_v3_02_value_1798124879451.jpg';
import v3Compare from '../assets/images/story_v3_03_compare_1798124882052.jpg';
import v3Offer from '../assets/images/story_v3_04_offer_1798124882858.jpg';
import v3Deadline from '../assets/images/story_v3_05_deadline_1798124884241.jpg';
import v3Cta from '../assets/images/story_v3_06_cta_1798124884756.jpg';

interface PosterItem {
  number: string;
  title: string;
  role: string;
  src: string;
  filename: string;
}

const POSTERS_V3: PosterItem[] = [
  {
    number: '01',
    title: 'Сард $99 биш → $58 / сар',
    role: 'Hook · 12.25 хүртэл',
    src: v3Hook,
    filename: 'one-person-1225-01-hook.jpg',
  },
  {
    number: '02',
    title: '1 хүн + AI',
    role: 'Value · 12.25 хүртэл',
    src: v3Value,
    filename: 'one-person-1225-02-value.jpg',
  },
  {
    number: '03',
    title: 'Яагаад VIP ашигтай вэ?',
    role: 'Compare · 12.25 хүртэл',
    src: v3Compare,
    filename: 'one-person-1225-03-compare.jpg',
  },
  {
    number: '04',
    title: 'VIP Жилийн эрх — $696',
    role: 'Offer · 42% хямд',
    src: v3Offer,
    filename: 'one-person-1225-04-offer.jpg',
  },
  {
    number: '05',
    title: '12.25 · 23:59 Сүүлийн өдөр',
    role: 'Urgency · УБ цаг',
    src: v3Deadline,
    filename: 'one-person-1225-05-deadline.jpg',
  },
  {
    number: '06',
    title: 'Бэлэн үү? → ONE PERSON',
    role: 'CTA · DM бичүүлэх',
    src: v3Cta,
    filename: 'one-person-1225-06-cta.jpg',
  },
];

interface StoryPostersViewProps {
  onBack: () => void;
}

export function StoryPostersView({ onBack }: StoryPostersViewProps) {
  return (
    <div className="min-h-screen bg-[#111214] text-white">
      <header className="sticky top-0 z-30 bg-[#111214]/95 backdrop-blur-sm border-b border-[#27292E]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[12px] text-[#60A5FA]">
              INSTAGRAM STORY · 9:16 · 12.25 ШИНЭ БАГЦ
            </p>
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight truncate">
              6 шинэ Poster — Татаж авах
            </h1>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1E2028] hover:bg-[#2E313B] border border-[#373A42] rounded-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Landing хуудас</span>
          </button>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-14">
        <div className="mb-8">
          <p className="font-mono text-[12px] text-[#60A5FA] mb-1.5">
            САЙЖРУУЛСАН V3 · 12-Р САРЫН 25 ХҮРТЭЛ
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
            Dark Obsidian + Cobalt бүрэн багц (6 зураг)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {POSTERS_V3.map((poster) => (
            <article
              key={poster.filename}
              className="bg-[#18191D] border border-[#27292E] rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[9/16] bg-[#05070C] overflow-hidden">
                <img
                  src={poster.src}
                  alt={poster.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover block"
                />
              </div>

              <div className="p-4 flex items-center justify-between gap-3 border-t border-[#27292E]">
                <div className="min-w-0">
                  <p className="font-mono text-[11.5px] text-[#60A5FA]">
                    {poster.number} · {poster.role}
                  </p>
                  <h3 className="mt-0.5 text-sm font-semibold text-white truncate">
                    {poster.title}
                  </h3>
                </div>

                <a
                  href={poster.src}
                  download={poster.filename}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-sm whitespace-nowrap shrink-0 transition-colors min-h-[38px]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Татах</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
