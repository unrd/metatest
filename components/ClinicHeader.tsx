'use client';

import {useState, useSyncExternalStore} from 'react';
import Image from 'next/image';
import {Menu, X, Phone} from 'lucide-react';
import type {BookingIntent} from '@/data/clinic';

interface ClinicHeaderProps {
  onOpenBooking: (intent?: BookingIntent, contextLabel?: string) => void;
}

const NAV_LINKS = [
  {href: '#protocol', label: 'Всё на 4 и 6'},
  {href: '#pricing', label: 'Цены'},
  {href: '#cases', label: 'До / После'},
  {href: '#doctors', label: 'Врачи'},
  {href: '#reviews', label: 'Отзывы'},
  {href: '#clinics', label: 'Филиалы'},
];

function subscribeScroll(callback: () => void) {
  window.addEventListener('scroll', callback, {passive: true});
  return () => window.removeEventListener('scroll', callback);
}

function getScrolledSnapshot() {
  return window.scrollY > 24;
}

function getScrolledServerSnapshot() {
  return false;
}

export default function ClinicHeader({onOpenBooking}: ClinicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getScrolledServerSnapshot
  );

  const solidHeader = isScrolled || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs'
          : 'bg-transparent border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        <a
          href="#top"
          aria-label="МетаДент — на главную"
          className={`shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 rounded ${
            solidHeader ? 'focus-visible:outline-[#0C275A]' : 'focus-visible:outline-white'
          }`}
        >
          <Image
            src={
              solidHeader
                ? '/assets/aistudio/bluemeta_61634f85.svg'
                : '/assets/aistudio/whitemeta_logo.svg'
            }
            alt="Логотип клиники МетаДент"
            width={153}
            height={32}
            style={{width: 'auto'}}
            className="h-6 sm:h-8 object-contain"
            priority
          />
        </a>

        <nav
          aria-label="Основная навигация"
          className={`hidden lg:flex items-center gap-7 text-sm font-medium transition-colors duration-200 ${
            solidHeader ? 'text-slate-600' : 'text-white/90'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                solidHeader
                  ? 'hover:text-[#0C275A] after:bg-[#0C275A]'
                  : 'hover:text-white after:bg-sky-300'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              onOpenBooking('chief-consultation', 'Бесплатная консультация главного врача (All-on-4/6)')
            }
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 min-h-[40px] sm:min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              solidHeader
                ? 'text-white bg-gradient-to-r from-[#0C275A] to-[#17428F] hover:from-[#091E46] hover:to-[#123678] shadow-sm focus-visible:outline-[#0C275A]'
                : 'text-[#0C275A] bg-white hover:bg-sky-50 shadow-sm focus-visible:outline-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span>Быстрая запись</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors cursor-pointer shrink-0 ${
              solidHeader
                ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Мобильная навигация"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 min-h-[44px] flex items-center rounded-xl text-base font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0C275A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
