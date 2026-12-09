export interface ResolvedVideoSource {
  url: string;
  mimeType: string | undefined;
  extension: string | null;
}

const VIDEO_MIME_BY_EXT: Record<string, string> = {
  mp4: 'video/mp4',
  m4v: 'video/mp4',
  webm: 'video/webm',
  mov: 'video/quicktime',
  ogg: 'video/ogg',
  ogv: 'video/ogg',
};

/**
 * Проверяет корректность URL видеофайла (относительный путь `/...` или http/https)
 * и определяет подходящий MIME-тип для HTML5 `<video><source /></video>`.
 */
export function resolveVideoSource(rawUrl?: string | null): ResolvedVideoSource | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const isSafeRelative = trimmed.startsWith('/') && !trimmed.startsWith('//');
  const isSafeHttp = /^https?:\/\/.+/i.test(trimmed);
  if (!isSafeRelative && !isSafeHttp) {
    return null;
  }

  // Убираем query-параметры и hash для точного извлечения расширения файла
  const pathOnly = trimmed.split(/[?#]/)[0] ?? '';
  const lastSegment = pathOnly.split('/').pop() ?? '';
  const dotIdx = lastSegment.lastIndexOf('.');
  const extension = dotIdx > 0 ? lastSegment.slice(dotIdx + 1).toLowerCase() : null;

  // Если расширение явно указано, но не относится к поддерживаемым видеоформатам — отклоняем
  if (extension && !VIDEO_MIME_BY_EXT[extension]) {
    // Разрешаем URL без известного расширения (например, CDN-поток /video/123),
    // но отклоняем очевидные не-видео форматы вроде .jpg, .png, .pdf, .html
    const blockedNonVideo = new Set([
      'jpg',
      'jpeg',
      'png',
      'gif',
      'webp',
      'svg',
      'pdf',
      'html',
      'htm',
      'txt',
      'json',
    ]);
    if (blockedNonVideo.has(extension)) {
      return null;
    }
    return {url: trimmed, mimeType: undefined, extension};
  }

  return {
    url: trimmed,
    mimeType: extension ? VIDEO_MIME_BY_EXT[extension] : undefined,
    extension,
  };
}

export function formatRussianAge(age: number): string {
  const mod100 = age % 100;
  const mod10 = age % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${age} лет`;
  if (mod10 === 1) return `${age} год`;
  if (mod10 >= 2 && mod10 <= 4) return `${age} года`;
  return `${age} лет`;
}
