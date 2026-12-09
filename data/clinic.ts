import type {StaticImageData} from 'next/image';
import type {ConditionSelection, JawSelection} from '@/lib/quiz';

import slider1Img from '@/src/assets/media/slider1.webp';
import slider2Img from '@/src/assets/media/slider2.webp';
import slider3Img from '@/src/assets/media/slider3.webp';
import slider4Img from '@/src/assets/media/slider4.webp';
import slider5Img from '@/src/assets/media/slider5.webp';

import titovafasadImg from '@/src/assets/media/titovafasad.webp';
import tagirovafasadImg from '@/src/assets/media/tagirovafasad.webp';

import verhImg from '@/src/assets/media/verh.webp';
import nizImg from '@/src/assets/media/niz.webp';
import vseImg from '@/src/assets/media/vse.webp';
import netuImg from '@/src/assets/media/netu.webp';
import slomanImg from '@/src/assets/media/sloman.webp';
import protezImg from '@/src/assets/media/protez.webp';

import allon4Img from '@/src/assets/media/allon4.webp';
import allon6Img from '@/src/assets/media/allon6.webp';

import allonsnuconeImg from '@/src/assets/media/allonsnucone.webp';
import allonmedentikaImg from '@/src/assets/media/allonmedentika.webp';
import allonstraumannImg from '@/src/assets/media/allonstraumann.webp';

import case01startImg from '@/src/assets/media/case01start.webp';
import case01finalImg from '@/src/assets/media/case01final.webp';
import case02startImg from '@/src/assets/media/case02start.webp';
import case02finalImg from '@/src/assets/media/case02final.webp';
import case03startImg from '@/src/assets/media/case03start.webp';
import case03finalImg from '@/src/assets/media/case03final.webp';
import case04startImg from '@/src/assets/media/case04start.webp';
import case04finalImg from '@/src/assets/media/case04final.webp';
import case05startImg from '@/src/assets/media/case05start.webp';
import case05finalImg from '@/src/assets/media/case05final.webp';

import mrasulImg from '@/src/assets/media/mrasul.webp';
import siyadatnabievnaImg from '@/src/assets/media/siyadatnabievna.webp';
import shapiImg from '@/src/assets/media/shapi.webp';
import osmanImg from '@/src/assets/media/osman.webp';

import review1Img from '@/src/assets/media/review1.webp';
import review2Img from '@/src/assets/media/review2.webp';
import review3Img from '@/src/assets/media/review3.webp';
import review4Img from '@/src/assets/media/review4.webp';
import review5Img from '@/src/assets/media/review5.webp';

import avatarRuslan from '@/src/assets/media/avatar-ruslan.webp';
import avatarKhadija from '@/src/assets/media/avatar-khadija.webp';

export type MediaImage = StaticImageData;
export type BookingIntent = 'chief-consultation' | 'diagnostics-plan';

export interface HeroSlide {
  id: string;
  image: MediaImage;
  alt: string;
  caption: string;
  objectPosition: string;
}

export interface QuizJawOption {
  id: JawSelection;
  title: string;
  subtitle: string;
  image: MediaImage;
  imageAlt: string;
}

export interface QuizConditionOption {
  id: ConditionSelection;
  title: string;
  subtitle: string;
  image: MediaImage;
  imageAlt: string;
}

export interface QuizGiftItem {
  id: 'consultation' | 'medical-plan' | 'financial-plan';
  title: string;
  note: string;
  valueLabel: string;
}

export interface ProtocolMethod {
  id: 'all-on-4' | 'all-on-6';
  title: string;
  subtitle: string;
  implantsLabel: string;
  crownsLabel: string;
  timelineLabel: string;
  plainExplanation: string;
  bestFor: string;
  highlights: string[];
  image: MediaImage;
  imageAlt: string;
}

export interface RestorationDay {
  dayLabel: string;
  title: string;
  description: string;
}

export interface PricingTier {
  id: 'budget' | 'optimal' | 'premium';
  tierLabel: string;
  brand: string;
  origin: string;
  countryCode: 'KR' | 'DE' | 'CH';
  featured?: boolean;
  priceAllOn4: string;
  priceAllOn6: string;
  includedBase: string[];
  implantsLabel4: string;
  implantsLabel6: string;
  image: MediaImage;
  imageAlt: string;
  ctaLabel: string;
}

export interface PatientCase {
  id: string;
  patientLabel: string;
  shortName: string;
  protocolLabel: string;
  timelineLabel: string;
  doctorName: string;
  beforeTitle: string;
  beforeText: string;
  afterTitle: string;
  afterText: string;
  beforeImage: MediaImage;
  beforeImageAlt: string;
  afterImage: MediaImage;
  afterImageAlt: string;
  isClinical3d?: boolean;
  objectPosition?: string;
}

