import { ArrowUpRight } from 'lucide-react';
import { CLASSROOM_SCREENSHOTS, SKOOL_AFFILIATE_URL } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

export function SystemsSection() {
  return (
    <section id="systems" className="py-16 md:py-24 border-b border-[#DEDED8]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#555860] mb-3">
              🎓 Skool сургалтын сан · Бодит дэлгэц
            </p>
            <h2 className="font-display font-bold text-[#111214] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)] text-balance">
              Дотор нь яг юу байгаа вэ? Бүх 8 модуль нэг дор.
            </h2>
          </div>

          <a
            href={SKOOL_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#111214] hover:bg-[#27292E] rounded-sm self-start md:self-auto whitespace-nowrap shrink-0 transition-colors min-h-[42px]"
          >
            <span>Skool дотроос шууд үзэх</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="space-y-8">
          {CLASSROOM_SCREENSHOTS.map((group) => (
            <article
              key={group.id}
              className="bg-[#111214] border border-[#1E2028] rounded-sm overflow-hidden"
            >
              <div className="px-6 py-5 md:px-8 md:py-6 border-b border-[#27292E] flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5 text-[13px] text-[#9EA3AE]">
                    <span className="font-mono tabular-nums text-[#60A5FA] font-medium">
                      {group.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span aria-hidden="true">{group.emoji}</span>
                    <span>Skool Classroom</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                    {group.title}
                  </h3>
                </div>
                <p className="text-[14px] leading-[1.6] text-[#C9CDD6] max-w-[48ch]">
                  {group.subtitle}
                </p>
              </div>

              <div className="p-3 sm:p-4 bg-[#18191D]">
                <ResilientImage
                  src={group.image}
                  alt={group.alt}
                  className="w-full h-auto block rounded-[2px]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
