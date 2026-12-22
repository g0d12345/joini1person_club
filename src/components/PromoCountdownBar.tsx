import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Real deadline: December 24, 2026 at 23:59:59 Ulaanbaatar time (UTC+8)
const DEADLINE_MS = Date.parse('2026-12-24T23:59:59+08:00');

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = DEADLINE_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, expired: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function PromoCountdownBar() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const segments = [
    { value: pad2(timeLeft.days), label: 'өдөр' },
    { value: pad2(timeLeft.hours), label: 'цаг' },
    { value: pad2(timeLeft.minutes), label: 'мин' },
    { value: pad2(timeLeft.seconds), label: 'сек' },
  ];

  return (
    <div
      role="region"
      aria-label="VIP хямдрал дуусах хугацаа"
      className="bg-[#111214] text-white border-b border-[#27292E]"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
        {timeLeft.expired ? (
          <p className="text-[13px] sm:text-sm font-medium text-[#E5E7EB] text-center">
            12.24-ний 23:59-ийн VIP $696 хямдралын хугацаа дууссан байна.
          </p>
        ) : (
          <>
            <p className="text-[13px] sm:text-sm font-medium text-[#E5E7EB] text-center sm:text-left whitespace-nowrap">
              <span aria-hidden="true" className="mr-1.5">
                🔥
              </span>
              <span>
                <strong className="text-white">12.24-ний 23:59</strong> хүртэл
                VIP <strong className="text-white">$696</strong>{' '}
                <span className="text-[#9EA3AE]">(дараа нь $1,200)</span>:
              </span>
            </p>

            <div
              className="inline-flex items-center gap-1.5 sm:gap-2"
              aria-live="off"
            >
              {segments.map((seg, idx) => (
                <div
                  key={seg.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <div className="inline-flex items-baseline gap-1 px-2 py-1 bg-[#1D4ED8]/20 border border-[#60A5FA]/35 rounded-[2px]">
                    <span className="font-mono tabular-nums text-[15px] sm:text-[16px] font-medium text-white leading-none">
                      {seg.value}
                    </span>
                    <span className="text-[11px] text-[#93C5FD] leading-none">
                      {seg.label}
                    </span>
                  </div>
                  {idx < segments.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-[#70747E] font-mono text-xs"
                    >
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>

            <a
              href="#membership"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>VIP санал үзэх</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </>
        )}
      </div>
    </div>
  );
}
