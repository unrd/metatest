'use client';

import {useState} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {CHIEF_DOCTOR, FAQ_ITEMS, type BookingIntent} from '@/data/clinic';

interface FaqSectionProps {
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

export default function FaqSection({onOpenBooking}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* На мобилке естественный порядок: заголовок → вопросы → карточка «Задать вопрос».
            На ПК сбалансированная 12-колоночная сетка 5 + 7 без пустого пространства справа. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-12 lg:gap-y-8 items-start">
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#0C275A]">
              Честные ответы на главные вопросы
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight text-balance">
              То, о чём чаще всего переживают перед имплантацией
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Отвечаем прямо и без медицинского жаргона — чтобы вы чувствовали уверенность ещё до
              первого визита.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#F6F9FF] border-[#0C275A]/30 shadow-xs'
                      : 'bg-[#FAFCFF] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full text-left px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A] rounded-2xl"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="text-xs font-semibold text-[#194799] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0C275A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{opacity: 0, height: 0}}
                        animate={{opacity: 1, height: 'auto'}}
                        exit={{opacity: 0, height: 0}}
                        transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-0 pl-10 sm:pl-12">
                          <p className="text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 rounded-2xl bg-[#F6F9FF] border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                <Image
                  src={CHIEF_DOCTOR.image}
                  alt={CHIEF_DOCTOR.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="48px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                  Остался свой вопрос?
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {CHIEF_DOCTOR.name} · {CHIEF_DOCTOR.experience}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Напишите или позвоните — спокойно разберём вашу ситуацию по зубам, здоровью и срокам
              без навязывания услуг.
            </p>

            <button
              type="button"
              onClick={() =>
                onOpenBooking('chief-consultation', 'Задать вопрос по имплантации All-on-4 / All-on-6')
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[46px] rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#0C275A] to-[#17428F] hover:from-[#091E46] hover:to-[#123678] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Задать вопрос врачу</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
