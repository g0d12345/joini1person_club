import { useEffect, useState } from 'react';
import { ArrowUpRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  CLASSROOM_SCREENSHOTS,
  SKOOL_AFFILIATE_URL,
  type ClassroomScreenshot,
} from '../data/clubData';
import { ResilientImage } from './ResilientImage';

export function SystemsSection() {
  const [activeShot, setActiveShot] = useState<ClassroomScreenshot | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!activeShot) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveShot(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeShot]);

  const openLightbox = (shot: ClassroomScreenshot) => {
    setIsZoomed(false);
    setActiveShot(shot);
  };

  const closeLightbox = () => {
    setActiveShot(null);
    setIsZoomed(false);
  };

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
                <button
                  type="button"
                  onClick={() => openLightbox(group)}
                  aria-label={`${group.title} зургийг томруулж харах`}
                  className="group relative block w-full text-left cursor-zoom-in rounded-[2px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                >
                  <ResilientImage
                    src={group.image}
                    alt={group.alt}
                    className="w-full h-auto block rounded-[2px] transition-opacity duration-200 group-hover:opacity-95"
                  />
                  <span className="mt-2.5 sm:mt-0 sm:absolute sm:bottom-3 sm:right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-white bg-[#111214]/90 border border-[#373A42] rounded-[2px] transition-colors group-hover:bg-[#1D4ED8] group-hover:border-[#1D4ED8]">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Дарж томруулж үзэх</span>
                  </span>
                </button>
              </div>

              <div className="px-5 py-4 md:px-8 md:py-5 border-t border-[#27292E] bg-[#111214]">
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    group.modules.length === 2
                      ? 'sm:grid-cols-2'
                      : 'sm:grid-cols-3'
                  }`}
                >
                  {group.modules.map((mod) => (
                    <div
                      key={mod.name}
                      className="sm:border-l sm:border-[#27292E] sm:pl-4 first:sm:border-l-0 first:sm:pl-0"
                    >
                      <p className="font-mono text-[12px] font-medium tracking-wide text-[#60A5FA]">
                        {mod.name}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-[1.5] text-[#D6D9E0]">
                        {mod.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#0A0B0D]/95 flex flex-col"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#27292E] bg-[#111214] shrink-0"
          >
            <div className="min-w-0">
              <p className="font-mono text-[12px] text-[#60A5FA] truncate">
                {activeShot.number} · Skool Classroom
              </p>
              <h3 className="font-display text-sm sm:text-base font-bold text-white truncate">
                {activeShot.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[12.5px] font-medium text-white bg-[#1E2028] hover:bg-[#1D4ED8] border border-[#373A42] rounded-sm transition-colors cursor-pointer min-h-[38px]"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Багасгах</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Томруулах</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Хаах"
                className="inline-flex items-center justify-center w-[38px] h-[38px] text-white bg-[#1E2028] hover:bg-[#2E313B] border border-[#373A42] rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            onClick={closeLightbox}
            className="flex-1 overflow-auto p-3 sm:p-6 flex items-start justify-center"
          >
            <div
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed((prev) => !prev);
              }}
              className={`transition-all duration-200 ${
                isZoomed
                  ? 'w-[180%] max-w-none sm:w-[140%] cursor-zoom-out'
                  : 'w-full max-w-[1280px] cursor-zoom-in'
              }`}
            >
              <ResilientImage
                src={activeShot.image}
                alt={activeShot.alt}
                className="w-full h-auto block rounded-sm border border-[#27292E]"
              />
            </div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="px-4 sm:px-6 py-2.5 border-t border-[#27292E] bg-[#111214] text-center text-[12px] text-[#9EA3AE] shrink-0"
          >
            Зураг дээр дарж томруулж эсвэл багасгана уу · ESC эсвэл гадна талд дарж хаана
          </div>
        </div>
      )}
    </section>
  );
}
