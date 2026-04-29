import en from './en.json';
import it from './it.json';
import fr from './fr.json';
import de from './de.json';
import es from './es.json';

export type Translations = typeof en;
export type Locale = 'en' | 'it' | 'fr' | 'de' | 'es';

const locales: Record<Locale, Translations> = { en, it, fr, de, es };

export function getTranslations(locale: Locale = 'en'): Translations {
  return locales[locale];
}