export interface TrustMetricItem {
  id: 'patients' | 'rating';
  value: string;
  title: string;
  description: string;
  footnote: string;
}

export interface ProdoctorovAwardInfo {
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  years: string[];
  headline: string;
  subtitle: string;
  rating: string;
  profileHref: string;
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  rating: string;
  reviewsCount: string;
  casesCount: string;
  bio: string;
  quote: string;
  offerLabel: string;
  defaultIntent: BookingIntent;
  image: MediaImage;
  imageAlt: string;
}

export interface VideoChapter {
  time: string;
  label: string;
  transcript: string;
}

export interface VideoReview {
  id: string;
  title: string;
  rating: number;
  protocolName: string;
  doctorName: string;
  timelineLabel: string;
  headline: string;
  image: MediaImage;
  videoUrl: string;
}

export interface TextReview {
  id: string;
  author: string;
  rating: number;
  avatar: MediaImage;
  protocolName: string;
  doctorName: string;
  dateLabel: string;
  beforeAfter: string;
  body: string;
}

export interface ClinicLocation {
  id: string;
  label: string;
  fullAddress: string;
  shortAddress: string;
  hours: string;
  landmark: string;
  parking: string;
  focus: string;
  features: string[];
  interiorImage: MediaImage;
  interiorAlt: string;
  mapHref: string;
  twogisHref: string;
}

export interface ReviewPlatform {
  id: string;
  name: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  rating: string;
  reviewsCount: string;
  href: string;
}

export const CLINIC_INFO = {
  brandName: 'МетаДент',
  phoneDisplay: '+7 (928) 045-10-94',
  phoneHref: 'tel:+79280451094',
  whatsappDigits: '79280451094',
  address: 'г. Махачкала · ул. Титова, 2 / ул. Магомедтагирова, 49',
  heroImage: slider1Img,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: slider1Img,
    alt: 'Восстановленная естественная улыбка пациента клиники МетаДент — фото 1',
    caption: 'Естественная несъёмная улыбка за 2–3 дня · All-on-4',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'slide-2',
    image: slider2Img,
    alt: 'Восстановленная улыбка пациента после имплантации в клинике МетаДент — фото 2',
    caption: 'Прочная опора и уверенное жевание · All-on-6',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'slide-3',
    image: slider3Img,
    alt: 'Открытая естественная улыбка пациента клиники МетаДент — фото 3',
    caption: 'Фиксированная цена и план до начала лечения',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'slide-4',
    image: slider4Img,
    alt: 'Результат имплантации All-on-4 / All-on-6 в клинике МетаДент — фото 4',
    caption: 'Без съёмных пластин — зубы ощущаются как свои',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'slide-5',
    image: slider5Img,
    alt: 'Улыбка пациента после тотального восстановления зубов в клинике МетаДент — фото 5',
    caption: 'Бережная установка под современной анестезией',
    objectPosition: 'object-[50%_20%]',
  },
];

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'titova',
    label: 'Филиал на Титова',
    fullAddress: 'г. Махачкала, ул. Титова, 2',
    shortAddress: 'ул. Титова, 2',
    hours: 'Ежедневно, 09:00–19:00',
    landmark: 'В 50 метрах от ЦУМа',
    parking: 'Бесплатная парковка у входа',
    focus: 'Личный приём главного врача, план лечения и рассрочка',
    features: [
      'Бесплатный осмотр, план лечения и фиксация сметы',
      'Личный приём главного врача и рассрочка',
    ],
    interiorImage: titovafasadImg,
    interiorAlt: 'Фасад клиники МетаДент в Махачкале на ул. Титова, 2',
    mapHref:
      'https://yandex.ru/maps/?text=%D0%9C%D0%B0%D1%85%D0%B0%D1%87%D0%BA%D0%B0%D0%BB%D0%B0%2C%20%D1%83%D0%BB.%20%D0%A2%D0%B8%D1%82%D0%BE%D0%B2%D0%B0%2C%202',
    twogisHref:
      'https://2gis.ru/mahachkala/search/%D0%9C%D0%B0%D1%85%D0%B0%D1%87%D0%BA%D0%B0%D0%BB%D0%B0%2C%20%D1%83%D0%BB.%20%D0%A2%D0%B8%D1%82%D0%BE%D0%B2%D0%B0%2C%202',
  },
  {
    id: 'magomedtagirova',
    label: 'Филиал на Магомедтагирова',
    fullAddress: 'г. Махачкала, ул. Магомедтагирова, 49',
    shortAddress: 'ул. Магомедтагирова, 49',
    hours: 'Пн–Сб, 09:00–19:00',
    landmark: 'Удобный подъезд со стороны пр. Акушинского',
    parking: 'Собственная парковка у клиники',
    focus: 'Хирургический блок имплантологии, ортопедия и 3D-сканер',
    features: [
      'Хирургический блок имплантологии и 3D-сканер',
      'Бесплатный осмотр и фиксация сметы в договоре',
    ],
    interiorImage: tagirovafasadImg,
    interiorAlt: 'Фасад клиники МетаДент в Махачкале на ул. Магомедтагирова, 49',
    mapHref:
      'https://yandex.ru/maps/?text=%D0%9C%D0%B0%D1%85%D0%B0%D1%87%D0%BA%D0%B0%D0%BB%D0%B0%2C%20%D1%83%D0%BB.%20%D0%9C%D0%B0%D0%B3%D0%BE%D0%BC%D0%B5%D0%B4%D1%82%D0%B0%D0%B3%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%2C%2049',
    twogisHref:
      'https://2gis.ru/mahachkala/search/%D0%9C%D0%B0%D1%85%D0%B0%D1%87%D0%BA%D0%B0%D0%BB%D0%B0%2C%20%D1%83%D0%BB.%20%D0%9C%D0%B0%D0%B3%D0%BE%D0%BC%D0%B5%D0%B4%D1%82%D0%B0%D0%B3%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%2C%2049',
  },
];

