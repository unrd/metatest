export type JawSelection = 'upper' | 'lower' | 'both';

export type ConditionSelection = 'no-teeth' | 'loose-damaged' | 'removable-denture';

export interface ProtocolRecommendation {
  recommendedMethod: 'All-on-4' | 'All-on-6' | 'All-on-4 или All-on-6';
  timeline: string;
  summary: string;
  jawLabel: string;
  conditionLabel: string;
}

const JAW_LABELS: Record<JawSelection, string> = {
  upper: 'Верхняя челюсть',
  lower: 'Нижняя челюсть',
  both: 'Обе челюсти',
};

const CONDITION_LABELS: Record<ConditionSelection, string> = {
  'no-teeth': 'Нет всех или почти всех зубов',
  'loose-damaged': 'Зубы разрушены, шатаются или старые мосты',
  'removable-denture': 'Ношу съёмный протез',
};

export function getJawLabel(jaw: JawSelection): string {
  return JAW_LABELS[jaw];
}

export function getConditionLabel(condition: ConditionSelection): string {
  return CONDITION_LABELS[condition];
}

export function recommendProtocol(
  jaw: JawSelection,
  condition: ConditionSelection
): ProtocolRecommendation {
  const jawLabel = getJawLabel(jaw);
  const conditionLabel = getConditionLabel(condition);

  if (condition === 'no-teeth') {
    return {
      recommendedMethod: jaw === 'lower' ? 'All-on-4' : 'All-on-4 или All-on-6',
      timeline: 'Несъёмная улыбка за 2–3 дня',
      summary:
        'Восстановим весь зубной ряд на 4 или 6 имплантах — в большинстве случаев без костной пластики.',
      jawLabel,
      conditionLabel,
    };
  }

  if (condition === 'removable-denture') {
    return {
      recommendedMethod: 'All-on-4',
      timeline: 'Переход на несъёмные зубы за 2–3 дня',
      summary:
        'Заменим съёмный протез на надёжную несъёмную конструкцию, которая не натирает и не смещается.',
      jawLabel,
      conditionLabel,
    };
  }

  return {
    recommendedMethod: jaw === 'both' ? 'All-on-6' : 'All-on-4 или All-on-6',
    timeline: 'Удаление и имплантация за 1 визит',
    summary:
      'Бережно удалим разрушенные зубы или старые мосты и зафиксируем несъёмную улыбку за 2–3 дня.',
    jawLabel,
    conditionLabel,
  };
}

export function buildQuizWhatsAppMessage(
  jaw: JawSelection,
  condition: ConditionSelection
): string {
  const recommendation = recommendProtocol(jaw, condition);
  return [
    'Здравствуйте! Прошёл(а) расчёт имплантации All-on-4 / All-on-6 на сайте «МетаДент».',
    `Челюсть: ${recommendation.jawLabel}.`,
    `Ситуация: ${recommendation.conditionLabel}.`,
    'Хочу записаться на бесплатную консультацию главного врача и получить медицинский и финансовый план.',
  ].join(' ');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanDigits}?text=${encodedText}`;
}
