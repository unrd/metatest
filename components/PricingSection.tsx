'use client';

import {useState} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {ArrowRight, CheckCircle2, Sparkles} from 'lucide-react';
import CountryFlag from '@/components/CountryFlag';
import {PRICING_TIERS, type BookingIntent} from '@/data/clinic';

interface PricingSectionProps {
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

type ProtocolTab = 'all-on-4' | 'all-on-6';

export default function PricingSection({onOpenBooking}: PricingSectionProps) {
  const [protocol, setProtocol] = useState<ProtocolTab>('all-on-4');

  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 bg-gradient-to-br from-[#061433] via-[#0C275A] to-[#163B82] text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-11">
        {/* Заголовок + переключатель All-on-4 / All-on-6 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-sky-300 tracking-wide">
              Прозрачная стоимость под ключ
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight text-balance">
              Сколько стоит восстановление всей челюсти
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Три понятных варианта от базового до премиального — итоговая сумма фиксируется в
              договоре после бесплатного осмотра.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Выбор протокола имплантации для расчёта цены"
            className="w-full sm:w-auto inline-flex items-center p-1.5 rounded-2xl bg-white/[0.08] border border-white/15 shrink-0"
          >
            {(['all-on-4', 'all-on-6'] as const).map((tab) => {
              const isSelected = protocol === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setProtocol(tab)}
                  className={`flex-1 sm:flex-initial px-5 sm:px-7 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                    isSelected
                      ? 'bg-white text-[#0C275A] shadow-sm ring-2 ring-sky-300'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {tab === 'all-on-4' ? 'All-on-4 (4 опоры)' : 'All-on-6 (6 опор)'}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 карточки по системе «Ледокол»: Бюджетный → Оптимальный (выделен фирменным синим) → Премиум */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch pt-1">
          {PRICING_TIERS.map((tier, idx) => {
            const price = protocol === 'all-on-4' ? tier.priceAllOn4 : tier.priceAllOn6;
            const implantsLine =
              protocol === 'all-on-4' ? tier.implantsLabel4 : tier.implantsLabel6;
            const isOptimal = Boolean(tier.featured);

            return (
              <motion.article
                key={tier.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{duration: 0.4, delay: idx * 0.06}}
                className={`relative rounded-3xl bg-white text-slate-900 flex flex-col justify-between overflow-hidden transition-shadow ${
                  isOptimal
                    ? 'ring-2 ring-sky-300 shadow-[0_24px_60px_-15px_rgba(56,189,248,0.38)] lg:-translate-y-2'
                    : 'border border-white/15 shadow-xl'
                }`}
              >
                {/* Акцентная фирменная синяя полоса для центрального оптимального варианта */}
                {isOptimal ? (
                  <div className="bg-gradient-to-r from-[#0C275A] via-[#154090] to-[#1E56BA] text-white px-5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                      <span>{tier.tierLabel} пациентов</span>
                    </span>
                    <span className="text-sky-200">Лучший баланс</span>
                  </div>
                ) : (
                  <div className="px-6 pt-5 pb-0 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-500">{tier.tierLabel}</span>
                  </div>
                )}

                <div className={`p-6 ${isOptimal ? 'pt-5' : 'pt-2.5'} space-y-5 flex-1 flex flex-col`}>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl font-semibold text-slate-900 leading-tight">
                      {tier.brand}
                    </h3>
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
                      <CountryFlag code={tier.countryCode} />
                      <span>{tier.origin}</span>
                    </div>
                  </div>

                  {/* Индивидуальная 3D-визуализация имплантационной системы для каждого класса */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl bg-white overflow-hidden">
                    <Image
                      src={tier.image}
                      alt={tier.imageAlt}
                      fill
                      placeholder="blur"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-contain mix-blend-multiply"
                    />
                  </div>

                  <div className="space-y-2.5 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      В стоимость включено:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2.5 text-sm text-slate-900 font-medium">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isOptimal ? 'text-[#1E56BA]' : 'text-[#0C275A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{implantsLine}</span>
                      </li>
                      {tier.includedBase.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isOptimal ? 'text-[#1E56BA]' : 'text-[#0C275A]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Нижний ценовой блок в фирменном медицинском синем стиле */}
                <div
                  className={`px-6 pb-6 pt-5 border-t space-y-4 ${
                    isOptimal
                      ? 'bg-[#EEF5FF] border-[#CFE0FC]'
                      : 'bg-[#F8FAFF] border-slate-100'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-medium text-slate-500">
                      Итоговая цена за челюсть ({protocol === 'all-on-4' ? 'All-on-4' : 'All-on-6'})
                    </p>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span
                        className={`font-display text-2xl sm:text-[1.85rem] font-semibold tabular-nums leading-none ${
                          isOptimal ? 'text-[#154090]' : 'text-[#0C275A]'
                        }`}
                      >
                        от {price}
                      </span>
                      <span className="text-xs font-medium text-slate-500">под ключ</span>
                    </div>
                    <p className="text-xs text-slate-500 pt-0.5">
                      Доступна рассрочка по нормам ислама 0%
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(
                        'diagnostics-plan',
                        `Расчёт ${tier.brand} (${protocol === 'all-on-4' ? 'All-on-4' : 'All-on-6'}, от ${price})`
                      )
                    }
                    className={`w-full inline-flex items-center justify-between gap-3 pl-5 pr-2 min-h-[50px] rounded-full text-sm font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E56BA] ${
                      isOptimal
                        ? 'bg-gradient-to-r from-[#0C275A] via-[#154090] to-[#1E56BA] hover:from-[#091E46] hover:to-[#154192] text-white shadow-md'
                        : 'bg-white hover:bg-[#F2F7FF] text-[#0C275A] border border-[#D4E2FA] hover:border-[#1E56BA]/60'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isOptimal
                          ? 'bg-white text-[#0C275A]'
                          : 'bg-[#0C275A] text-white'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-slate-200/90 max-w-3xl leading-relaxed">
          Точная сумма фиксируется после бесплатной консультации главного врача и составления
          индивидуального медицинского и финансового плана лечения. Координатор в клинике
          поможет подобрать комфортный график оплаты.
        </p>
      </div>
    </section>
  );
}
