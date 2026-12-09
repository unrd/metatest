'use client';

import {useCallback, useRef, useState} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {CheckCircle2, MoveHorizontal} from 'lucide-react';
import {PATIENT_CASES} from '@/data/clinic';

export default function CasesSection() {
  const [selectedId, setSelectedId] = useState<string>(PATIENT_CASES[0]?.id ?? 'case-1');
  const [sliderPos, setSliderPos] = useState<number>(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<boolean>(false);

  const activeCase =
    PATIENT_CASES.find((item) => item.id === selectedId) ?? PATIENT_CASES[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(rawPct)));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleSelectCase = (caseId: string) => {
    setSelectedId(caseId);
    setSliderPos(50);
  };

  return (
    <section
      id="cases"
      className="py-16 sm:py-24 bg-[#F4F7FC] border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Заголовок + переключатель 3 клинических случаев */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0C275A]">
              Интерактивное сравнение До и После
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
              Посмотрите, как меняется улыбка за 2–3 дня
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Потяните ползунок влево или вправо, чтобы сравнить исходную ситуацию пациента и
              результат после имплантации.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Выбор кейса пациента До и После"
            className="flex flex-wrap sm:inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs shrink-0"
          >
            {PATIENT_CASES.map((item) => {
              const isSelected = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCase(item.id)}
                  className={`flex-1 sm:flex-initial px-3.5 sm:px-4 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A] ${
                    isSelected
                      ? 'bg-[#0C275A] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0C275A]'
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Основная интерактивная сплит-карточка До / После */}
        <motion.div
          key={activeCase.id}
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
          className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Левая часть: интерактивный слайдер-шторка До / После */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              className={`relative w-full aspect-[16/10] sm:aspect-[16/10] lg:flex-1 lg:min-h-[420px] overflow-hidden select-none touch-pan-y cursor-ew-resize ${
                activeCase.isClinical3d ? 'bg-white' : 'bg-[#0C275A]'
              }`}
            >
              {/* Нижний слой: ПОСЛЕ */}
              <Image
                src={activeCase.afterImage}
                alt={activeCase.afterImageAlt}
                fill
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                draggable={false}
                className={`${
                  activeCase.isClinical3d ? 'object-contain p-4 bg-white' : 'object-cover'
                } ${activeCase.objectPosition ?? 'object-center'}`}
              />

              {/* Верхний обрезаемый слой: ДО */}
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden"
                style={{clipPath: `inset(0 ${100 - sliderPos}% 0 0)`}}
              >
                <Image
                  src={activeCase.beforeImage}
                  alt={activeCase.beforeImageAlt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`${
                    activeCase.isClinical3d ? 'object-contain p-4 bg-[#EEF3F8]' : 'object-cover'
                  } ${activeCase.objectPosition ?? 'object-center'}`}
                />
              </div>

              {/* Подписи До / После по углам */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 px-3 py-1.5 rounded-lg bg-slate-950/70 backdrop-blur-xs text-white text-xs font-semibold">
                До лечения
              </div>
              <div className="pointer-events-none absolute top-3.5 right-3.5 z-20 px-3 py-1.5 rounded-lg bg-emerald-700/90 backdrop-blur-xs text-white text-xs font-semibold tabular-nums">
                После · {activeCase.timelineLabel}
              </div>

              {/* Вертикальная линия-разделитель и тактильная ручка */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                style={{left: `${sliderPos}%`}}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#0C275A] shadow-xl border-2 border-[#0C275A]/15 flex items-center justify-center">
                  <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Доступная панель быстрого переключения (удобно с телефона и клавиатуры) */}
            <div className="px-4 py-3 sm:px-6 bg-[#FAFCFF] border-t border-slate-200/80 flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <button
                type="button"
                onClick={() => setSliderPos(92)}
                className={`px-3 min-h-[34px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  sliderPos >= 75
                    ? 'bg-[#0C275A] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0C275A]/40'
                }`}
              >
                Как было До
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(50)}
                className={`px-3 min-h-[34px] rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                  sliderPos > 25 && sliderPos < 75
                    ? 'bg-[#0C275A] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0C275A]/40'
                }`}
              >
                50 / 50
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(8)}
                className={`px-3 min-h-[34px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  sliderPos <= 25
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-700/40'
                }`}
              >
                Результат После
              </button>
            </div>
          </div>

          {/* Правая часть: описание ситуации пациента, решение и видеоотзыв */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-200/80">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-semibold text-[#194799]">
                  {activeCase.protocolLabel} · {activeCase.timelineLabel}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                  {activeCase.patientLabel}
                </h3>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {activeCase.beforeTitle}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">{activeCase.beforeText}</p>
              </div>

              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wide inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{activeCase.afterTitle}</span>
                </p>
                <p className="text-sm text-slate-900 font-medium leading-relaxed">
                  {activeCase.afterText}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/80">
              <p className="text-xs text-slate-500">
                Лечащий врач: <span className="font-semibold text-slate-700">{activeCase.doctorName}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
