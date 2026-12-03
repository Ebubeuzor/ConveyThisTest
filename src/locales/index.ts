import en from './en.json';
import es from './es.json';
import fr from './fr.json';
import de from './de.json';
import ja from './ja.json';
import pt from './pt.json';
import type { LanguagePreview, LocaleContent } from '../types/landingType';

export const locales = {
  en,
  es,
  fr,
  de,
  ja,
  pt,
} satisfies Record<string, LocaleContent>;

export type LocaleCode = keyof typeof locales;

export const copy: LocaleContent = locales.en;

export const previewLocales: LanguagePreview[] = Object.values(locales).map(
  (locale) => locale.preview
);
