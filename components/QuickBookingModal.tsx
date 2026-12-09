'use client';

import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Clock, Copy, MapPin, MessageCircle, Phone, X} from 'lucide-react';
import {CLINIC_INFO, CLINIC_LOCATIONS, type BookingIntent} from '@/data/clinic';
import {buildWhatsAppUrl} from '@/lib/quiz';

interface QuickBookingModalProps {
  isOpen: boolean;
  initialIntent: BookingIntent;
  contextLabel?: string;
  onClose: () => void;
}

export default function QuickBookingModal({
  isOpen,
  initialIntent,
  contextLabel,
  onClose,
}: QuickBookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <QuickBookingContent
          key={`${initialIntent}-${contextLabel ?? 'default'}`}
          contextLabel={contextLabel}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function QuickBookingContent({
  contextLabel,
  onClose,
}: {
  contextLabel?: string;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const whatsappMessage = [
    'Здравствуйте! Хочу записаться в «МетаДент» на бесплатную консультацию главного врача и план лечения All-on-4 / All-on-6.',
    contextLabel ? `Интересует: ${contextLabel}.` : null,
    'Подскажите ближайшие свободные окна?',
  ]
    .filter(Boolean)
    .join(' ');

  const whatsappHref = buildWhatsAppUrl(CLINIC_INFO.whatsappDigits, whatsappMessage);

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-booking-title"
    >
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.16}}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
      />

      <motion.div
        initial={{opacity: 0, scale: 0.97, y: 10}}
        animate={{opacity: 1, scale: 1, y: 0}}
        exit={{opacity: 0, scale: 0.97, y: 10}}
        transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
        className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4 z-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0C275A]">
              Бесплатная консультация · 0 ₽
            </p>
            <h2
              id="quick-booking-title"
              className="font-display text-lg sm:text-xl font-semibold text-slate-900"
            >
              Позвоните нам или напишите
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно записи"
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {contextLabel && (
          <div className="text-xs font-medium text-[#0C275A] bg-[#F4F7FC] border border-slate-200/80 rounded-xl px-3.5 py-2.5">
            {contextLabel}
          </div>
        )}

        {/* Прямой номер клиники */}
        <div className="rounded-2xl bg-gradient-to-br from-[#071636] via-[#0C275A] to-[#174393] text-white p-4 sm:p-5 space-y-3.5">
          <div className="space-y-0.5">
            <p className="text-xs text-sky-200 font-medium">Телефон регистратуры «МетаДент»</p>
            <a
              href={CLINIC_INFO.phoneHref}
              className="font-display text-2xl font-semibold tracking-tight text-white hover:text-sky-200 transition-colors tabular-nums block"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-3 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-[#0C275A] bg-white hover:bg-sky-50 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Позвонить</span>
            </a>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center justify-center gap-2 px-3 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>Скопировано</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Скопировать</span>
                </>
              )}
            </button>
          </div>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Написать в WhatsApp</span>
        </a>

        {/* Статичный информативный блок адресов без выбора */}
        <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
          <p className="text-xs font-semibold text-slate-500">
            Мы принимаем в Махачкале по двум адресам:
          </p>
          <div className="space-y-2">
            {CLINIC_LOCATIONS.map((location) => (
              <div
                key={location.id}
                className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 flex items-start gap-2.5"
              >
                <MapPin
                  className="w-4 h-4 text-[#0C275A] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs sm:text-sm font-semibold text-slate-900">
                    {location.fullAddress}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500">
                    <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{location.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
