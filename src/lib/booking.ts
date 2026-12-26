import { dayLabel, isIsoDate, upcomingDays, type Day } from './calendar.ts';
import { toFa, toLatinDigits } from './fa.ts';

export const DAYS_AHEAD = 14;

/** Roughly when it suits people. `hint` can become real times, such as «۹ تا ۱۲», once the clinic has confirmed its hours. */
export const windows = [
  { id: 'morning', name: 'صبح', hint: 'هرچی زودتر' },
  { id: 'noon', name: 'ظهر', hint: 'وسط روز' },
  { id: 'evening', name: 'عصر', hint: 'بعد از کار' },
] as const;

type WindowId = (typeof windows)[number]['id'];

export type ShortDays = Readonly<Record<number, readonly WindowId[]>>;

/**
 * Weekdays on which not everything can be asked for: 0 Sunday … 4 Thursday, 5 Friday, 6 Saturday. Empty, because the
 * clinic has not confirmed its hours; until then people may ask for any day, and the call settles it.
 * With Thursday afternoon and Friday closed this would be `{ 4: ['morning', 'noon'], 5: [] }`.
 */
const shortDays: ShortDays = {};

const allWindows = windows.map((item) => item.id);

export const openWindows = (day: Pick<Day, 'weekdayIndex'>, short = shortDays): readonly WindowId[] => short[day.weekdayIndex] ?? allWindows;

export const pets = { cat: 'گربه', dog: 'سگ', bird: 'پرنده', small: 'خرگوش و جونده' } as const;

export type BookingFields = {
  pet: string;
  petName: string;
  service: string;
  day: string;
  window: string;
  owner: string;
  phone: string;
  note: string;
};

export type FieldErrors = Partial<Record<keyof BookingFields, string>>;

export const emptyBooking: BookingFields = {
  pet: '',
  petName: '',
  service: '',
  day: '',
  window: '',
  owner: '',
  phone: '',
  note: '',
};

/** 0912…, +98912…, 0098912…, 912… and Persian digits all become 09xxxxxxxxx. */
export function normalizePhone(input: string) {
  const digits = toLatinDigits(input).replace(/[^\d+]/g, '');
  const local = digits.replace(/^(\+98|0098|98)(?=9)/, '0').replace(/^9(?=\d{9}$)/, '09');
  return /^09\d{9}$/.test(local) ? local : null;
}

/** Which fields each step of the form owns. */
export const steps = [
  ['pet', 'petName', 'service'],
  ['day', 'window'],
  ['owner', 'phone', 'note'],
] as const satisfies readonly (readonly (keyof BookingFields)[])[];

export function validateBooking(fields: BookingFields, serviceSlugs: readonly string[], now = new Date(), short = shortDays): FieldErrors {
  const errors: FieldErrors = {};

  if (!Object.hasOwn(pets, fields.pet)) errors.pet = 'اول بگید کی رو میارید';
  if (fields.petName.length > 40) errors.petName = 'یه کم کوتاه‌ترش کنید';
  if (!serviceSlugs.includes(fields.service)) errors.service = 'بگید برای چی میاید؛ اگه مطمئن نیستید، چکاپ رو بزنید';

  const day = isIsoDate(fields.day) ? upcomingDays(DAYS_AHEAD, now).find((item) => item.iso === fields.day) : undefined;
  if (!fields.day) errors.day = 'یه روز رو انتخاب کنید';
  else if (!day) errors.day = 'این روز دیگه نمی‌شه. یه روز دیگه رو بزنید';
  else if (!openWindows(day, short).length) errors.day = 'این روز نیستیم. یه روز دیگه رو بزنید';

  const slot = windows.find((item) => item.id === fields.window);
  if (!slot) errors.window = 'یکی از این سه تا رو بزنید';
  else if (day && openWindows(day, short).length && !openWindows(day, short).includes(slot.id)) errors.window = `${day.weekday} ${slot.name} نیستیم. یه وقت دیگه رو بزنید`;

  const owner = fields.owner.trim();
  if (owner.length < 2) errors.owner = 'اسمتون رو بنویسید';
  else if (owner.length > 60) errors.owner = 'یه کم کوتاه‌ترش کنید';

  if (!fields.phone.trim()) errors.phone = 'شماره‌تون رو بنویسید که بتونیم بهتون زنگ بزنیم';
  else if (!normalizePhone(fields.phone)) errors.phone = 'شماره باید ۱۱ رقم باشه و با ۰۹ شروع بشه';

  if (fields.note.length > 600) errors.note = 'یه کم کوتاه‌ترش کنید، تا ۶۰۰ حرف جا داره';

  return errors;
}

/** Plain text the visitor can copy, share or send when the form is not connected to the clinic yet. */
export function bookingText(fields: BookingFields, serviceTitle: string) {
  const pet = pets[fields.pet as keyof typeof pets];
  const slot = windows.find((item) => item.id === fields.window);
  return [
    'سلام، یه نوبت می‌خواستم.',
    `حیوون: ${pet}${fields.petName.trim() ? `، ${fields.petName.trim()}` : ''}`,
    `برای: ${serviceTitle}`,
    `کِی: ${dayLabel(fields.day)}، ${slot?.name}`,
    `اسم: ${fields.owner.trim()}`,
    `موبایل: ${toFa(normalizePhone(fields.phone) ?? fields.phone)}`,
    fields.note.trim() && `توضیح: ${fields.note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
}
