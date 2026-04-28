// src/utils/localization/index.ts
import en from './en.json';

export type Translations = typeof en;
export type Locale = 'en';

const locales: Record<Locale, Translations> = { en };

export function getTranslations(locale: Locale = 'en'): Translations {
  return locales[locale];
}
