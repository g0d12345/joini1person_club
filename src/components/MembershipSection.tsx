import { ArrowUpRight, Check } from 'lucide-react';
import {
  ANNUAL_COMPARISON_ROWS,
  PRICING_TIERS,
  SKOOL_AFFILIATE_URL,
} from '../data/clubData';

export type BillingCycle = 'monthly' | 'yearly';

interface MembershipSectionProps {
  billingCycle: BillingCycle;
  onBillingChange: (cycle: BillingCycle) => void;
}

export function MembershipSection({
  billingCycle,
  onBillingChange,
}: MembershipSectionProps) {
  const vipTier = PRICING_TIERS.find((t) => t.id === 'vip')!;

  return (
    <section
      id="membership"
      className="py-16 md:py-24 bg-[#F5F5F2] border-b border-[#DEDED8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#555860] mb-3">
              💳 Гишүүнчлэл
            </p>
            <h2 className="font-display font-bold text-[#111214] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)] text-balance">
              Өөрийн хурд, зорилгод таарах багцаа сонго.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Төлбөрийн мөчлөг"
            className="inline-flex items-center gap-1 p-1 bg-[#EAEAE5] rounded-sm self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => onBillingChange('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`px-4 py-2 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#111214] text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[#555860] hover:text-[#111214]'
              }`}
            >
              Сарын төлбөр
            </button>
            <button
              type="button"
              onClick={() => onBillingChange('yearly')}
              aria-pressed={billingCycle === 'yearly'}
              className={`px-4 py-2 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-[#1D4ED8] text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[#111214] hover:text-[#1D4ED8]'
              }`}
            >
              🔥 Жилийн · 42% хэмнэнэ
            </button>
          </div>
        </div>

        {billingCycle === 'monthly' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => {
              const isYearlyOnly = Boolean(tier.billingOnlyYearly);
              const displayPrice = isYearlyOnly
                ? `$${tier.yearlyTotal}`
                : `$${tier.monthlyPrice}`;
              const priceUnit = isYearlyOnly ? '/ жил' : '/ сар';

              return (
                <div
                  key={tier.id}
                  className={`bg-[#111214] text-white rounded-sm p-7 md:p-8 flex flex-col justify-between gap-8 border ${
                    tier.recommended
                      ? 'border-[#1D4ED8]'
                      : isYearlyOnly
                        ? 'border-[#60A5FA]/50'
                        : 'border-[#1E2028]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-bold tracking-tight flex items-center gap-2 text-white">
                        <span aria-hidden="true">{tier.emoji}</span>
                        <span>{tier.name}</span>
                      </h3>
                      {tier.recommended && (
                        <span className="text-[12px] font-medium text-[#60A5FA] whitespace-nowrap">
                          Түгээмэл сонголт
                        </span>
                      )}
                      {isYearlyOnly && tier.discountPercent && (
                        <span className="text-[12px] font-medium text-[#60A5FA] whitespace-nowrap">
                          {tier.discountPercent}% хямдарсан
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-[1.55] text-[#C9CDD6]">
                      {tier.subtitle}
                    </p>

                    <div className="mt-6 pb-6 border-b border-[#27292E]">
                      {isYearlyOnly && tier.originalYearlyPrice && (
                        <div className="flex items-baseline gap-2 mb-1.5 text-[14px]">
                          <span className="font-mono tabular-nums text-[#9EA3AE] line-through">
                            ${tier.originalYearlyPrice.toLocaleString()}
                          </span>
                          <span className="text-[#60A5FA] font-medium">
                            {tier.discountPercent}% хямдарч $
                            {tier.originalYearlyPrice - tier.yearlyTotal}{' '}
                            хэмнэнэ
                          </span>
                        </div>
                      )}
                      {!isYearlyOnly && tier.originalMonthlyPrice && (
                        <div className="flex items-baseline gap-2 mb-1.5 text-[14px]">
                          <span className="font-mono tabular-nums text-[#9EA3AE] line-through">
                            ${tier.originalMonthlyPrice}
                          </span>
                          <span className="text-[#60A5FA] font-medium">
                            {tier.discountPercent}% хямдарч $
                            {tier.originalMonthlyPrice - tier.monthlyPrice}{' '}
                            хэмнэнэ
                          </span>
                        </div>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono tabular-nums text-[40px] font-medium tracking-tight leading-none text-white">
                          {displayPrice}
                        </span>
                        <span className="text-sm text-[#A4A8B3]">
                          {priceUnit}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono tabular-nums text-[12px] text-[#9EA3AE]">
                        ({tier.mntLabel})
                      </p>
                      <p className="mt-2 text-[13px] text-[#A4A8B3]">
                        {isYearlyOnly
                          ? `Сард ердөө $${tier.monthlyPrice} төлөхтэй тэнцэнэ`
                          : 'Сар бүр сунгагдана · Хэзээ ч цуцална'}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-[14px] leading-[1.5] text-[#D6D9E0]"
                        >
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5 stroke-[2] text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={SKOOL_AFFILIATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap min-h-[46px] bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-[#1D4ED8] rounded-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-7 md:p-10 bg-[#111214] text-[#F5F5F2] flex flex-col justify-between gap-8">
                <div>
                  <p className="text-[13px] font-medium text-[#60A5FA]">
                    👑 Жилийн тусгай санал · 42% хямдарсан
                  </p>
                  <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                    VIP Жилийн эрх
                  </h3>

                  <div className="mt-6 flex items-baseline gap-3">
                    <span className="font-mono tabular-nums text-2xl text-[#9EA3AE] line-through">
                      $1,200
                    </span>
                    <span className="font-mono tabular-nums text-[44px] font-medium text-white leading-none">
                      $696
                    </span>
                    <span className="text-sm text-[#A4A8B3]">/ жил</span>
                  </div>
                  <p className="mt-2 font-mono tabular-nums text-[12.5px] text-[#9EA3AE]">
                    ({vipTier.mntLabel})
                  </p>

                  <p className="mt-3 text-[15px] leading-[1.65] text-[#C9CDD6]">
                    Одоо <strong className="text-white">$696</strong>-аар нэг
                    удаа нэгдвэл сар бүр{' '}
                    <span className="line-through text-[#9EA3AE]">$116</span> ч
                    биш,{' '}
                    <span className="line-through text-[#9EA3AE]">$99</span> ч
                    биш — сард ердөө{' '}
                    <strong className="text-white">$58</strong> төлж байгаатай
                    тэнцэнэ.
                  </p>
                </div>

                <div>
                  <a
                    href={SKOOL_AFFILIATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors rounded-sm whitespace-nowrap min-h-[48px]"
                  >
                    <span>$696-аар жилийн эрх авах</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <p className="mt-3 text-[12px] text-[#9EA3AE]">
                    ⏳ 12.24-ний 23:59-өөс хойш VIP үнэ буцаад $1,200 болно.
                    Skool-оор шууд нээгдэнэ.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 p-7 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <h4 className="font-display text-lg font-bold text-[#111214]">
                    $696 / жил болсон нь танд ямар ашигтай вэ?
                  </h4>
                  <p className="mt-1.5 text-sm text-[#555860]">
                    12 сарын нийт төлбөрөөс бодож харьцуулсан бодит тооцоо:
                  </p>

                  <div className="mt-6 border-t border-[#DEDED8] divide-y divide-[#DEDED8]">
                    {ANNUAL_COMPARISON_ROWS.map((row) => (
                      <div
                        key={row.plan}
                        className={`py-4 px-3 -mx-3 grid grid-cols-12 gap-2 items-center rounded-[2px] ${
                          row.highlight
                            ? 'bg-[#EFF4FF] text-[#111214]'
                            : 'text-[#373A42]'
                        }`}
                      >
                        <div className="col-span-12 sm:col-span-5 font-medium text-[14px]">
                          {row.plan}
                        </div>
                        <div className="col-span-4 sm:col-span-2 font-mono tabular-nums text-[13px]">
                          {row.monthlyEquivalent}
                        </div>
                        <div className="col-span-4 sm:col-span-2 font-mono tabular-nums text-[13px] font-medium">
                          {row.yearlyCost}
                        </div>
                        <div
                          className={`col-span-4 sm:col-span-3 text-right text-[12.5px] font-medium ${
                            row.highlight ? 'text-[#1D4ED8]' : 'text-[#70747E]'
                          }`}
                        >
                          {row.difference}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#EAEAE5]">
                  <p className="text-[13px] font-medium text-[#555860] mb-3">
                    VIP Жилийн эрхэд багтах бүх зүйл
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {vipTier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#373A42]"
                      >
                        <Check
                          className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5 stroke-[2]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        <p className="mt-6 text-[13px] text-[#555860]">
          Бүх төлбөр Skool платформоор дамжин USD-ээр аюулгүй хийгдэнэ.
          Төгрөгийн дүн ойролцоо (~3,635₮/USD) бөгөөд банкны ханшнаас хамаарч
          бага зэрэг зөрнө.
        </p>
      </div>
    </section>
  );
}
