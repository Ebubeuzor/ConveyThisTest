import en from './en.json';
import es from './es.json';
import fr from './fr.json';
import de from './de.json';
import ja from './ja.json';
import pt from './pt.json';
import type { LanguagePreview } from '../types/landingType';

export const copy = en;

export const previewLocales: LanguagePreview[] = [
  en.preview,
  es.preview,
  fr.preview,
  de.preview,
  ja.preview,
  pt.preview,
];
