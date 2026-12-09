'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import {
  CHIEF_DOCTOR,
  CLINIC_INFO,
  CLINIC_LOCATIONS,
  LEGAL_INFO,
  type BookingIntent,
} from '@/data/clinic';
import {buildWhatsAppUrl} from '@/lib/quiz';

interface FinalCtaFooterProps {
  onStartQuiz: () => void;
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

const FOOTER_NAV = [
  {href: '#protocol', label: 'Всё на 4 и 6'},
  {href: '#pricing', label: 'Цены и рассрочка'},
  {href: '#cases', label: 'До / После'},
  {href: '#doctors', label: 'Врачи'},
  {href: '#reviews', label: 'Отзывы'},
  {href: '#trust', label: 'Доверие и награды'},
  {href: '#clinics', label: 'Филиалы'},
  {href: '#faq', label: 'Вопросы'},
];

export default function FinalCtaFooter({onStartQuiz, onOpenBooking}: FinalCtaFooterProps) {
  const directWhatsappHref = buildWhatsAppUrl(
    CLINIC_INFO.whatsappDigits,
    'Здравствуйте! Хочу записаться в «МетаДент» на бесплатную консультацию и диагностику главного врача по имплантации All-on-4 / All-on-6.'
  );

  return (
    <>
      {/* Личное приглашение от главного врача перед футером */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061433] via-[#0C275A] to-[#1A4CA3] text-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(125,211,252,0.22),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-32 w-[420px] h-[420px] rounded-full border border-white/10"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/[0.07] backdrop-blur-xs border border-white/15 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Левая колонка: портрет и регалии главного врача */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-start gap-4 sm:gap-5">
              <div className="relative w-24 h-28 sm:w-32 sm:h-36 lg:w-full lg:h-72 rounded-2xl overflow-hidden bg-[#081A3D] border border-white/15 shrink-0 shadow-xl">
                <Image
                  src={CHIEF_DOCTOR.image}
                  alt={CHIEF_DOCTOR.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 128px, 340px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-[50%_20%]"
                />
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#061433]/85 via-transparent to-transparent"
                />
                <div className="hidden lg:block absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-display text-lg font-semibold leading-snug">
                    {CHIEF_DOCTOR.name}
                  </p>
                  <p className="text-xs text-sky-200">{CHIEF_DOCTOR.role}</p>
                </div>
              </div>

              <div className="space-y-1.5 lg:w-full">
                <div className="lg:hidden">
                  <p className="font-display text-lg font-semibold text-white leading-snug">
                    {CHIEF_DOCTOR.name}
                  </p>
                  <p className="text-xs text-sky-200">{CHIEF_DOCTOR.role}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-sky-100">
                  <span className="font-semibold text-white">{CHIEF_DOCTOR.experience}</span>
                  <span aria-hidden="true" className="text-sky-300/60">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white tabular-nums">
                    <Star
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0"
                      aria-hidden="true"
                    />
                    {CHIEF_DOCTOR.rating}
                  </span>
                  <span aria-hidden="true" className="text-sky-300/60">
                    ·
                  </span>
                  <span className="tabular-nums">{CHIEF_DOCTOR.casesCount}</span>
                </div>
              </div>
            </div>

            {/* Правая колонка: прямая речь врача + 3 подарка + CTA */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-sky-200 tracking-wide">
                  Подход клиники «Метадент»
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-tight text-white text-balance">
                  Восстанавливаем улыбку и жевательную функцию за 3 дня по протоколам «Всё на 4» и
                  «Всё на 6»
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  В клинике хирург-имплантолог и стоматолог-ортопед работают в единой команде: по
                  3D-снимку рассчитывают точное положение 4 или 6 опор, бережно устанавливают
                  импланты и уже на 2–3-й день фиксируют несъёмный протез. Так возвращается
                  естественная улыбка, свободная речь и возможность комфортно жевать без съёмных
                  конструкций.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-xl text-sm font-semibold text-[#0C275A] bg-white hover:bg-sky-50 transition-colors cursor-pointer whitespace-nowrap shadow-lg"
                >
                  <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Узнать стоимость</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap shadow-md"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Написать в WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(
                      'chief-consultation',
                      'Бесплатная консультация и диагностика главного врача'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl text-sm font-semibold text-white border border-white/25 bg-white/10 hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Позвонить</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Тёмный выразительный футер */}
      <footer id="contacts" className="bg-[#050E22] text-slate-300 border-t border-white/10 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-10">
          {/* Верхняя 3-колоночная сетка */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Бренд и прямая связь */}
            <div className="lg:col-span-4 space-y-4">
              <Image
                src="/assets/aistudio/whitemeta_logo.svg"
                alt="Логотип клиники МетаДент"
                width={150}
                height={32}
                style={{width: 'auto'}}
                className="h-7 object-contain"
              />
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                Центр комплексной имплантации «МетаДент» в Махачкале. Восстановление улыбки по
                протоколам All-on-4 и All-on-6 за 2–3 дня.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sky-300 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Два филиала в Махачкале */}
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold text-slate-400 tracking-wide">
                Наши клиники в Махачкале
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                {CLINIC_LOCATIONS.map((location) => (
                  <div
                    key={location.id}
                    className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-start gap-2 text-white">
                      <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="text-[13px] font-medium leading-snug">
                        г. Махачкала,{' '}
                        <span className="whitespace-nowrap font-semibold">
                          {location.shortAddress}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 pl-6">
                      <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      <span className="text-xs">{location.hours}</span>
                    </div>
                    <div className="flex items-center gap-2 pl-6">
                      <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="text-xs font-medium text-slate-200 hover:text-sky-300 transition-colors tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Навигация и правовые документы */}
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-1 gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-400 tracking-wide">Навигация</p>
                <ul className="flex flex-wrap lg:flex-col gap-x-4 gap-y-1.5">
                  {FOOTER_NAV.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 tracking-wide">Документы</p>
                <ul className="space-y-1.5">
                  {LEGAL_INFO.links.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        className="text-xs text-slate-400 hover:text-slate-200 underline-offset-4 hover:underline transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Юридическая информация в стиле РФ */}
          <div className="pt-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>{LEGAL_INFO.entity}</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-600">
                ·
              </span>
              <span>{LEGAL_INFO.soleProprietor}</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-600">
                ·
              </span>
              <span>{LEGAL_INFO.license}</span>
            </div>
            <span className="text-slate-500 whitespace-nowrap shrink-0">
              © {new Date().getFullYear()} Стоматология «МетаДент»
            </span>
          </div>

          {/* Облегчённый медицинский дисклеймер */}
          <div className="pt-4 border-t border-white/10">
            <p className="font-condensed text-[clamp(1.1rem,2.6vw,2.15rem)] leading-[1.08] tracking-[0.04em] font-light text-slate-400/60 uppercase text-center">
              {LEGAL_INFO.disclaimer}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