export const HERO_TRUST_POINTS = [
  {
    value: '2–3 дня',
    label: 'Новые несъёмные зубы',
  },
  {
    value: '9–10 лет',
    label: 'Стаж ведущих врачей',
  },
  {
    value: '0 ₽',
    label: 'Консультация и план',
  },
  {
    value: '5.0 ★',
    label: '550+ отзывов пациентов',
  },
];

export const QUIZ_JAW_OPTIONS: QuizJawOption[] = [
  {
    id: 'upper',
    title: 'Верхняя челюсть',
    subtitle: 'Ровная линия улыбки и чёткая речь',
    image: verhImg,
    imageAlt: 'Иллюстрация верхней челюсти',
  },
  {
    id: 'lower',
    title: 'Нижняя челюсть',
    subtitle: 'Надёжная фиксация при еде и разговоре',
    image: nizImg,
    imageAlt: 'Иллюстрация нижней челюсти',
  },
  {
    id: 'both',
    title: 'Обе челюсти',
    subtitle: 'Полная улыбка и прикус под ключ',
    image: vseImg,
    imageAlt: 'Иллюстрация верхней и нижней челюстей',
  },
];

export const QUIZ_CONDITION_OPTIONS: QuizConditionOption[] = [
  {
    id: 'no-teeth',
    title: 'Нет всех или почти всех зубов',
    subtitle: 'Восстановим ряд на 4 или 6 опорах',
    image: netuImg,
    imageAlt: 'Иллюстрация челюсти без зубов',
  },
  {
    id: 'loose-damaged',
    title: 'Зубы разрушены или старые мосты',
    subtitle: 'Удаление и имплантация в один этап',
    image: slomanImg,
    imageAlt: 'Иллюстрация разрушенных зубов',
  },
  {
    id: 'removable-denture',
    title: 'Ношу съёмный протез',
    subtitle: 'Переход на несъёмные зубы за 2–3 дня',
    image: protezImg,
    imageAlt: 'Иллюстрация съёмного протеза',
  },
];

export const QUIZ_GIFTS: QuizGiftItem[] = [
  {
    id: 'consultation',
    title: 'Консультация и осмотр',
    note: 'Лично у главного врача',
    valueLabel: '0 ₽',
  },
  {
    id: 'medical-plan',
    title: 'Медицинский план',
    note: 'All-on-4 или All-on-6 под вашу кость',
    valueLabel: 'Бесплатно',
  },
  {
    id: 'financial-plan',
    title: 'Финансовый расчёт',
    note: 'Точная цена с фиксацией в договоре',
    valueLabel: 'Бесплатно',
  },
];

export const RESTORATION_TIMELINE: RestorationDay[] = [
  {
    dayLabel: 'День 1',
    title: 'Бесплатный осмотр и 3D-план',
    description: 'Главврач подбирает метод и фиксирует цену.',
  },
  {
    dayLabel: 'День 2',
    title: 'Установка 4 или 6 имплантов',
    description: 'Без боли, чаще без наращивания кости.',
  },
  {
    dayLabel: 'День 3',
    title: 'Фиксация несъёмной улыбки',
    description: 'Уходите с ровными зубами, которые не нужно снимать.',
  },
];

