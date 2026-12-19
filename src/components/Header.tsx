import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SKOOL_AFFILIATE_URL } from '../data/clubData';

const NAV_LINKS = [
  { href: '#systems', label: 'Хөтөлбөр' },
  { href: '#shift', label: 'Өөрчлөлт' },
  { href: '#membership', label: 'Гишүүнчлэл' },
  { href: '#faq', label: 'Асуулт' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F5F5F2]/92 backdrop-blur-md border-b border-[#DEDED8]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111214] whitespace-nowrap shrink-0"
        >
          One Person Club
        </a>

        <nav
          aria-label="Үндсэн цэс"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#555860]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#111214] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111214]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SKOOL_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Нэгдэх
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Цэс хаах' : 'Цэс нээх'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#111214] hover:bg-[#EAEAE5] rounded-sm transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DEDED8] bg-[#F5F5F2] px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Мобайл цэс">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#111214] border-b border-[#DEDED8]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SKOOL_AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center py-3 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors rounded-sm min-h-[44px]"
            >
              Skool-д нэгдэх
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
