'use client';

import Image from 'next/image';
import {motion} from 'motion/react';
import {ArrowRight, Star} from 'lucide-react';
import {DOCTORS, type BookingIntent} from '@/data/clinic';

interface DoctorsSectionProps {
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

export default function DoctorsSection({onOpenBooking}: DoctorsSectionProps) {
  return (
    <section
      id="doctors"
      className="py-16 sm:py-24 bg-gradient-to-br from-[#071636] via-[#0C275A] to-[#174393] text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-sky-200">Команда имплантологии</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white text-balance">
              Опытные хирурги и ортопеды с рейтингом 5.0
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-200 max-w-md">
            Слаженная работа хирургов-имплантологов и ортопедов — от бесплатной диагностики до
            фиксации несъёмной улыбки.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {DOCTORS.map((doctor, idx) => (
            <motion.article
              key={doctor.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.4, delay: idx * 0.08}}
              className="rounded-2xl bg-white text-slate-900 shadow-xl overflow-hidden flex flex-col"
            >
              <div className="relative h-72 sm:h-80 w-full bg-slate-100 shrink-0">
                <Image
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-[50%_20%]"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-semibold text-[#0C275A]">{doctor.experience}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-900 tabular-nums">
                      <Star
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0"
                        aria-hidden="true"
                      />
                      {doctor.rating}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{doctor.reviewsCount}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-medium text-slate-600 mt-1">
                      {doctor.role} · <span className="tabular-nums">{doctor.casesCount}</span>
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{doctor.bio}</p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(doctor.defaultIntent, `${doctor.offerLabel} — ${doctor.name}`)
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0C275A] to-[#17428F] hover:from-[#091E46] hover:to-[#123678] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>{doctor.offerLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
