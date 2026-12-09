'use client';

import {useEffect, useRef, useState} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {AlertCircle, ArrowRight, Play, X} from 'lucide-react';
import type {BookingIntent, VideoReview} from '@/data/clinic';
import {resolveVideoSource} from '@/lib/video';

interface VideoReviewModalProps {
  review: VideoReview | null;
  onClose: () => void;
  onBookFromReview: (intent?: BookingIntent, contextLabel?: string) => void;
}

export default function VideoReviewModal({
  review,
  onClose,
  onBookFromReview,
}: VideoReviewModalProps) {
  useEffect(() => {
    if (!review) return;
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
  }, [review, onClose]);

  return (
    <AnimatePresence>
      {review && (
        <VideoReviewContent
          key={review.id}
          review={review}
          onClose={onClose}
          onBookFromReview={onBookFromReview}
        />
      )}
    </AnimatePresence>
  );
}

function VideoReviewContent({
  review,
  onClose,
  onBookFromReview,
}: {
  review: VideoReview;
  onClose: () => void;
  onBookFromReview: (intent?: BookingIntent, contextLabel?: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoSource = resolveVideoSource(review.videoUrl);
  const posterUrl = review.image.src;
  const [hasVideoError, setHasVideoError] = useState(false);
  const [previewClicked, setPreviewClicked] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    return () => {
      if (videoEl) {
        videoEl.pause();
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-review-title"
    >
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.16}}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs"
      />

      <motion.div
        initial={{opacity: 0, y: 18, scale: 0.98}}
        animate={{opacity: 1, y: 0, scale: 1}}
        exit={{opacity: 0, y: 18, scale: 0.98}}
        transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
        className="relative z-10 w-full max-w-[430px] max-h-[92dvh] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Компактная шапка mobile-first с фиксированной кнопкой закрытия */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="min-w-0 space-y-0.5">
            <p className="text-[11px] sm:text-xs font-semibold text-[#0C275A] truncate">
              {review.protocolName}
            </p>
            <h2
              id="video-review-title"
              className="font-display text-base sm:text-lg font-semibold text-slate-900 leading-snug truncate"
            >
              {review.title}
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500 truncate">
              Лечащий врач: {review.doctorName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть видеоотзыв"
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Адаптивный контейнер видеоплеера (HTML5 <video> для MP4 / WebM / MOV + постер) */}
        <div className="relative w-full bg-[#071530] flex-1 min-h-0 flex items-center justify-center overflow-hidden">
          {videoSource && !hasVideoError ? (
            <div className="relative w-full aspect-[9/14] max-h-[56dvh] bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster={posterUrl}
                onError={() => setHasVideoError(true)}
                className="w-full h-full object-contain bg-black"
              >
                <source src={videoSource.url} type={videoSource.mimeType} />
                Ваш браузер не поддерживает воспроизведение видео.
              </video>
            </div>
          ) : (
            <div className="relative w-full aspect-[4/5] max-h-[54dvh] bg-[#081A3D] overflow-hidden">
              <Image
                src={review.image}
                alt={`${review.title} · ${review.protocolName}`}
                fill
                placeholder="blur"
                sizes="(max-width: 640px) 95vw, 430px"
                referrerPolicy="no-referrer"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center gap-3">
                {hasVideoError ? (
                  <div className="rounded-xl bg-slate-950/85 border border-white/15 px-4 py-3 text-white max-w-xs space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Не удалось загрузить видеофайл</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-snug">
                      Проверьте формат файла (MP4 H.264 или WebM) и доступность ссылки.
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPreviewClicked(true)}
                    aria-label={`Воспроизвести ${review.title}`}
                    className="w-16 h-16 rounded-full bg-white/95 text-[#0C275A] hover:scale-105 active:scale-95 transition-transform shadow-xl flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Play className="w-6 h-6 fill-[#0C275A] ml-0.5" aria-hidden="true" />
                  </button>
                )}

                {previewClicked && !hasVideoError && (
                  <p className="rounded-xl bg-slate-950/80 border border-white/15 px-3.5 py-2 text-xs text-white/95 max-w-xs leading-snug">
                    Видеоплеер готов к работе в форматах MP4 (H.264) и WebM — осталось подключить
                    файл ролика.
                  </p>
                )}
              </div>

              <div className="absolute inset-x-0 bottom-0 px-4 py-3 flex items-center justify-between gap-2 text-xs text-white/95">
                <span className="truncate font-medium">{review.headline}</span>
              </div>
            </div>
          )}
        </div>

        {/* Нижняя CTA-панель: бесплатная консультация и план лечения */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-white space-y-2.5 shrink-0">
          <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug text-center sm:text-left">
            Получите бесплатную консультацию и план лечения
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookFromReview(
                'chief-consultation',
                `После видеоотзыва (${review.title} · ${review.protocolName})`
              );
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0C275A] to-[#17428F] hover:from-[#091E46] hover:to-[#123678] shadow-xs transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C275A]"
          >
            <span>Записаться бесплатно</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