export const PAIN_FREE_DISCLAIMER = {
  title: 'All-on-4 и All-on-6 — это быстро, качественно и без боли',
  description:
    'Мы работаем строго по международным хирургическим протоколам с использованием современных сертифицированных анестетиков. Во время установки вы не чувствуете боли, а восстановление проходит спокойно под контролем лечащего врача.',
};

export const PROTOCOL_METHODS: ProtocolMethod[] = [
  {
    id: 'all-on-4',
    title: 'Всё на 4 (All-on-4)',
    subtitle: 'Весь зубной ряд на 4 титановых опорах',
    implantsLabel: '4 импланта',
    crownsLabel: '12 несъёмных зубов',
    timelineLabel: '2–3 дня',
    plainExplanation:
      'Вместо импланта под каждый зуб устанавливаются 4 титановые опоры (две вертикально и две под углом) — сверху фиксируется цельный несъёмный ряд.',
    bestFor:
      'Часто подходит при нехватке объёма кости без костной пластики и для быстрого перехода со съёмного протеза.',
    highlights: [
      'Чаще всего без наращивания костной ткани',
      'Несъёмная ровная улыбка уже через 2–3 дня',
      'Оптимальная стоимость восстановления всей челюсти',
    ],
    image: allon4Img,
    imageAlt: 'Протокол имплантации Всё на 4 (All-on-4)',
  },
  {
    id: 'all-on-6',
    title: 'Всё на 6 (All-on-6)',
    subtitle: 'Усиленная опора на 6 титановых имплантах',
    implantsLabel: '6 имплантов',
    crownsLabel: '14 несъёмных зубов',
    timelineLabel: '2–3 дня',
    plainExplanation:
      'Две дополнительные титановые опоры в жевательной зоне распределяют нагрузку максимально равномерно — для повышенной прочности на долгие годы.',
    bestFor:
      'Рекомендуется при активной жевательной нагрузке, достаточном объёме кости и желании получить расширенный ряд до 14 коронок.',
    highlights: [
      'Свободное и комфортное жевание любой пищи',
      'Расширенный зубной ряд — до 14 коронок',
      'Максимальный запас прочности конструкции',
    ],
    image: allon6Img,
    imageAlt: 'Протокол имплантации Всё на 6 (All-on-6)',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'budget',
    tierLabel: 'Базовый вариант',
    brand: 'SnucOne',
    origin: 'Южная Корея',
    countryCode: 'KR',
    priceAllOn4: '210 000 ₽',
    priceAllOn6: '260 000 ₽',
    implantsLabel4: '4 имплантата SnucOne',
    implantsLabel6: '6 имплантатов SnucOne',
    includedBase: [
      'Несъёмный адаптационный протез',
      'Работа хирурга-имплантолога и ортопеда',
      'Современная анестезия, осмотр и 3D-план',
    ],
    image: allonsnuconeImg,
    imageAlt: 'Южнокорейская система имплантации SnucOne',
    ctaLabel: 'Рассчитать цену',
  },
  {
    id: 'optimal',
    tierLabel: 'Оптимальный выбор',
    brand: 'Medentika',
    origin: 'Германия',
    countryCode: 'DE',
    featured: true,
    priceAllOn4: '230 000 ₽',
    priceAllOn6: '290 000 ₽',
    implantsLabel4: '4 имплантата Medentika',
    implantsLabel6: '6 имплантатов Medentika',
    includedBase: [
      'Несъёмный адаптационный протез',
      'Личное ведение ведущего хирурга-ортопеда',
      'Ускоренное приживление даже при мягкой кости',
    ],
    image: allonmedentikaImg,
    imageAlt: 'Немецкая система имплантации Medentika',
    ctaLabel: 'Выбрать оптимальный',
  },
  {
    id: 'premium',
    tierLabel: 'Премиальный класс',
    brand: 'Straumann',
    origin: 'Швейцария',
    countryCode: 'CH',
    priceAllOn4: '350 000 ₽',
    priceAllOn6: '430 000 ₽',
    implantsLabel4: '4 имплантата Straumann',
    implantsLabel6: '6 имплантатов Straumann',
    includedBase: [
      'Несъёмный адаптационный протез «подкова»',
      'Личное ведение ведущего хирурга-ортопеда',
      'Международный паспорт и договор с гарантией',
    ],
    image: allonstraumannImg,
    imageAlt: 'Швейцарская премиальная система имплантации Straumann',
    ctaLabel: 'Рассчитать цену',
  },
];

