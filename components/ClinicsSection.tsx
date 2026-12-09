'use client';

import {useState} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Check,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_LOCATIONS,
  LEGAL_INFO,
  type BookingIntent,
} from '@/data/clinic';

interface ClinicsSectionProps {
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

export default function ClinicsSection({onOpenBooking}: ClinicsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(CLINIC_LOCATIONS[0]?.id ?? 'titova');

  const activeClinic =
    CLINIC_LOCATIONS.find((loc) => loc.id === selectedId) ?? CLINIC_LOCATIONS[0];

  return (
    <section
      id="clinics"
      className="py-16 sm:py-24 bg-[#F4F7FC] border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Заголовок + переключатель филиалов */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0C275A]">
              Филиалы в Махачкале
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold text-slate-900 leading-tight text-balance">
              Две клиники — выберите ближайшую
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Выбор филиала клиники в Махачкале"
            className="w-full sm:w-auto inline-flex items-center p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs"
          >
            {CLINIC_LOCATIONS.map((loc) => {
              const isSelected = loc.id === activeClinic.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(loc.id)}
                  className={`flex-1 sm:flex-initial px-3.5 sm:px-6 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A] ${
                    isSelected
                      ? 'bg-[#0B2252] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0C275A]'
                  }`}
                >
                  {loc.shortAddress}
                </button>
              );
            })}
          </div>
        </div>

        {/* Основная сплит-карточка выбранного филиала */}
        <motion.div
          key={activeClinic.id}
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
          className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Левая половина: архитектурное фото кабинета + район и лицензия */}
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[430px] bg-[#0B2252] overflow-hidden">
            <Image
              src={activeClinic.interiorImage}
              alt={activeClinic.interiorAlt}
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071530]/85 via-[#071530]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white flex flex-wrap items-center justify-start gap-x-4 gap-y-1.5 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 text-slate-200 tabular-nums">
                <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span>{LEGAL_INFO.license}</span>
              </span>
            </div>
          </div>

          {/* Правая половина: адрес, график, ориентир, парковка, преимущества All-on-4/6, CTA и карты */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  {activeClinic.label}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
                  {activeClinic.fullAddress}
                </h3>
              </div>

              <div className="pt-5 border-t border-slate-200/80 space-y-3 text-sm sm:text-[15px]">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0C275A] shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-slate-600 leading-snug">
                    <span className="font-semibold text-slate-900">Телефон:</span>{' '}
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="font-semibold text-[#0C275A] hover:underline tabular-nums whitespace-nowrap"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0C275A] shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-slate-600 leading-snug">
                    <span className="font-semibold text-slate-900">График:</span>{' '}
                    {activeClinic.hours}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0C275A] shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-slate-600 leading-snug">
                    <span className="font-semibold text-slate-900">Ориентир:</span>{' '}
                    {activeClinic.landmark}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-4 h-4 text-[#0C275A] shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-slate-600 leading-snug">
                    <span className="font-semibold text-slate-900">Парковка:</span>{' '}
                    {activeClinic.parking}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200/80 space-y-2.5 text-sm sm:text-[15px] text-slate-700">
                {activeClinic.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 text-[#0C275A] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking(
                    'chief-consultation',
                    `Запись на приём · ${activeClinic.label} (${activeClinic.shortAddress})`
                  )
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0B2252] to-[#17428F] hover:from-[#081A3F] hover:to-[#123678] shadow-xs transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A]"
              >
                <span>Записаться на приём</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <div className="flex items-center justify-center sm:justify-end gap-3 text-xs sm:text-sm font-medium text-slate-600">
                <a
                  href={activeClinic.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[36px] text-slate-700 hover:text-[#0C275A] transition-colors whitespace-nowrap"
                >
                  <span>Яндекс.Карты</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <a
                  href={activeClinic.twogisHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[36px] text-slate-700 hover:text-[#0C275A] transition-colors whitespace-nowrap"
                >
                  <span>2ГИС</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
