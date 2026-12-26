'use server';

import { serviceBySlug, serviceName, services } from '@/content/services';
import { bookingText, emptyBooking, normalizePhone, pets, validateBooking, windows, type BookingFields, type FieldErrors } from '@/lib/booking';
import { dayLabel } from '@/lib/calendar';

export type BookingOutcome = { status: 'sent' | 'not-configured' | 'failed' } | { status: 'invalid'; errors: FieldErrors };

const slugs = services.map((service) => service.slug);

/**
 * Checks the request again on the server and hands it to the clinic's webhook
 * (n8n, Make, a CRM, a Telegram bot…). Without a webhook the visitor is told plainly
 * that nothing was sent, and gets the text to send themselves.
 *
 * Anyone can call a server action, so nothing about `input` is taken for granted.
 */
export async function requestAppointment(input: BookingFields & { website: string }): Promise<BookingOutcome> {
  const given = Object(input) as Record<string, unknown>;
  const fields = Object.fromEntries(Object.keys(emptyBooking).map((key) => [key, String(given[key] ?? '').slice(0, 1000)])) as BookingFields;

  const errors = validateBooking(fields, slugs);
  if (Object.keys(errors).length) return { status: 'invalid', errors };

  // Hidden from people; only form-filling bots complete it.
  if (given.website) return { status: 'failed' };

  const url = process.env.APPOINTMENT_WEBHOOK_URL;
  if (!url) return { status: 'not-configured' };

  const service = serviceBySlug(fields.service)!;
  const token = process.env.APPOINTMENT_WEBHOOK_TOKEN;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: JSON.stringify({
        ...fields,
        phone: normalizePhone(fields.phone),
        petLabel: pets[fields.pet as keyof typeof pets],
        serviceLabel: service.fullName,
        dayLabel: dayLabel(fields.day),
        windowLabel: windows.find((item) => item.id === fields.window)?.name,
        text: bookingText(fields, serviceName(service)),
        receivedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`webhook answered ${response.status}`);
    return { status: 'sent' };
  } catch (error) {
    // The request itself is personal data, so only the reason is logged.
    console.error('Appointment request was not delivered:', error instanceof Error ? error.message : 'unknown error');
    return { status: 'failed' };
  }
}