export const ISLAMIC_INSTALLMENT = {
  eyebrow: 'Прямая рассрочка от клиники «МетаДент»',
  title: 'Рассрочка по нормам ислама — без банков, процентов и скрытых комиссий',
  subtitle:
    'Оформляется напрямую по договору с клиникой в день консультации. Без обращения в банки, без пеней, штрафов и переплат.',
  terms: [
    {
      value: '0%',
      label: 'Без переплат',
      note: 'Чистая стоимость по договору без процентов и пеней',
    },
    {
      value: '30%',
      label: 'Первый взнос',
      note: 'Вносится при старте — начинаете восстановление сразу',
    },
    {
      value: '6 мес.',
      label: 'Срок оплаты',
      note: 'Остаток делится равными удобными платежами',
    },
  ],
};

export const PATIENT_CASES: PatientCase[] = [
  {
    id: 'case-1',
    patientLabel: 'Случай №1',
    shortName: 'Случай №1',
    protocolLabel: 'All-on-4 · Полное восстановление',
    timelineLabel: 'За 3 дня',
    doctorName: 'Магомедов Мухаммадрасул',
    beforeTitle: 'Ситуация До',
    beforeText:
      'Отсутствие жевательных зубов и разрушенные остатки мешали нормально принимать пищу и свободно улыбаться.',
    afterTitle: 'Результат После за 3 дня',
    afterText:
      'Установили импланты за один визит без костной пластики и на 3-й день зафиксировали естественный несъёмный зубной ряд.',
    beforeImage: case05startImg,
    beforeImageAlt: 'Случай №1 — ситуация до имплантации',
    afterImage: case05finalImg,
    afterImageAlt: 'Случай №1 — результат после имплантации',
    objectPosition: 'object-center',
  },
  {
    id: 'case-2',
    patientLabel: 'Случай №2',
    shortName: 'Случай №2',
    protocolLabel: 'All-on-6 · Восстановление челюсти',
    timelineLabel: 'За 3 дня',
    doctorName: 'Магомедов Шапи',
    beforeTitle: 'Ситуация До',
    beforeText:
      'Несколько лет приходилось обходиться съёмной пластиной: протез натирал дёсны и смещался при разговоре и еде.',
    afterTitle: 'Результат После за 3 дня',
    afterText:
      'Бережно установили 6 титановых опор под современной анестезией и зафиксировали прочную несъёмную конструкцию.',
    beforeImage: case01startImg,
    beforeImageAlt: 'Случай №2 — ситуация до имплантации',
    afterImage: case01finalImg,
    afterImageAlt: 'Случай №2 — результат после имплантации',
    objectPosition: 'object-center',
  },
  {
    id: 'case-3',
    patientLabel: 'Случай №3',
    shortName: 'Случай №3',
    protocolLabel: 'All-on-4 · Несъёмное протезирование',
    timelineLabel: 'За 2 дня',
    doctorName: 'Султанов Осман',
    beforeTitle: 'Ситуация До',
    beforeText:
      'Старые мостовидные конструкции расшатались вместе с опорными зубами — требовалось быстрое несъёмное решение.',
    afterTitle: 'Результат После за 2 дня',
    afterText:
      'Удалили несостоятельные зубы и уже на 2-й день зафиксировали ровный, естественный по оттенку и форме зубной ряд.',
    beforeImage: case02startImg,
    beforeImageAlt: 'Случай №3 — ситуация до имплантации',
    afterImage: case02finalImg,
    afterImageAlt: 'Случай №3 — результат после имплантации',
    objectPosition: 'object-center',
  },
  {
    id: 'case-4',
    patientLabel: 'Случай №4',
    shortName: 'Случай №4',
    protocolLabel: 'All-on-6 · Обе челюсти',
    timelineLabel: 'За 3 дня',
    doctorName: 'Магомедов Мухаммадрасул',
    beforeTitle: 'Ситуация До',
    beforeText:
      'Выраженная стираемость, подвижность оставшихся зубов и потеря жевательной функции снижали комфорт в повседневной жизни.',
    afterTitle: 'Результат После за 3 дня',
    afterText:
      'Восстановили высоту прикуса, естественную эстетику улыбки и полноценную жевательную опору на 6 имплантах.',
    beforeImage: case03startImg,
    beforeImageAlt: 'Случай №4 — ситуация до имплантации',
    afterImage: case03finalImg,
    afterImageAlt: 'Случай №4 — результат после имплантации',
    objectPosition: 'object-center',
  },
  {
    id: 'case-5',
    patientLabel: 'Случай №5',
    shortName: 'Случай №5',
    protocolLabel: 'All-on-4 · Эстетика и прикус',
    timelineLabel: 'За 3 дня',
    doctorName: 'Султанов Осман',
    beforeTitle: 'Ситуация До',
    beforeText:
      'Множественные сколы, старые коронки и отсутствие опоры в боковых отделах не давали нормально пережёвывать пищу.',
    afterTitle: 'Результат После за 3 дня',
    afterText:
      'Провели комплексную имплантацию за один этап и зафиксировали аккуратный несъёмный протез, ощущающийся как свои зубы.',
    beforeImage: case04startImg,
    beforeImageAlt: 'Случай №5 — ситуация до имплантации',
    afterImage: case04finalImg,
    afterImageAlt: 'Случай №5 — результат после имплантации',
    objectPosition: 'object-center',
  },
];

