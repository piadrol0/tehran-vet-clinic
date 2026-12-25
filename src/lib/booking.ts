import { dayLabel, isIsoDate, upcomingDays, type Day } from './calendar.ts';
import { toFa, toLatinDigits } from './fa.ts';

export const DAYS_AHEAD = 14;

export const windows = [
  { id: 'morning', name: 'صبح', time: '۹ تا ۱۲' },
  { id: 'noon', name: 'ظهر', time: '۱۲ تا ۱۶' },
  { id: 'evening', name: 'عصر', time: '۱۶ تا ۲۰' },
] as const;

type WindowId = (typeof windows)[number]['id'];

/** Weekdays that differ from the full day (4 Thursday, 5 Friday). Keep in step with `hours` in content/site.ts. */
const shortDays: Record<number, readonly WindowId[]> = { 4: ['morning', 'noon'], 5: [] };

const allWindows = windows.map((item) => item.id);

export const openWindows = (day: Pick<Day, 'weekdayIndex'>) => shortDays[day.weekdayIndex] ?? allWindows;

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

export function validateBooking(fields: BookingFields, serviceSlugs: readonly string[], now = new Date()): FieldErrors {
  const errors: FieldErrors = {};

  if (!Object.hasOwn(pets, fields.pet)) errors.pet = 'اول بگید کی رو میارید';
  if (fields.petName.length > 40) errors.petName = 'یه کم کوتاه‌ترش کنید';
  if (!serviceSlugs.includes(fields.service)) errors.service = 'بگید برای چی میاید';

  const day = isIsoDate(fields.day) ? upcomingDays(DAYS_AHEAD, now).find((item) => item.iso === fields.day) : undefined;
  if (!fields.day) errors.day = 'یه روز رو انتخاب کنید';
  else if (!day) errors.day = 'این روز دیگه نمی‌شه. یه روز دیگه رو بزنید';
  else if (!openWindows(day).length) errors.day = 'این روز آنلاین نوبت نمی‌دیم. یه روز دیگه رو بزنید';

  const slot = windows.find((item) => item.id === fields.window);
  if (!slot) errors.window = 'یکی از این سه تا رو بزنید';
  else if (day && openWindows(day).length && !openWindows(day).includes(slot.id)) errors.window = `${day.weekday} ${slot.name} تعطیله. یه وقت دیگه رو بزنید`;

  const owner = fields.owner.trim();
  if (owner.length < 2) errors.owner = 'اسمتون رو بنویسید';
  else if (owner.length > 60) errors.owner = 'یه کم کوتاه‌ترش کنید';

  if (!fields.phone.trim()) errors.phone = 'شماره‌تون رو بنویسید که بتونیم زنگ بزنیم';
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
    `کِی: ${dayLabel(fields.day)}، ${slot?.name} (${slot?.time})`,
    `اسم: ${fields.owner.trim()}`,
    `موبایل: ${toFa(normalizePhone(fields.phone) ?? fields.phone)}`,
    fields.note.trim() && `توضیح: ${fields.note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
}
