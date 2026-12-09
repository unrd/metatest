'use client';

import {useRef, useState} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Quote,
  Star,
} from 'lucide-react';
import {REVIEW_PLATFORMS, TEXT_REVIEWS, VIDEO_REVIEWS, type VideoReview} from '@/data/clinic';

interface ReviewsSectionProps {
  onOpenVideoReview: (review: VideoReview) => void;
}

function RatingStars({count}: {count: number}) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Оценка ${count} из 5`}>
      {Array.from({length: count}).map((_, index) => (
        <Star
          key={index}
          className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function ReviewsSection({onOpenVideoReview}: ReviewsSectionProps) {
  const videoRailRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleVideoRailScroll = () => {
    const rail = videoRailRef.current;
    if (!rail) return;
    setCanScrollLeft(rail.scrollLeft > 12);
    setCanScrollRight(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 12);
  };

  const scrollVideosBy = (direction: 'prev' | 'next') => {
    const rail = videoRailRef.current;
    if (!rail) return;
    const distance = Math.max(320, Math.round(rail.clientWidth * 0.72));
    rail.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0C275A]">
              Отзывы о процедуре и клинике
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
              Видеоистории и отзывы пациентов после All-on-4 и All-on-6
            </h2>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <p className="text-xs sm:text-sm text-slate-500">
              Листайте видеоотзывы влево и вправо
            </p>

            {/* Кнопки горизонтальной прокрутки для ПК */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollVideosBy('prev')}
                disabled={!canScrollLeft}
                aria-label="Предыдущие видеоотзывы"
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#0C275A] hover:text-[#0C275A] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollVideosBy('next')}
                disabled={!canScrollRight}
                aria-label="Следующие видеоотзывы"
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#0C275A] hover:text-[#0C275A] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 видеоотзыва со строго горизонтальным скроллом без вертикальной прокрутки */}
        <div
          ref={videoRailRef}
          onScroll={handleVideoRailScroll}
          aria-label="Лента видеоотзывов пациентов"
          className="flex gap-4 sm:gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory -mx-4 px-4 pb-3 sm:mx-0 sm:px-0 [scrollbar-width:thin] [scrollbar-color:#CBD5E1_transparent]"
        >
          {VIDEO_REVIEWS.map((video, idx) => (
            <motion.article
              key={video.id}
              initial={{opacity: 0}}
              whileInView={{opacity: 1}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.3, delay: idx * 0.04}}
              className="w-[84vw] sm:w-[440px] lg:w-[530px] shrink-0 snap-start rounded-2xl border border-slate-200 bg-[#F4F7FC] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
            >
              <div className="sm:col-span-5 relative h-60 sm:h-auto sm:min-h-[270px] bg-[#0C275A]">
                <Image
                  src={video.image}
                  alt={`${video.title} · ${video.protocolName}`}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 640px) 84vw, 240px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => onOpenVideoReview(video)}
                  aria-label={`Смотреть ${video.title}`}
                  className="absolute inset-0 w-full h-full flex flex-col items-center justify-end pb-5 gap-2 text-white group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
                >
                  <span className="w-12 h-12 rounded-full bg-white/95 text-[#0C275A] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-150">
                    <Play className="w-5 h-5 fill-[#0C275A] ml-0.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-white/95 tabular-nums">
                    Смотреть видео
                  </span>
                </button>
              </div>

              <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <RatingStars count={video.rating} />
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                      {video.timelineLabel}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-[#0C275A]">{video.protocolName}</div>

                  <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                    {video.headline}
                  </h3>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-600 min-w-0 truncate">
                    <span className="font-semibold text-slate-900">{video.title}</span> ·{' '}
                    {video.doctorName}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenVideoReview(video)}
                    className="text-xs font-semibold text-[#0C275A] hover:text-[#194799] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Смотреть
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Текстовые отзывы: на мобилке в горизонтальном скролле, на ПК в аккуратной сетке */}
        <div className="flex md:grid md:grid-cols-2 gap-4 md:gap-6 overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TEXT_REVIEWS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{opacity: 0}}
              whileInView={{opacity: 1}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.3, delay: idx * 0.04}}
              className="w-[84vw] sm:w-[70vw] md:w-auto shrink-0 snap-start rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <RatingStars count={review.rating} />
                  <Quote className="w-4 h-4 text-[#0C275A]/30 shrink-0" aria-hidden="true" />
                </div>

                <p className="text-xs font-semibold text-[#0C275A]">{review.beforeAfter}</p>

                <p className="text-sm text-slate-600 leading-relaxed">{review.body}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <Image
                      src={review.avatar}
                      alt={`Фото пациента ${review.author}`}
                      fill
                      placeholder="blur"
                      sizes="44px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {review.author}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {review.protocolName} · {review.doctorName}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                  {review.dateLabel}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Независимые площадки отзывов: Яндекс.Карты и 2ГИС */}
        <div className="rounded-2xl bg-[#F4F7FC] border border-slate-200/90 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <p className="text-xs font-semibold text-[#0C275A]">Независимые оценки</p>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
              Эти и сотни других отзывов — на Яндекс.Картах и 2ГИС
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Открытые профили обоих филиалов «МетаДент» в Махачкале с проверенными оценками.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
            {REVIEW_PLATFORMS.map((platform) => (
              <a
                key={platform.id}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-slate-200 hover:border-[#0C275A]/40 hover:shadow-sm rounded-xl px-4 py-3 flex items-center justify-between gap-5 min-h-[56px] transition-all duration-150"
              >
                <div className="flex flex-col gap-1">
                  <Image
                    src={platform.logoSrc}
                    alt={platform.name}
                    width={platform.logoWidth}
                    height={platform.logoHeight}
                    style={{width: 'auto'}}
                    className="h-5 object-contain object-left"
                  />
                  <span className="text-[11px] text-slate-500 whitespace-nowrap">
                    {platform.reviewsCount}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 tabular-nums">
                    <Star
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0"
                      aria-hidden="true"
                    />
                    {platform.rating}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#0C275A] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
