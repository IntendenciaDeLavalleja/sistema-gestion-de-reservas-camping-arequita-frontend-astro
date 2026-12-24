import type { Language } from '../stores/language';

export const MAX_STAY_NIGHTS = 366;
export const EMPTY_STAY = { start: '', end: '' };
export type StayDates = { start: string; end: string };

const dayMilliseconds = 86_400_000;
const locales: Record<Language, string> = { es: 'es-UY', en: 'en', pt: 'pt-BR', zh: 'zh-CN' };
const formatters = new Map<string, Intl.DateTimeFormat>();
const campingClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Montevideo', year: 'numeric', month: '2-digit', day: '2-digit',
});

// Stays are calendar dates. UTC is only used for calendar arithmetic and formatting.
export function calendarDate(day: string) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, date));
}

function isoDay(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function validDay(day: string) {
  return /^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/.test(day) && isoDay(calendarDate(day)) === day;
}

export function campingToday() {
  return campingClock.format(new Date());
}

export function formatDeadline(timestamp: string, lang: Language) {
  return new Intl.DateTimeFormat(locales[lang], {
    timeZone: 'America/Montevideo', dateStyle: 'medium', timeStyle: 'short', hourCycle: 'h23',
  }).format(new Date(timestamp));
}

export function formatHours(hours: number, lang: Language) {
  return new Intl.NumberFormat(locales[lang], {
    style: 'unit', unit: 'hour', unitDisplay: 'long', useGrouping: false,
  }).format(hours);
}

export function addDays(day: string, count: number) {
  return isoDay(new Date(calendarDate(day).getTime() + count * dayMilliseconds));
}

export function monthStart(day: string) {
  return day.slice(0, 7) + '-01';
}

export function shiftMonth(day: string, count: number) {
  const month = calendarDate(monthStart(day));
  month.setUTCMonth(month.getUTCMonth() + count);
  const endOfMonth = calendarDate(isoDay(month));
  endOfMonth.setUTCMonth(endOfMonth.getUTCMonth() + 1, 0);
  month.setUTCDate(Math.min(calendarDate(day).getUTCDate(), endOfMonth.getUTCDate()));
  return isoDay(month);
}

export function countNights(start: string, end: string) {
  return (calendarDate(end).getTime() - calendarDate(start).getTime()) / dayMilliseconds;
}

export function weekday(day: string) {
  return (calendarDate(day).getUTCDay() + 6) % 7;
}

export function formatDay(day: string, lang: Language, options: Intl.DateTimeFormatOptions) {
  const key = lang + JSON.stringify(options);
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locales[lang], { ...options, timeZone: 'UTC' });
    formatters.set(key, formatter);
  }
  return formatter.format(calendarDate(day));
}

export function formatPrice(price: number, currency: string, lang: Language) {
  const label = currency.trim();
  if (/^[A-Za-z]{3}$/.test(label)) {
    return new Intl.NumberFormat(locales[lang], { style: 'currency', currency: label, currencyDisplay: 'code' }).format(price);
  }
  const amount = new Intl.NumberFormat(locales[lang]).format(price);
  return label ? amount + ' ' + label : amount;
}
