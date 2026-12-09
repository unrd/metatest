'use client';

import {useState} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Calculator, Check, ShieldCheck} from 'lucide-react';
import {
  PAIN_FREE_DISCLAIMER,
  PROTOCOL_METHODS,
  RESTORATION_TIMELINE,
  type BookingIntent,
} from '@/data/clinic';

interface ProtocolSectionProps {
  onStartQuiz: () => void;
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

export default function ProtocolSection({onStartQuiz, onOpenBooking}: ProtocolSectionProps) {
  const [activeId, setActiveId] = useState<'all-on-4' | 'all-on-6'>('all-on-4');

  const activeMethod =
    PROTOCOL_METHODS.find((method) => method.id === activeId) ?? PROTOCOL_METHODS[0];

  return (
    <section
      id="protocol"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Заголовок + интерактивный переключатель All-on-4 / All-on-6 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#194799] tracking-wide">
              Понятно о технологии
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 leading-tight text-balance">
              Что такое «Всё на 4» и «Всё на 6»
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Не нужен имплант под каждый зуб: весь несъёмный зубной ряд держится на 4 или 6
              титановых опорах и ощущается как свои зубы.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Сравнение методик Всё на 4 и Всё на 6"
            className="w-full sm:w-auto inline-flex items-center p-1.5 rounded-2xl bg-[#F0F5FF] border border-[#D8E5FA] shrink-0"
          >
            {PROTOCOL_METHODS.map((method) => {
              const isSelected = method.id === activeMethod.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(method.id)}
                  className={`flex-1 sm:flex-initial px-4 sm:px-6 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A] ${
                    isSelected
                      ? 'bg-[#0C275A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0C275A]'
                  }`}
                >
                  {method.id === 'all-on-4' ? 'Всё на 4 · All-on-4' : 'Всё на 6 · All-on-6'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Светлая медицинская 2-колоночная витрина выбранного протокола */}
        <div className="rounded-3xl bg-[#F8FAFF] border border-[#DCE7FA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Левая часть: бесшовный 4:3 студийный 3D-рендер от края до края */}
          <div className="lg:col-span-6 relative bg-[#F2F5F9] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DCE7FA]">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMethod.id}
                  initial={{opacity: 0, scale: 0.99}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0, scale: 0.99}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeMethod.image}
                    alt={activeMethod.imageAlt}
                    fill
                    placeholder="blur"
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Спокойная строка технических параметров без пилюль */}
            <div className="px-5 py-3.5 sm:px-7 border-t border-[#E3ECFA] bg-white/80 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 tabular-nums">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-[#0C275A]">{activeMethod.implantsLabel}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>{activeMethod.crownsLabel}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>Срок: {activeMethod.timelineLabel}</span>
              </div>
              <span className="text-xs font-medium text-[#194799]">Титановые опоры</span>
            </div>
          </div>

          {/* Правая часть: понятное объяснение, плюсы и рекомендация */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMethod.id}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <p className="text-xs sm:text-sm font-semibold text-[#194799]">
                    {activeMethod.subtitle}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-slate-900 leading-tight">
                    {activeMethod.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {activeMethod.plainExplanation}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {activeMethod.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-800 leading-snug"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#EEF4FF] text-[#1E56BA] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl bg-[#F4F8FF] border border-[#DCE7FA] p-4 space-y-1">
                  <p className="text-xs font-semibold text-[#0C275A]">Кому подходит лучше всего</p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeMethod.bestFor}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking(
                    'chief-consultation',
                    `Бесплатная консультация по методике ${activeMethod.title}`
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0C275A] via-[#154090] to-[#1E56BA] hover:from-[#091E46] hover:to-[#154192] shadow-sm transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Узнать, подходит ли мне</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[48px] rounded-xl text-xs sm:text-sm font-semibold text-[#0C275A] bg-[#F4F8FF] hover:bg-[#E7F0FF] border border-[#D4E2FA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Подобрать метод</span>
              </button>
            </div>
          </div>
        </div>

        {/* Этапы восстановления за 2–3 дня (чистая горизонтальная шкала с редакционной нумерацией) */}
        <div className="pt-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200/80">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#194799]">Пошаговый маршрут пациента</p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                Как мы восстанавливаем улыбку за 2–3 дня
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Чёткий план от бесплатной диагностики до фиксации зубов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {RESTORATION_TIMELINE.map((item, idx) => (
              <div
                key={item.dayLabel}
                className={`space-y-2 ${
                  idx > 0
                    ? 'pt-5 border-t border-slate-200/80 md:pt-0 md:border-t-0 md:border-l md:border-slate-200/80 md:pl-8'
                    : ''
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold tabular-nums">
                  <span className="text-[#1E56BA]">0{idx + 1}</span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-500">{item.dayLabel}</span>
                </div>
                <h4 className="font-display text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Спокойная медицинская плашка о безболезненности в фирменных синих тонах */}
        <div className="rounded-2xl bg-[#EEF4FF] border border-[#D4E2FA] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
          <div className="w-11 h-11 rounded-xl bg-[#0C275A] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#0C275A] leading-snug">
              {PAIN_FREE_DISCLAIMER.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {PAIN_FREE_DISCLAIMER.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
