/** Small formatting helpers. Dates stay ISO 8601 everywhere, as in the JSON. */
import type { Locale } from '@/i18n';

const DAY = 86_400_000;

export function number(value: number, lang: Locale): string {
  return new Intl.NumberFormat(lang === 'nl' ? 'nl-NL' : 'en-GB').format(value);
}

/** Whole days from one ISO date to another. */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY);
}

/** An ISO date moved forward by a number of calendar months. */
export function addMonths(date: string, months: number): string {
  const moved = new Date(`${date}T00:00:00Z`);
  moved.setUTCMonth(moved.getUTCMonth() + months);
  return moved.toISOString().slice(0, 10);
}

/** Country name for an ISO 3166-1 alpha-2 code. */
export function country(code: string, lang: Locale): string {
  return new Intl.DisplayNames([lang], { type: 'region' }).of(code) ?? code;
}

/** Share of a total as a CSS percentage, for bars. */
export function share(part: number, total: number): string {
  return `${total ? Math.round((part / total) * 1000) / 10 : 0}%`;
}

/** A URL without its scheme, for display. */
export function bareUrl(url: string): string {
  return url.replace(/^https?:\/\//, '');
}

/** A list of words joined for display. */
export function list(items: string[]): string {
  return items.join(', ');
}
