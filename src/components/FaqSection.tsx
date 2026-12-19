import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, SKOOL_AFFILIATE_URL } from '../data/clubData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="py-16 md:py-24 bg-white border-b border-[#DEDED8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-[13px] font-medium text-[#555860] mb-3">
                ❓ Түгээмэл асуулт
              </p>
              <h2 className="font-display font-bold text-[#111214] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.25rem)] text-balance">
                Нэгдэхээс өмнө мэдэхэд хэрэгтэй зүйлс.
              </h2>
            </div>

            <div className="bg-[#111214] text-white rounded-sm p-6 border border-[#1E2028]">
              <p className="text-sm font-medium text-white">
                💬 Дэлгэрэнгүй мэдээлэл хэрэгтэй юу?
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#B5B9C4]">
                Клубын гишүүдийн пост, сэтгэгдэл болон хичээлүүдийн дэлгэрэнгүйг
                Skool хуудаснаас шууд үзээрэй.
              </p>
              <a
                href={SKOOL_AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-white transition-colors"
              >
                <span>Skool хуудас нээх</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-[#DEDED8] divide-y divide-[#DEDED8]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 md:py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="font-display text-[17px] font-semibold text-[#111214] group-hover:text-[#1D4ED8] transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[#555860] group-hover:text-[#111214] transition-colors">
                      {isOpen ? (
                        <Minus
                          className="w-5 h-5 stroke-[1.75]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="w-5 h-5 stroke-[1.75]"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-[15px] leading-[1.68] text-[#4A4D55] max-w-[66ch]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
