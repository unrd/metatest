import Image from 'next/image';

export type CountryCode = 'KR' | 'DE' | 'CH';

const FLAG_META: Record<CountryCode, {src: string; alt: string}> = {
  KR: {src: '/assets/flags/kr.svg', alt: 'Флаг Южной Кореи'},
  DE: {src: '/assets/flags/de.svg', alt: 'Флаг Германии'},
  CH: {src: '/assets/flags/ch.svg', alt: 'Флаг Швейцарии'},
};

interface CountryFlagProps {
  code: CountryCode;
}

export default function CountryFlag({code}: CountryFlagProps) {
  const flag = FLAG_META[code];
  return (
    <Image
      src={flag.src}
      alt={flag.alt}
      width={24}
      height={16}
      referrerPolicy="no-referrer"
      className="w-6 h-4 rounded-[3px] shrink-0 object-cover shadow-2xs"
    />
  );
}
