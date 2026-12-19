import { useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import { SHIFT_ROWS } from '../data/clubData';

type WorkMode = 'traditional' | 'system';

export function ShiftComparison() {
  const [mode, setMode] = useState<WorkMode>('traditional');

  const maxHours = 18;
  const totalTraditionalOps = SHIFT_ROWS.slice(0, 4).reduce(
    (sum, r) => sum + r.traditionalHours,
    0,
  );
  const totalSystemOps = SHIFT_ROWS.slice(0, 4).reduce(
    (sum, r) => sum + r.systemHours,
    0,
  );
  const savedHours = totalTraditionalOps - totalSystemOps;

  return (
    <section
      id="shift"
      className="py-16 md:py-24 bg-white border-b border-[#DEDED8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#555860] mb-3">
              ⏱️ Ажлын долоо хоногийн харьцуулалт
            </p>
            <h2 className="font-display font-bold text-[#111214] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.35rem)] text-balance">
              Нэг долоо хоногийн цагаа хаана зарцуулж байна вэ?
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#4A4D55]">
              Бүх зүйлийг гараар хийхэд цагийн ихэнх нь давтагддаг ажилд
              уусдаг. Доорх хоёр товч дээр ээлжилж дараад зөрүүг нь бодитоор
              хараарай.
            </p>

            <div className="mt-7">
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#1D4ED8] mb-2.5">
                <MousePointerClick
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                />
                <span>Дарж харьцуулж үзээрэй 👇</span>
              </div>

              <div
                role="group"
                aria-label="Ажлын арга барил сонгох"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => setMode('traditional')}
                  aria-pressed={mode === 'traditional'}
                  className={`px-4 py-3 text-left rounded-sm border transition-all cursor-pointer ${
                    mode === 'traditional'
                      ? 'bg-[#111214] border-[#111214] text-white'
                      : 'bg-[#F5F5F2] border-[#DEDED8] text-[#111214] hover:border-[#111214]'
                  }`}
                >
                  <div className="text-sm font-semibold flex items-center justify-between gap-2 whitespace-nowrap">
                    <span>Уламжлалт арга</span>
                    <span aria-hidden="true" className="text-base leading-none">
                      ⏳
                    </span>
                  </div>
                  <div
                    className={`mt-1 text-[12px] leading-snug ${
                      mode === 'traditional'
                        ? 'text-[#C9CDD6]'
                        : 'text-[#555860]'
                    }`}
                  >
                    Алдсан цагаа харах
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setMode('system')}
                  aria-pressed={mode === 'system'}
                  className={`px-4 py-3 text-left rounded-sm border transition-all cursor-pointer ${
                    mode === 'system'
                      ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                      : 'bg-[#EFF4FF] border-[#1D4ED8]/40 text-[#111214] hover:border-[#1D4ED8]'
                  }`}
                >
                  <div className="text-sm font-semibold flex items-center justify-between gap-2 whitespace-nowrap">
                    <span>AI Системтэй арга</span>
                    <span aria-hidden="true" className="text-base leading-none">
                      ⚡
                    </span>
                  </div>
                  <div
                    className={`mt-1 text-[12px] leading-snug ${
                      mode === 'system' ? 'text-[#DBEAFE]' : 'text-[#1E40AF]'
                    }`}
                  >
                    Хэмнэсэн цагаа харах
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-7 bg-[#111214] text-white rounded-sm p-6 grid grid-cols-2 gap-6 border border-[#1E2028]">
              <div>
                <div className="text-[13px] text-[#A4A8B3]">
                  Давтагддаг ажил
                </div>
                <div className="mt-1.5 font-mono tabular-nums text-3xl font-medium text-white">
                  {mode === 'traditional'
                    ? `${totalTraditionalOps} ц`
                    : `${totalSystemOps} ц`}
                </div>
                <div className="mt-1 text-xs text-[#9EA3AE]">
                  7 хоногт зарцуулах цаг
                </div>
              </div>
              <div className="border-l border-[#27292E] pl-6">
                <div className="text-[13px] text-[#A4A8B3]">
                  Хэмнэсэн цаг
                </div>
                <div
                  className={`mt-1.5 font-mono tabular-nums text-3xl font-medium ${
                    mode === 'traditional'
                      ? 'text-[#F87171]'
                      : 'text-[#60A5FA]'
                  }`}
                >
                  {mode === 'traditional'
                    ? `-${savedHours} ц`
                    : `+${savedHours} ц`}
                </div>
                <div className="mt-1 text-xs text-[#9EA3AE]">
                  {mode === 'traditional'
                    ? 'Долоо хоногт алдаж буй цаг'
                    : 'Долоо хоногт хэмнэж буй цаг'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border-t border-[#DEDED8] divide-y divide-[#DEDED8]">
            {SHIFT_ROWS.map((row, index) => {
              const currentHours =
                mode === 'traditional' ? row.traditionalHours : row.systemHours;
              const widthPercent = Math.min(
                100,
                (currentHours / maxHours) * 100,
              );
              const isStrategyRow = index === SHIFT_ROWS.length - 1;

              return (
                <div key={row.task} className="py-5">
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <div>
                      <div className="text-[15px] font-medium text-[#111214] flex items-center gap-2">
                        <span aria-hidden="true">{row.emoji}</span>
                        <span>{row.task}</span>
                      </div>
                      <div className="text-[13px] text-[#70747E] mt-0.5 pl-6">
                        {row.note}
                      </div>
                    </div>
                    <div className="font-mono tabular-nums text-[15px] font-medium text-[#111214] whitespace-nowrap shrink-0">
                      {currentHours} ц / 7 хон
                    </div>
                  </div>

                  <div className="w-full h-2.5 bg-[#EAEAE5] rounded-[2px] overflow-hidden">
                    <div
                      className={`h-full rounded-[2px] transition-[transform] duration-300 ease-out origin-left ${
                        isStrategyRow && mode === 'system'
                          ? 'bg-[#1D4ED8]'
                          : mode === 'system'
                            ? 'bg-[#111214]'
                            : 'bg-[#7A7E87]'
                      }`}
                      style={{
                        transform: `scaleX(${widthPercent / 100})`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
