'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_LOCATIONS,
  QUIZ_CHIEF_DOCTOR,
  QUIZ_CONDITION_OPTIONS,
  QUIZ_GIFTS,
  QUIZ_JAW_OPTIONS,
  type QuizGiftItem,
} from '@/data/clinic';
import {
  buildQuizWhatsAppMessage,
  buildWhatsAppUrl,
  recommendProtocol,
  type ConditionSelection,
  type JawSelection,
} from '@/lib/quiz';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewPricing: () => void;
}

function IncludedIcon({id}: {id: QuizGiftItem['id']}) {
  if (id === 'consultation') {
    return <Stethoscope className="w-4 h-4" aria-hidden="true" />;
  }
  if (id === 'medical-plan') {
    return <ClipboardList className="w-4 h-4" aria-hidden="true" />;
  }
  return <Calculator className="w-4 h-4" aria-hidden="true" />;
}

export default function QuizModal({isOpen, onClose, onViewPricing}: QuizModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedJaw, setSelectedJaw] = useState<JawSelection | null>(null);
  const [selectedCondition, setSelectedCondition] = useState<ConditionSelection | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSelectJaw = (jaw: JawSelection) => {
    setSelectedJaw(jaw);
    setStep(2);
  };

  const handleSelectCondition = (condition: ConditionSelection) => {
    setSelectedCondition(condition);
    setStep(3);
  };

  const handleCopyPhone = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(CLINIC_INFO.phoneDisplay);
      }
    } catch {
      // Игнорируем ограничения буфера обмена в изолированном iframe
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const recommendation =
    selectedJaw && selectedCondition ? recommendProtocol(selectedJaw, selectedCondition) : null;

  const whatsappHref =
    selectedJaw && selectedCondition
      ? buildWhatsAppUrl(
          CLINIC_INFO.whatsappDigits,
          buildQuizWhatsAppMessage(selectedJaw, selectedCondition)
        )
      : buildWhatsAppUrl(
          CLINIC_INFO.whatsappDigits,
          'Здравствуйте! Хочу записаться на бесплатную консультацию главного врача по имплантации All-on-4 / All-on-6.'
        );

  const progressWidth = step === 1 ? '34%' : step === 2 ? '68%' : '100%';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="quiz-modal-dialog"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.16}}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-modal-title"
        >
          <div
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.97, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 12}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className={`relative z-10 w-full ${
              step === 3 ? 'max-w-2xl' : 'max-w-3xl'
            } max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-2xl`}
          >
            {/* Шапка поп-апа с прогрессом */}
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-slate-200/80 px-4 py-3.5 sm:px-6 sm:py-4 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    id="quiz-modal-title"
                    className="font-display text-sm sm:text-base font-semibold text-[#0C275A] truncate tabular-nums"
                  >
                    {step === 1 && 'Шаг 1 из 2 · Выбор челюсти'}
                    {step === 2 && 'Шаг 2 из 2 · Состояние зубов'}
                    {step === 3 && 'Предварительный расчёт готов'}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    {step === 3 ? 'Готово' : `${step}/2`}
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Закрыть расчёт стоимости"
                    className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={step === 1 ? 34 : step === 2 ? 68 : 100}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Прогресс расчёта"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#0C275A] to-[#1E56BA] transition-all duration-300"
                  style={{width: progressWidth}}
                />
              </div>
            </div>

            {/* Тело поп-апа */}
            <div className="p-4 sm:p-6">
              {step === 1 && (
                <motion.div
                  key="modal-step-1"
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                  className="space-y-4 sm:space-y-5"
                >
                    <div className="space-y-1">
                      <h2 className="font-display text-lg sm:text-2xl font-semibold text-slate-900">
                        Какую челюсть вы хотите восстановить?
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600">
                        Нажмите на подходящий вариант — без ввода номера телефона.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                      {QUIZ_JAW_OPTIONS.map((option) => {
                        const isSelected = selectedJaw === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectJaw(option.id)}
                            className={`group text-left rounded-2xl p-2.5 sm:p-3.5 border transition-all duration-150 cursor-pointer flex flex-row sm:flex-col items-center sm:items-stretch gap-3 sm:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A] ${
                              isSelected
                                ? 'bg-[#F8FAFF] border-[#0C275A] shadow-sm ring-1 ring-[#0C275A]'
                                : 'bg-white border-slate-200 hover:border-[#1A4CA3] hover:shadow-md'
                            }`}
                          >
                            <div className="relative w-24 h-[72px] sm:w-full sm:h-auto sm:aspect-[4/3] rounded-xl overflow-hidden bg-[#EFF3F8] border border-slate-200/60 shrink-0">
                              <Image
                                src={option.image}
                                alt={option.imageAlt}
                                fill
                                placeholder="blur"
                                sizes="(max-width: 640px) 96px, 240px"
                                referrerPolicy="no-referrer"
                                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                              />
                            </div>

                            <div className="flex-1 min-w-0 flex items-center justify-between gap-2 sm:items-start">
                              <div className="space-y-0.5 min-w-0">
                                <span className="font-display text-sm sm:text-base font-semibold text-slate-900 group-hover:text-[#0C275A] transition-colors block leading-snug">
                                  {option.title}
                                </span>
                                <p className="text-xs text-slate-600 leading-snug">
                                  {option.subtitle}
                                </p>
                              </div>
                              <ArrowRight
                                className="w-4 h-4 text-slate-400 group-hover:text-[#0C275A] group-hover:translate-x-0.5 transition-all shrink-0 sm:mt-0.5"
                                aria-hidden="true"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

              {step === 2 && (
                <motion.div
                  key="modal-step-2"
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                  className="space-y-4 sm:space-y-5"
                >
                    <div className="flex items-start sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <h2 className="font-display text-lg sm:text-2xl font-semibold text-slate-900">
                          В каком состоянии сейчас зубы?
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600">
                          Выберите вариант, который ближе всего к вашей ситуации.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Назад</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                      {QUIZ_CONDITION_OPTIONS.map((option) => {
                        const isSelected = selectedCondition === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectCondition(option.id)}
                            className={`group text-left rounded-2xl p-2.5 sm:p-3.5 border transition-all duration-150 cursor-pointer flex flex-row sm:flex-col items-center sm:items-stretch gap-3 sm:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A] ${
                              isSelected
                                ? 'bg-[#F8FAFF] border-[#0C275A] shadow-sm ring-1 ring-[#0C275A]'
                                : 'bg-white border-slate-200 hover:border-[#1A4CA3] hover:shadow-md'
                            }`}
                          >
                            <div className="relative w-24 h-[72px] sm:w-full sm:h-auto sm:aspect-[4/3] rounded-xl overflow-hidden bg-[#EFF3F8] border border-slate-200/60 shrink-0">
                              <Image
                                src={option.image}
                                alt={option.imageAlt}
                                fill
                                placeholder="blur"
                                sizes="(max-width: 640px) 96px, 240px"
                                referrerPolicy="no-referrer"
                                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                              />
                            </div>

                            <div className="flex-1 min-w-0 flex items-center justify-between gap-2 sm:items-start">
                              <div className="space-y-0.5 min-w-0">
                                <span className="font-display text-sm sm:text-base font-semibold text-slate-900 group-hover:text-[#0C275A] transition-colors block leading-snug">
                                  {option.title}
                                </span>
                                <p className="text-xs text-slate-600 leading-snug">
                                  {option.subtitle}
                                </p>
                              </div>
                              <ArrowRight
                                className="w-4 h-4 text-slate-400 group-hover:text-[#0C275A] group-hover:translate-x-0.5 transition-all shrink-0 sm:mt-0.5"
                                aria-hidden="true"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

              {step === 3 && recommendation && (
                <motion.div
                  key="modal-step-3"
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                  className="space-y-4"
                >
                    {/* Компактная строка выбранных ответов */}
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
                      <span className="font-semibold text-slate-900">
                        {recommendation.jawLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{recommendation.conditionLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0C275A]">
                        Рекомендуем {recommendation.recommendedMethod}
                      </span>
                    </div>

                    {/* Блок ориентировочной стоимости + переход к тарифам ниже */}
                    <div className="rounded-2xl bg-gradient-to-br from-[#071636] via-[#0C275A] to-[#174393] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                      <div className="space-y-1.5">
                        <p className="text-[11px] sm:text-xs font-semibold text-sky-200">
                          Ориентировочная стоимость восстановления челюсти
                        </p>
                        <div className="font-display text-xl sm:text-2xl font-semibold text-white tabular-nums">
                          от 210 000 – 230 000 ₽
                        </div>
                        <p className="text-xs text-slate-300 leading-snug">
                          {selectedJaw === 'both'
                            ? 'Стартовая цена за одну челюсть под ключ · доступна рассрочка 0% по нормам ислама'
                            : 'Стартовая цена под ключ с несъёмным протезом · доступна рассрочка 0% по нормам ислама'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={onViewPricing}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold text-[#0C275A] bg-white hover:bg-sky-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Узнать ещё варианты</span>
                        <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Компактная полоса бесплатного первого приёма */}
                    <div className="rounded-2xl bg-[#F5F8FF] border border-[#D4E2FA] p-3.5 sm:p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <CheckCircle2
                            className="w-4 h-4 text-[#0C275A] shrink-0"
                            aria-hidden="true"
                          />
                          <h2 className="font-display text-xs sm:text-sm font-semibold text-slate-900 leading-snug truncate">
                            На первом приёме бесплатно — точную цену назовём после осмотра
                          </h2>
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-emerald-700 whitespace-nowrap shrink-0 tabular-nums">
                          0 ₽
                        </span>
                      </div>

                      <div className="rounded-xl bg-white border border-[#D4E2FA] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E2ECFC]">
                        {QUIZ_GIFTS.map((item) => (
                          <div
                            key={item.id}
                            className="px-3 py-2 flex items-center sm:items-start gap-2.5 min-w-0"
                          >
                            <div className="w-6 h-6 rounded-md bg-[#EEF4FF] text-[#0C275A] flex items-center justify-center shrink-0 sm:mt-0.5">
                              <IncludedIcon id={item.id} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-semibold text-slate-900 leading-tight">
                                {item.title}
                              </div>
                              <p className="text-[11px] text-slate-500 leading-tight mt-0.5 truncate sm:whitespace-normal">
                                {item.note}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Информативная карточка главного врача */}
                    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 sm:p-4 flex items-center gap-3.5">
                      {QUIZ_CHIEF_DOCTOR.image ? (
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-white bg-white shadow-xs shrink-0">
                          <Image
                            src={QUIZ_CHIEF_DOCTOR.image}
                            alt={QUIZ_CHIEF_DOCTOR.imageAlt}
                            fill
                            placeholder="blur"
                            sizes="64px"
                            referrerPolicy="no-referrer"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#0C275A] to-[#1C4CA8] text-white font-display text-lg sm:text-xl font-semibold tracking-tight flex items-center justify-center border border-[#0C275A]/15 shadow-xs shrink-0"
                        >
                          {QUIZ_CHIEF_DOCTOR.initials}
                        </div>
                      )}

                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-[11px] sm:text-xs font-semibold text-[#194799]">
                          Приём проведёт {QUIZ_CHIEF_DOCTOR.role.toLowerCase()}
                        </p>
                        <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                          {QUIZ_CHIEF_DOCTOR.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-700 tabular-nums">
                          <span className="font-semibold text-[#0C275A]">
                            {QUIZ_CHIEF_DOCTOR.experience}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-semibold text-slate-900">
                            <Star
                              className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0"
                              aria-hidden="true"
                            />
                            {QUIZ_CHIEF_DOCTOR.rating}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span>{QUIZ_CHIEF_DOCTOR.reviewsCount}</span>
                        </div>
                      </div>
                    </div>

                    {/* Прямые кнопки связи */}
                    <div className="space-y-2.5 pt-1">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl text-sm sm:text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Написать в WhatsApp с ответами</span>
                      </a>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0C275A] hover:bg-[#091E46] transition-colors whitespace-nowrap tabular-nums"
                        >
                          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Позвонить {CLINIC_INFO.phoneDisplay}</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyPhone}
                          className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {copied ? (
                            <>
                              <Check className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                              <span>Номер скопирован</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Скопировать номер</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Компактные карточки двух филиалов в Махачкале */}
                    <div className="pt-2.5 border-t border-slate-100 space-y-2">
                      <p className="text-[11px] sm:text-xs font-semibold text-slate-500">
                        Ждём вас в любом из двух филиалов в Махачкале:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {CLINIC_LOCATIONS.map((loc) => (
                          <div
                            key={loc.id}
                            className="rounded-xl bg-[#F6F9FF] border border-[#DCE7FA] px-3 py-2.5 flex items-start gap-2.5"
                          >
                            <span className="w-7 h-7 rounded-lg bg-white border border-[#D4E2FA] text-[#0C275A] flex items-center justify-center shrink-0 mt-0.5">
                              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 space-y-0.5">
                              <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                                {loc.shortAddress}
                              </p>
                              <p className="text-[11px] text-slate-600 inline-flex items-center gap-1 leading-snug">
                                <Clock className="w-3 h-3 text-[#194799] shrink-0" aria-hidden="true" />
                                <span>{loc.hours}</span>
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
