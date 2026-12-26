import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bookingText, normalizePhone, openWindows, validateBooking, type BookingFields, type ShortDays } from './booking.ts';
import { dateLabel, dayLabel, todayInTehran, upcomingDays } from './calendar.ts';
import { rangeFa, toFa, toLatinDigits } from './fa.ts';

const services = ['checkup', 'vaccination'];
const now = new Date('2026-12-25T08:00:00Z'); // Friday 4 Dey 1405 in Tehran

const valid: BookingFields = {
  pet: 'cat',
  petName: 'نبات',
  service: 'checkup',
  day: '2026-12-26',
  window: 'morning',
  owner: 'سارا',
  phone: '۰۹۱۲ ۳۴۵ ۶۷۸۹',
  note: '',
};

test('Persian digits round trip', () => {
  assert.equal(toFa(38.1), '۳۸٫۱');
  assert.equal(toLatinDigits('۰۹۱۲٣٤٥'), '0912345');
  assert.equal(rangeFa([38.1, 39.2]), '۳۸٫۱ تا ۳۹٫۲');
});

test('mobile numbers are normalised whatever way they are typed', () => {
  for (const input of ['09123456789', '۰۹۱۲۳۴۵۶۷۸۹', '+98 912 345 6789', '00989123456789', '989123456789', '9123456789', '0912-345-6789'])
    assert.equal(normalizePhone(input), '09123456789', input);
  for (const input of ['', '0912345678', '02188888888', '091234567890', 'abc']) assert.equal(normalizePhone(input), null, input);
});

test('calendar starts tomorrow, in Tehran time, in Jalali', () => {
  const days = upcomingDays(14, now);
  assert.equal(days.length, 14);
  assert.deepEqual(days[0], { iso: '2026-12-26', weekday: 'شنبه', day: '۵', month: 'دی', weekdayIndex: 6 });
  assert.deepEqual(days.filter((day) => day.weekdayIndex === 5).map((day) => day.iso), ['2027-01-01', '2027-01-08']);
  assert.ok(days.filter((day) => day.weekdayIndex === 5).every((day) => day.weekday === 'جمعه'));
  assert.equal(dayLabel('2026-12-26'), 'شنبه ۵ دی');
  assert.equal(dateLabel('2026-12-25'), '۴ دی ۱۴۰۵');
});

test('the day changes at midnight in Tehran, not UTC', () => {
  assert.equal(todayInTehran(new Date('2026-12-25T20:29:00Z')), '2026-12-25');
  assert.equal(todayInTehran(new Date('2026-12-25T20:31:00Z')), '2026-12-26');
});

test('a complete request passes', () => {
  assert.deepEqual(validateBooking(valid, services, now), {});
});

test('every required field is reported', () => {
  const empty = { pet: '', petName: '', service: '', day: '', window: '', owner: '', phone: '', note: '' };
  assert.deepEqual(Object.keys(validateBooking(empty, services, now)).sort(), ['day', 'owner', 'pet', 'phone', 'service', 'window']);
});

test('past days, far days and unknown values are refused', () => {
  const day = (value: string) => validateBooking({ ...valid, day: value }, services, now).day;
  assert.match(day('2026-12-25')!, /دیگه نمی‌شه/);
  assert.match(day('2027-03-01')!, /دیگه نمی‌شه/);
  assert.match(day('not-a-date')!, /دیگه نمی‌شه/);
  assert.ok(validateBooking({ ...valid, pet: 'toString' }, services, now).pet);
  assert.ok(validateBooking({ ...valid, service: 'unknown' }, services, now).service);
  assert.ok(validateBooking({ ...valid, note: 'ا'.repeat(601) }, services, now).note);
});

test('every day can be asked for until the clinic has confirmed its hours', () => {
  for (const day of ['2026-12-31', '2027-01-01']) {
    assert.deepEqual(validateBooking({ ...valid, day, window: 'evening' }, services, now), {});
  }
});

test('days and times the clinic is closed are refused', () => {
  const short: ShortDays = { 4: ['morning', 'noon'], 5: [] };
  const check = (day: string, window: string) => validateBooking({ ...valid, day, window }, services, now, short);
  assert.match(check('2027-01-01', 'morning').day!, /این روز نیستیم/);
  assert.match(check('2026-12-31', 'evening').window!, /پنج‌شنبه عصر نیستیم/);
  assert.deepEqual(check('2026-12-31', 'morning'), {});
  assert.deepEqual(openWindows({ weekdayIndex: 4 }, short), ['morning', 'noon']);
});

test('the message contains everything the clinic needs', () => {
  const text = bookingText(valid, 'معاینه و چکاپ');
  for (const part of ['گربه، نبات', 'معاینه و چکاپ', 'شنبه ۵ دی', 'صبح', 'سارا', '۰۹۱۲۳۴۵۶۷۸۹']) assert.ok(text.includes(part), part);
  assert.ok(!text.includes('توضیح:'));
  assert.ok(!/ تا [۰-۹]/.test(text), 'no hours the clinic has not confirmed');
});
