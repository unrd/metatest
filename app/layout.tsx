import type {Metadata} from 'next';
import {Inter, Manrope, Oswald} from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const interDisplay = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const oswaldCondensed = Oswald({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-condensed',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'МетаДент — Имплантация All-on-4 и All-on-6 за 2–3 дня в Махачкале',
  description:
    'Полное восстановление улыбки по протоколам «Всё на 4» и «Всё на 6» за 2–3 дня. Пройдите быстрый расчёт за 2 вопроса и получите бесплатную консультацию, медицинский и финансовый план.',
  openGraph: {
    title: 'МетаДент — Имплантация All-on-4 и All-on-6 за 2–3 дня',
    description:
      'Узнайте стоимость за 2 вопроса: бесплатная консультация и диагностика врача + медицинский и финансовый план лечения.',
    type: 'website',
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'МетаДент — Имплантация All-on-4 и All-on-6',
    description:
      'Восстановим улыбку за 2–3 дня. Бесплатная консультация главного врача и план лечения.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${interDisplay.variable} ${oswaldCondensed.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#0C275A] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
