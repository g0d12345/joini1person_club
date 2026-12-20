import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Always starts at 6 days, 11 hours, 37 minutes, 30 seconds on every visit
const INITIAL_SECONDS = (6 * 86400) + (11 * 3600) + (37 * 60) + 30;

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function secondsToTimeLeft(totalSeconds: number): TimeLeft {
  const safe = Math.max(0, totalSeconds);
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return { days, hours, minutes, seconds };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function PromoCountdownBar() {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(INITIAL_SECONDS);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev <= 1 ? INITIAL_SECONDS : prev - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const timeLeft = secondsToTimeLeft(remainingSeconds);
  const segments = [
    { value: pad2(timeLeft.days), label: 'өдөр' },
    { value: pad2(timeLeft.hours), label: 'цаг' },
    { value: pad2(timeLeft.minutes), label: 'мин' },
    { value: pad2(timeLeft.seconds), label: 'сек' },
  ];

  return (
    <div
      role="region"
      aria-label="Хямдрал дуусах хугацаа"
      className="bg-[#111214] text-white border-b border-[#27292E]"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
        <p className="text-[13px] sm:text-sm font-medium text-[#E5E7EB] text-center sm:text-left whitespace-nowrap">
          <span aria-hidden="true" className="mr-1.5">
            🔥
          </span>
          <span>Хямдрал дуусахад:</span>
        </p>

        <div
          className="inline-flex items-center gap-1.5 sm:gap-2"
          aria-live="off"
        >
          {segments.map((seg, idx) => (
            <div key={seg.label} className="inline-flex items-center gap-1.5">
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
          <span>Хямдралын талаар мэдээлэл авах</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
