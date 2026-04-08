import type { Locale } from './types';
import { de } from './de';
import { en } from './en';

export type { Locale, HomeMessages } from './types';

export function getMessages(locale: Locale) {
  return locale === 'en' ? en : de;
}