export const WARRANTY_TRUST_FEATURE = {
  eyebrow: 'Официальная защита пациента',
  title: 'Гарантия на импланты с договором',
  description:
    'Устанавливаем только оригинальные сертифицированные импланты Южной Кореи, Германии и Швейцарии с индивидуальным паспортом на каждую опору. Все гарантийные обязательства и итоговая стоимость фиксируются в официальном договоре до начала лечения.',
  points: [
    'Оригинальный паспорт на каждый имплант',
    'Договор с фиксированной сметой без доплат',
    'Плановое наблюдение после установки',
  ],
};

export const TRUST_METRICS: TrustMetricItem[] = [
  {
    id: 'patients',
    value: '3 500+',
    title: 'Тысячи довольных пациентов',
    description:
      'Многолетняя практика имплантации в Махачкале — к нам приходят по рекомендациям родных и знакомых.',
    footnote: 'Восстановленные улыбки за 2–3 дня',
  },
  {
    id: 'rating',
    value: '5.0',
    title: 'Рейтинг на независимых площадках',
    description:
      'Максимальная оценка подтверждена сотнями реальных проверенных отзывов на открытых порталах.',
    footnote: 'ПроДокторов · Яндекс.Карты · 2ГИС',
  },
];

export const PRODOCTOROV_AWARD: ProdoctorovAwardInfo = {
  logoSrc: '/assets/aistudio/prodoctorov_3378e1a1.svg',
  logoWidth: 163,
  logoHeight: 24,
  years: ['2025', '2026'],
  headline: 'Лучшая клиника Дагестана 2025 и 2026 г.',
  subtitle:
    'Два года подряд «МетаДент» получает премию портала «ПроДокторов» по итогам независимого голосования и проверенных отзывов пациентов.',
  rating: '5.0',
  profileHref: 'https://prodoctorov.ru/mahachkala/lpu/',
  ctaLabel: 'Открыть профиль на ПроДокторов',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pain',
    question: 'Будет ли больно во время установки имплантов?',
    answer:
      'Нет. Процедура проходит под современной местной анестезией — вы не чувствуете боли, только лёгкое прикосновение. После визита врач выдаёт чёткую схему восстановления, чтобы первые дни прошли спокойно.',
  },
  {
    id: 'faq-age',
    question: 'Мне за 60 (или ищу для родителей 70+) — приживутся ли импланты?',
    answer:
      'Возраст сам по себе не является противопоказанием: большинство наших пациентов All-on-4 и All-on-6 — люди от 50 до 76 лет. На бесплатном осмотре главный врач проверит состояние кости и здоровье, чтобы подобрать безопасный протокол.',
  },
  {
    id: 'faq-bone',
    question: 'Мне говорили, что мало кости — подойдёт ли «Всё на 4»?',
    answer:
      'Именно для таких случаев и создан протокол All-on-4: задние импланты ставятся под точным углом в плотные участки кости, поэтому в 9 из 10 случаев удаётся обойтись без долгой костной пластики.',
  },
  {
    id: 'faq-temp-perm',
    question: 'Зубы через 2–3 дня уже постоянные или временные?',
    answer:
      'Говорим честно: через 2–3 дня вы получаете прочный несъёмный адаптационный протез — он выглядит естественно, не снимается и позволяет мягко жевать. После полного приживления имплантов (через 4–6 месяцев) его заменяют на постоянный.',
  },
  {
    id: 'faq-price',
    question: 'Почему цену называют после осмотра и есть ли рассрочка?',
    answer:
      'Стоимость зависит от объёма кости, необходимости удалений и выбранной системы имплантов (Южная Корея, Германия или Швейцария). После бесплатного осмотра вы получите фиксированную смету под ключ и варианты поэтапной оплаты.',
  },
  {
    id: 'faq-consult',
    question: 'Если я приду на бесплатную консультацию, меня будут заставлять лечиться?',
    answer:
      'Никакого давления. Консультация врача, медицинский и финансовый план ни к чему вас не обязывают — вы спокойно забираете расчёт домой и обсуждаете его с семьёй.',
  },
];

