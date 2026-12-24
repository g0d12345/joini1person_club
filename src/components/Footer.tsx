import { ArrowUpRight } from 'lucide-react';
import { SKOOL_AFFILIATE_URL } from '../data/clubData';

interface FooterProps {
  onOpenPosters?: () => void;
}

export function Footer({ onOpenPosters }: FooterProps) {
  return (
    <footer className="bg-[#F5F5F2]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-14 pb-10">
        <div className="bg-[#111214] text-white border border-[#1E2028] rounded-sm p-8 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#60A5FA] mb-3">
              🚀 Эхлэхэд бэлэн үү?
            </p>
            <h2 className="font-display font-bold text-white tracking-[-0.03em] leading-[1.1] text-[clamp(1.85rem,3.4vw,2.75rem)] text-balance">
              Өнөөдөр эхний AI системээ ажиллуул.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#C9CDD6]">
              Ирэх Даваа гарагийн 20:30 Live хичээлд амжиж нэгдэн, давтагддаг
              ажлуудаа AI-д шилжүүлж эхлээрэй.
            </p>
          </div>
          <a
            href={SKOOL_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors rounded-sm whitespace-nowrap shrink-0 self-start md:self-auto min-h-[48px]"
          >
            <span>Skool-д нэгдэх</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-[13px] text-[#555860]">
        <div className="flex flex-wrap items-center gap-6">
          <span className="font-display text-base font-bold text-[#111214]">
            One Person Club
          </span>
          <a href="#systems" className="hover:text-[#111214] transition-colors">
            Хөтөлбөр
          </a>
          <a href="#shift" className="hover:text-[#111214] transition-colors">
            Өөрчлөлт
          </a>
          <a
            href="#membership"
            className="hover:text-[#111214] transition-colors"
          >
            Гишүүнчлэл
          </a>
          <a href="#faq" className="hover:text-[#111214] transition-colors">
            Асуулт
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {onOpenPosters && (
            <>
              <button
                type="button"
                onClick={onOpenPosters}
                className="text-[#1D4ED8] font-medium hover:underline cursor-pointer"
              >
                Story Posters (6)
              </button>
              <span aria-hidden="true">·</span>
            </>
          )}
          <a
            href={SKOOL_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111214] transition-colors"
          >
            Skool хуудас руу очих
          </a>
          <span aria-hidden="true">·</span>
          <span>© 2026 The One Person Club</span>
        </div>
      </div>
    </footer>
  );
}
