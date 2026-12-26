'use client';

import { Activity, lazy, Suspense, useEffect, useState } from 'react';
import type { BookingFormProps } from './booking-form';

const id = 'booking-form';

/** The form as the server sent it. Missing when a link inside the site opened the page. */
const sent = () => document.getElementById(id);

let leave = () => {};
const left = new Promise<void>((resolve) => {
  leave = resolve;
});

/** Someone comes within a screen of the element. */
const approach = (element: HTMLElement) =>
  new Promise<void>((resolve) => {
    new IntersectionObserver(([entry]) => entry!.isIntersecting && resolve(), { rootMargin: '100% 0px' }).observe(element);
  });

/** Keeps trying: until it succeeds the form from the server stays in place, and that one works without any script. */
const load = async (): Promise<typeof import('./booking-form')> => {
  try {
    return await import('./booking-form');
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    return load();
  }
};

const Form = lazy(async () => {
  const place = typeof document === 'undefined' ? null : sent();
  if (place) await Promise.race([approach(place), left]);
  return { default: (await load()).BookingForm };
});

/**
 * The booking form for a page that has it further down. Its code is fetched when someone comes within a screen of it;
 * what they choose or type before that is kept.
 */
export function DeferredBookingForm(props: BookingFormProps) {
  const [fromServer] = useState(() => typeof document === 'undefined' || !!sent());
  useEffect(() => leave, []);

  const form = <Form {...props} />;
  return (
    <div id={id} className="min-w-0">
      {fromServer ? (
        // Not Suspense: on the server that would move the form to the end of the page, hidden until a script puts it back.
        <Activity>{form}</Activity>
      ) : (
        <Suspense fallback={<div className="booking min-h-[29rem] sm:min-h-[41rem]" />}>{form}</Suspense>
      )}
    </div>
  );
}