export const CHIEF_DOCTOR: DoctorProfile = {
  id: 'dr-magomedov-m',
  name: 'Магомедов Мухаммадрасул Гаджиевич',
  role: 'Хирург-ортопед',
  experience: 'Стаж 9 лет',
  rating: '5.0',
  reviewsCount: '320+ отзывов',
  casesCount: '900+ челюстей',
  bio: 'Специализируется на полном восстановлении зубного ряда по протоколам All-on-4 и All-on-6. Лично проводит диагностику, составляет пошаговый план и ведёт пациента до идеальной улыбки.',
  quote: 'Честно покажу на снимке, как вернуть зубы за 2–3 дня безопасно и с понятной ценой.',
  offerLabel: 'Бесплатная консультация',
  defaultIntent: 'chief-consultation',
  image: mrasulImg,
  imageAlt: 'Хирург-ортопед клиники МетаДент Магомедов Мухаммадрасул Гаджиевич',
};

export interface QuizChiefDoctor {
  name: string;
  role: string;
  initials: string;
  experience: string;
  rating: string;
  reviewsCount: string;
  image?: MediaImage;
  imageAlt: string;
}

export const QUIZ_CHIEF_DOCTOR: QuizChiefDoctor = {
  name: 'Абдулмуслимова Сиядат Набиевна',
  role: 'Главный врач',
  initials: 'АС',
  experience: 'Стаж 20 лет',
  rating: '5.0',
  reviewsCount: 'более 200 отзывов',
  image: siyadatnabievnaImg,
  imageAlt: 'Главный врач клиники МетаДент Абдулмуслимова Сиядат Набиевна',
};

export const DOCTORS: DoctorProfile[] = [
  CHIEF_DOCTOR,
  {
    id: 'dr-magomedov-sh',
    name: 'Магомедов Шапи Рамазанович',
    role: 'Хирург-имплантолог',
    experience: 'Стаж 10 лет',
    rating: '5.0',
    reviewsCount: '270+ отзывов',
    casesCount: '1 000+ довольных пациентов',
    bio: 'Выполняет бережную установку имплантов даже при сложной анатомии и нехватке костной ткани. Работает по малоинвазивным протоколам с быстрым и спокойным восстановлением.',
    quote: 'Главное в имплантации — точность расчёта, бережная работа и спокойствие пациента.',
    offerLabel: 'Записаться к имплантологу',
    defaultIntent: 'chief-consultation',
    image: shapiImg,
    imageAlt: 'Хирург-имплантолог клиники МетаДент Магомедов Шапи Рамазанович',
  },
  {
    id: 'dr-sultanov-o',
    name: 'Султанов Осман Магарамович',
    role: 'Стоматолог-ортопед',
    experience: 'Стаж 9 лет',
    rating: '5.0',
    reviewsCount: '180+ отзывов',
    casesCount: '500+ протезов',
    bio: 'Отвечает за естественную эстетику улыбки, точный прикус и лёгкую дикцию на несъёмных протезах All-on-4 и All-on-6. Моделирует форму и оттенок зубов в 3D до фиксации.',
    quote: 'Новые зубы должны ощущаться как свои с первых дней — без тяжести и дискомфорта.',
    offerLabel: 'Записаться к ортопеду',
    defaultIntent: 'diagnostics-plan',
    image: osmanImg,
    imageAlt: 'Стоматолог-ортопед клиники МетаДент Султанов Осман Магарамович',
  },
];

export const VIDEO_REVIEWS: VideoReview[] = [
  {
    id: 'video-5',
    title: 'Видеоотзыв №1',
    rating: 5,
    protocolName: 'Всё на 4 · All-on-4',
    doctorName: 'Магомедов Шапи',
    timelineLabel: 'Зубы за 3 дня',
    headline: '«Спустя несколько месяцев вообще забыли о протезе — комфортно жевать любую еду»',
    image: review5Img,
    videoUrl: '/videos/review5.mp4',
  },
  {
    id: 'video-1',
    title: 'Видеоотзыв №2',
    rating: 5,
    protocolName: 'Всё на 4 · All-on-4',
    doctorName: 'Магомедов Мухаммадрасул',
    timelineLabel: 'Зубы за 3 дня',
    headline: '«Сняла съёмный протез навсегда — снова спокойно ем и свободно улыбаюсь»',
    image: review1Img,
    videoUrl: '/videos/review1.mp4',
  },
  {
    id: 'video-2',
    title: 'Видеоотзыв №3',
    rating: 5,
    protocolName: 'Всё на 6 · All-on-6',
    doctorName: 'Магомедов Шапи',
    timelineLabel: 'Улыбка за 3 дня',
    headline: '«Долго боялись имплантации, а на деле даже не почувствовали боли»',
    image: review2Img,
    videoUrl: '/videos/review2.mp4',
  },
  {
    id: 'video-3',
    title: 'Видеоотзыв №4',
    rating: 5,
    protocolName: 'Всё на 4 · All-on-4',
    doctorName: 'Султанов Осман',
    timelineLabel: 'Зубы за 2–3 дня',
    headline: '«За пару дней вернули ровный несъёмный ряд — зубы ощущаются как свои»',
    image: review3Img,
    videoUrl: '/videos/review3.mp4',
  },
  {
    id: 'video-4',
    title: 'Видеоотзыв №5',
    rating: 5,
    protocolName: 'Всё на 6 · All-on-6',
    doctorName: 'Магомедов Мухаммадрасул',
    timelineLabel: 'Улыбка за 3 дня',
    headline: '«На консультации всё объяснили просто и понятно — итоговая цена не изменилась»',
    image: review4Img,
    videoUrl: '/videos/review4.mp4',
  },
];

