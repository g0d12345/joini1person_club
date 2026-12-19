import { ArrowUpRight } from 'lucide-react';
import {
  CLUB_IMAGES,
  PROOF_STATS,
  SKOOL_AFFILIATE_URL,
} from '../data/clubData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="top" className="pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
            <div>
              <p className="text-[13px] font-medium text-[#555860] mb-5 flex flex-wrap items-center gap-2">
                <span>⚡ Skool нийгэмлэг</span>
                <span aria-hidden="true">·</span>
                <span>AI · Automation · Content</span>
              </p>

              <h1 className="font-display font-bold text-[#111214] tracking-[-0.03em] leading-[1.08] text-balance text-[clamp(2.2rem,3.8vw,3.45rem)] max-w-[19ch]">
                Ганц хүний багаар бүхэл бүтэн бизнесийг удирд.
              </h1>

              <p className="mt-6 text-[16px] md:text-[17px] leading-[1.65] text-[#4A4D55] max-w-[52ch]">
                Давтагддаг гар ажиллагааг AI ажлын урсгалаар сольж, контент
                үйлдвэрлэл, онлайн худалдаа, автоматжуулалтаа Монгол хэлээр
                алхам алхмаар босгох практик клуб.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={SKOOL_AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Клубт нэгдэх</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#systems"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-white bg-[#111214] hover:bg-[#27292E] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[48px]"
              >
                Хөтөлбөр үзэх 👇
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex items-center">
            <div className="w-full rounded-sm overflow-hidden bg-[#06060A] border border-[#1E2028] p-2 sm:p-3">
              <ResilientImage
                src={CLUB_IMAGES.heroBanner}
                alt="The One Person Club — AI, Automation, Content"
                loading="eager"
                className="w-full h-auto block rounded-[2px] object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROOF_STATS.map((stat, idx) => {
            const isDarkCard = idx % 2 === 0;
            return (
              <div
                key={stat.label}
                className={`rounded-sm p-6 border ${
                  isDarkCard
                    ? 'bg-[#111214] border-[#111214] text-white'
                    : 'bg-white border-[#DEDED8] text-[#111214]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xl leading-none" aria-hidden="true">
                    {stat.emoji}
                  </span>
                  <span
                    className={`font-mono tabular-nums text-[12px] ${
                      isDarkCard ? 'text-[#9EA3AE]' : 'text-[#70747E]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div className="font-mono tabular-nums text-[24px] font-medium tracking-tight leading-none">
                  {stat.value}
                </div>
                <div className="mt-2.5 text-sm font-medium">{stat.label}</div>
                <div
                  className={`mt-1 text-[13px] leading-snug ${
                    isDarkCard ? 'text-[#B5B9C4]' : 'text-[#555860]'
                  }`}
                >
                  {stat.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
