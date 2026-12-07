import { en } from './locales/en';
import { es } from './locales/es';
import { fr } from './locales/fr';
import { hi } from './locales/hi';
import { mr } from './locales/mr';
import { ta } from './locales/ta';
import { te } from './locales/te';
import { LANGUAGES, LanguageCode, TranslationDict } from './types';

export { LANGUAGES };
export type { LanguageCode, TranslationDict };

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en,
  hi,
  ta,
  te,
  mr,
  es,
  fr,
};