export const TEXT_REVIEWS: TextReview[] = [
  {
    id: 'rev-1',
    author: 'Руслан Д.',
    rating: 5,
    avatar: avatarRuslan,
    protocolName: 'All-on-4 · Верхняя челюсть',
    doctorName: 'Магомедов Мухаммадрасул',
    dateLabel: 'Окт 2026',
    beforeAfter: 'Боялся операции 5 лет → ем всё как своими зубами',
    body: 'Честно, до последнего боялся даже садиться в кресло — начитался страшилок про боль и отёки, поэтому 5 лет мучился со съёмной пластиной. В итоге зря переживал: под анестезией вообще ничего не болело, только лёгкое давление. На 3-й день закрепили зубы, а сейчас спустя 3 месяца вообще забыл, что это протез — спокойно ем мясо, хинкал, яблоки, как своими.',
  },
  {
    id: 'rev-2',
    author: 'Хадижа Р.',
    rating: 5,
    avatar: avatarKhadija,
    protocolName: 'All-on-6 · Обе челюсти',
    doctorName: 'Султанов Осман',
    dateLabel: 'Сен 2026',
    beforeAfter: 'Переживала за привыкание → через 3 месяца как родные',
    body: 'Больше всего боялась, что новые зубы будут ощущаться чужими, мешать говорить или натирать. Первые 4–5 дней действительно привыкала к прикусу и речи, но врач всё аккуратно подкорректировал. Сейчас прошло 3 месяца — вообще не чувствую никакой разницы со своими зубами, спокойно жую с обеих сторон и впервые за годы не прикрываю рот, когда смеюсь.',
  },
];

export const REVIEW_PLATFORMS: ReviewPlatform[] = [
  {
    id: 'yandex-maps',
    name: 'Яндекс.Карты',
    logoSrc: '/assets/aistudio/yandex_e684c488.svg',
    logoWidth: 82,
    logoHeight: 24,
    rating: '5.0',
    reviewsCount: '310+ отзывов',
    href: 'https://yandex.ru/maps/?text=%D0%9C%D0%B0%D1%85%D0%B0%D1%87%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%9C%D0%B5%D1%82%D0%B0%D0%94%D0%B5%D0%BD%D1%82',
  },
  {
    id: '2gis',
    name: '2ГИС',
    logoSrc: '/assets/aistudio/2gis_f53ea40c.svg',
    logoWidth: 87,
    logoHeight: 24,
    rating: '5.0',
    reviewsCount: '240+ отзывов',
    href: 'https://2gis.ru/mahachkala/search/%D0%9C%D0%B5%D1%82%D0%B0%D0%94%D0%B5%D0%BD%D1%82',
  },
];

export const LEGAL_INFO = {
  entity: 'ООО «Метадент» · ИНН 0572032761 · ОГРН 1230500002842',
  soleProprietor: 'Алидибиров Махач Рашидбегович',
  license: 'Лицензия № Л041-01172-05/00663623',
  disclaimer: 'ИМЕЮТСЯ ПРОТИВОПОКАЗАНИЯ. ТРЕБУЕТСЯ КОНСУЛЬТАЦИЯ СПЕЦИАЛИСТА',
  links: [
    {
      id: 'privacy',
      href: '/privacy',
      label: 'Политика конфиденциальности',
    },
    {
      id: 'personal-data',
      href: '/personal-data',
      label: 'Согласие на обработку персональных данных',
    },
    {
      id: 'cookies',
      href: '/cookies',
      label: 'Политика использования cookie',
    },
    {
      id: 'terms',
      href: '/terms',
      label: 'Пользовательское соглашение',
    },
    {
      id: 'legal-info',
      href: '/legal-info',
      label: 'Сведения о медицинской организации',
    },
  ],
};
