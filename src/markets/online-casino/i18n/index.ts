import type { Locale } from '@/i18n';
import en from './en';
import nl from './nl';

const all = { en, nl };

export const messages = (lang: Locale) => all[lang];
