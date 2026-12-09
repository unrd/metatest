'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Calculator,
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  HERO_SLIDES,
  QUIZ_GIFTS,
  type BookingIntent,
  type QuizGiftItem,
} from '@/data/clinic';

interface HeroSectionProps {
  onStartQuiz: () => void;
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

const SLIDE_INTERVAL_MS = 6000;
const SWIPE_THRESHOLD_PX = 40;

function HeroIncludedIcon({id}: {id: QuizGiftItem['id']}) {
  if (id === 'consultation') {
    return <Stethoscope className="w-4 h-4" aria-hidden="true" />;
  }
  if (id === 'medical-plan') {
    return <ClipboardList className="w-4 h-4" aria-hidden="true" />;
  }
  return <Calculator className="w-4 h-4" aria-hidden="true" />;
}

export default function HeroSection({onStartQuiz, onOpenBooking}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartXRef = useRef<number | null>(null);
  const dragDeltaXRef = useRef<number>(0);

  const totalSlides = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  // Автопрокрутка каждые 6 секунд; таймер сбрасывается после ручного переключения и ставится на паузу при свайпе
  useEffect(() => {
    if (isDragging || totalSlides <= 1) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeSlide, isDragging, totalSlides]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartXRef.current = e.clientX;
    dragDeltaXRef.current = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    dragDeltaXRef.current = e.clientX - dragStartXRef.current;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = dragDeltaXRef.current;
    dragStartXRef.current = null;
    dragDeltaXRef.current = 0;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (deltaX <= -SWIPE_THRESHOLD_PX) {
      goToSlide(activeSlide + 1);
    } else if (deltaX >= SWIPE_THRESHOLD_PX) {
      goToSlide(activeSlide - 1);
    }
  };

  const currentSlide = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#061433] via-[#0C275A] to-[#1A4CA3] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(96,165,250,0.28),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -bottom-40 w-[520px] h-[520px] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -bottom-24 w-[380px] h-[380px] rounded-full border border-sky-300/15"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-sm font-medium text-sky-200 tracking-wide">
                «МетаДент» · Махачкала ·{' '}
                <span className="whitespace-nowrap">All-on-4</span> /{' '}
                <span className="whitespace-nowrap">All-on-6</span>
              </p>

              <h1 className="font-display text-[1.9rem] sm:text-4xl xl:text-[2.68rem] font-semibold leading-[1.1] text-white">
                Надоели съёмные протезы?
                <br />
                <span className="bg-gradient-to-r from-sky-200 via-sky-300 to-blue-200 bg-clip-text text-transparent">
                  Восстановим улыбку за{' '}
                  <span className="whitespace-nowrap">2–3 дня</span>
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Несъёмный зубной ряд на 4 или 6 имплантах — без боли, чаще без костной пластики и
                с фиксацией стоимости в договоре.
              </p>
            </div>

            {/* Акцентный блок-вход в расчёт стоимости без упоминания подарков */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="animate-gentle-glow pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-r from-sky-400/35 via-blue-400/20 to-cyan-300/35 blur-lg"
              />

              <div className="animate-border-shimmer relative rounded-[20px] p-[2px] bg-gradient-to-r from-sky-300 via-blue-500 to-cyan-200 shadow-2xl">
                <div className="rounded-[18px] bg-gradient-to-br from-white via-white to-[#EEF5FF] text-slate-900 p-4 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#194799] tracking-wide">
                      2 вопроса · 30 секунд · Без ввода телефона
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Первый приём · 0 ₽</span>
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-display text-lg sm:text-2xl font-semibold text-slate-900 leading-snug text-balance">
                      Узнайте стоимость и получите консультацию, медицинский и финансовый план
                      бесплатно
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                      После короткого расчёта вы получаете на первом приёме в клинике:
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4F8FF] border border-[#D4E2FA] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D4E2FA]">
                    {QUIZ_GIFTS.map((item) => (
                      <div
                        key={item.id}
                        className="px-3 py-2 sm:px-3.5 sm:py-2.5 flex items-center sm:items-start gap-2.5 min-w-0"
                      >
                        <span className="w-6 h-6 rounded-md bg-white text-[#0C275A] border border-[#D7E4FA] flex items-center justify-center shrink-0 sm:mt-0.5">
                          <HeroIncludedIcon id={item.id} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-slate-900 leading-tight">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-600 leading-tight mt-0.5 truncate sm:whitespace-normal">
                            {item.note}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <motion.button
                      type="button"
                      whileHover={{y: -1}}
                      whileTap={{scale: 0.99}}
                      onClick={onStartQuiz}
                      className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2 px-4 sm:px-6 min-h-[50px] rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#0C275A] via-[#154090] to-[#1E56BA] hover:from-[#091E46] hover:to-[#154192] shadow-md transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A]"
                    >
                      <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Узнать стоимость</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </motion.button>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking(
                          'chief-consultation',
                          'Бесплатная консультация и диагностика главного врача'
                        )
                      }
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[46px] sm:min-h-[50px] rounded-xl text-xs sm:text-sm font-semibold text-[#0C275A] bg-white border border-slate-200 hover:border-[#0C275A]/40 hover:bg-[#F5F9FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Записаться сразу</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Фото-слайдер из 3 портретов: автосмена 6 сек, свайп/перетаскивание, 3 точки внизу без стрелок */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08}}
            className="lg:col-span-5 flex"
          >
            <div
              role="region"
              aria-roledescription="слайдер"
              aria-label="Улыбки пациентов клиники МетаДент"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="relative w-full h-72 sm:h-96 lg:h-auto lg:min-h-full rounded-2xl overflow-hidden bg-[#081A3D] border border-white/15 shadow-2xl select-none touch-pan-y cursor-grab active:cursor-grabbing"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      placeholder="blur"
                      className={`object-cover ${slide.objectPosition}`}
                      priority={idx === 0}
                    />
                  </div>
                );
              })}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#061433]/85 via-[#061433]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-3.5 pt-8 sm:px-6 sm:pb-5 text-white flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-sky-100">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span className="leading-snug">{currentSlide.caption}</span>
                </div>

                <div
                  role="tablist"
                  aria-label="Выбор фотографии пациента"
                  className="flex items-center justify-center gap-1.5"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Показать фото ${idx + 1} из ${totalSlides}`}
                        onClick={() => goToSlide(idx)}
                        className="min-h-[32px] px-1.5 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-full"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'w-7 bg-white shadow-xs'
                              : 'w-2 bg-white/45 hover:bg-white/75'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
