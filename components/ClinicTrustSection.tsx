'use client';

import Image from 'next/image';
import {motion} from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Check,
  ShieldCheck,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import {
  PRODOCTOROV_AWARD,
  TRUST_METRICS,
  WARRANTY_TRUST_FEATURE,
} from '@/data/clinic';

export default function ClinicTrustSection() {
  return (
    <section
      id="trust"
      className="py-16 sm:py-24 bg-[#F4F7FC] border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0C275A]">
              Доверие и признание пациентов
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
              Гарантия по договору, тысячи улыбок и статус лучшей клиники
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Нам доверяют здоровье и восстановление улыбки — это подтверждается официальной
            гарантией, оценкой 5.0 и наградами независимого портала.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Левая часть: Пожизненная гарантия + Тысячи пациентов + Рейтинг 5.0 */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.article
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.4}}
              className="rounded-3xl bg-gradient-to-br from-[#071636] via-[#0C275A] to-[#174393] text-white p-6 sm:p-8 shadow-lg flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/15 text-sky-200 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-sky-200">
                  {WARRANTY_TRUST_FEATURE.eyebrow}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-white leading-tight text-balance">
                  {WARRANTY_TRUST_FEATURE.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {WARRANTY_TRUST_FEATURE.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {WARRANTY_TRUST_FEATURE.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2 text-xs sm:text-sm text-sky-100 leading-snug"
                  >
                    <Check className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.article>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              {TRUST_METRICS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-50px'}}
                  transition={{duration: 0.4, delay: 0.05 + idx * 0.06}}
                  className="rounded-3xl bg-white border border-slate-200/90 shadow-2xs p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0C275A] tabular-nums inline-flex items-center gap-2">
                      <span>{item.value}</span>
                      {item.id === 'rating' && (
                        <Star
                          className="w-6 h-6 fill-amber-400 text-amber-400 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] border border-slate-200/80 text-[#0C275A] flex items-center justify-center shrink-0">
                      {item.id === 'patients' ? (
                        <Users className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Award className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>

                  <p className="pt-3.5 border-t border-slate-200/80 text-xs font-semibold text-[#194799]">
                    {item.footnote}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Правая часть: Награды ПроДокторов 2025 и 2026 в Дагестане + ссылка на профиль */}
          <motion.article
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-50px'}}
            transition={{duration: 0.45, delay: 0.1}}
            className="lg:col-span-5 rounded-3xl bg-white border border-[#D4E2FA] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
                <Image
                  src={PRODOCTOROV_AWARD.logoSrc}
                  alt="Логотип портала ПроДокторов"
                  width={PRODOCTOROV_AWARD.logoWidth}
                  height={PRODOCTOROV_AWARD.logoHeight}
                  style={{width: 'auto'}}
                  className="h-6 sm:h-7 object-contain"
                />
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                  <Star
                    className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PRODOCTOROV_AWARD.rating}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {PRODOCTOROV_AWARD.years.map((year) => (
                  <div
                    key={year}
                    className="rounded-2xl bg-[#F6F9FF] border border-[#D9E6FB] p-4 sm:p-5 space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FFF6E5] text-amber-600 flex items-center justify-center">
                      <Trophy className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0C275A] tabular-nums leading-none">
                      {year}
                    </div>
                    <p className="text-xs font-medium text-slate-600 leading-snug">
                      Лучшая клиника в Дагестане
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#194799]">
                  Всероссийская премия «ПроДокторов»
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-snug text-balance">
                  {PRODOCTOROV_AWARD.headline}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {PRODOCTOROV_AWARD.subtitle}
                </p>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={PRODOCTOROV_AWARD.profileHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[50px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0C275A] to-[#17428F] hover:from-[#091E46] hover:to-[#123678] shadow-sm transition-colors whitespace-nowrap"
              >
                <span>{PRODOCTOROV_AWARD.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs text-center text-slate-500">
                Открытая страница с отзывами и рейтингом клиники
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
