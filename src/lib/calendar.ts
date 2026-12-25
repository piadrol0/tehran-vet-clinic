/** Jalali dates from the platform's own Intl data; no calendar library needed. */

const zone = 'Asia/Tehran';
const dayMs = 24 * 60 * 60 * 1000;

const isoFormat = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' });

const jalali = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', { timeZone: zone, ...options });

const dayFormat = jalali({ day: 'numeric' });
const monthFormat = jalali({ month: 'long' });
const longFormat = jalali({ day: 'numeric', month: 'long', year: 'numeric' });

/** Spelled out here because Intl omits the half-space in «پنج‌شنبه». Index 0 is Sunday. */
const weekdays = ['یک‌شنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];

export type Day = {
  /** Gregorian date in Tehran, YYYY-MM-DD. This is what gets submitted. */
  iso: string;
  weekday: string;
  day: string;
  month: string;
  /** 0 Sunday … 4 Thursday, 5 Friday, 6 Saturday */
  weekdayIndex: number;
};

/** Noon in Tehran, so formatting never slips to a neighbouring day. */
const noon = (iso: string) => new Date(`${iso}T12:00:00+03:30`);

export const todayInTehran = (now = new Date()) => isoFormat.format(now);

/** The next `count` days, starting tomorrow. */
export function upcomingDays(count: number, now = new Date()): Day[] {
  const start = noon(todayInTehran(now)).getTime();
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(start + (index + 1) * dayMs);
    return {
      iso: isoFormat.format(date),
      weekday: weekdays[date.getUTCDay()]!,
      day: dayFormat.format(date),
      month: monthFormat.format(date),
      weekdayIndex: date.getUTCDay(),
    };
  });
}

/** 2026-12-26 → «شنبه ۵ دی» */
export const dayLabel = (iso: string) => {
  const date = noon(iso);
  return `${weekdays[date.getUTCDay()]} ${dayFormat.format(date)} ${monthFormat.format(date)}`;
};

/** 2026-12-25 → «۴ دی ۱۴۰۵» */
export const dateLabel = (iso: string) =>
  longFormat
    .formatToParts(noon(iso))
    .filter((part) => part.type === 'day' || part.type === 'month' || part.type === 'year')
    .map((part) => part.value)
    .join(' ');

export const isIsoDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(noon(value).getTime());
