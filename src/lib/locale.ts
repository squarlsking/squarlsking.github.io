export type Locale = 'zh' | 'en';

export function getLocale(pathname: string): Locale {
  return /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'zh';
}

export function localizedPath(locale: Locale, pathname: string): string {
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return locale === 'en' ? `/en${path}` : path;
}

export function formatDate(date: Date, locale: Locale, month: 'short' | 'long' = 'short'): string {
  return date.toLocaleDateString(locale === 'en' ? 'en-US' : 'zh-CN', {
    year: 'numeric', month, day: 'numeric', timeZone: 'UTC'
  });
}
