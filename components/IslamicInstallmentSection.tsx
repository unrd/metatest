'use client';

import {motion} from 'motion/react';
import {ArrowRight, FileCheck2, Handshake, ShieldCheck} from 'lucide-react';
import {ISLAMIC_INSTALLMENT, type BookingIntent} from '@/data/clinic';

interface IslamicInstallmentSectionProps {
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

export default function IslamicInstallmentSection({
  onOpenBooking,
}: IslamicInstallmentSectionProps) {
  return (
    <section
      id="installment"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#05241D] via-[#0A3B2F] to-[#0F5241] text-white py-16 sm:py-24 border-t border-white/10 scroll-mt-16"
    >
      {/* Деликатный архитектурный орнамент на всю ширину секции */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full border border-emerald-200/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 w-64 h-64 rounded-full border border-amber-300/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 -bottom-28 w-80 h-80 rounded-full border border-emerald-200/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.14),transparent_55%)]"
      />

      <motion.div
        initial={{opacity: 0, y: 14}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, margin: '-50px'}}
        transition={{duration: 0.45}}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-200 tracking-wide">
              <Handshake className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{ISLAMIC_INSTALLMENT.eyebrow}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight text-balance">
              {ISLAMIC_INSTALLMENT.title}
            </h2>

            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              {ISLAMIC_INSTALLMENT.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenBooking(
                'diagnostics-plan',
                'Рассрочка по нормам ислама 0% (взнос 30%, на 6 месяцев)'
              )
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[50px] rounded-xl text-sm font-semibold text-[#062B22] bg-amber-300 hover:bg-amber-200 shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Узнать условия рассрочки</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Три ключевых условия без калькулятора */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {ISLAMIC_INSTALLMENT.terms.map((term) => (
            <div
              key={term.label}
              className="rounded-2xl bg-white/[0.08] backdrop-blur-xs border border-emerald-200/20 p-5 sm:p-7 space-y-2"
            >
              <div className="font-display text-3xl sm:text-4xl font-semibold text-amber-200 tabular-nums leading-none">
                {term.value}
              </div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                {term.label}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">{term.note}</p>
            </div>
          ))}
        </div>

        {/* Спокойная строка гарантий прозрачности */}
        <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-emerald-100/90">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>Без участия банков, процентов, штрафов и скрытых комиссий</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>Прямой договор с клиникой по паспорту за 10 минут</span>
          </span>
        </div>
      </motion.div>
    </section>
  );
}
