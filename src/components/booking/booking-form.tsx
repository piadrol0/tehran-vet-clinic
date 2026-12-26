'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from 'react';
import { requestAppointment } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import {
  bookingText,
  DAYS_AHEAD,
  emptyBooking,
  openWindows,
  pets,
  steps,
  validateBooking,
  windows,
  type BookingFields,
  type FieldErrors,
} from '@/lib/booking';
import { dayLabel, todayInTehran, upcomingDays } from '@/lib/calendar';
import { toFa } from '@/lib/fa';
import { BookingResult, type FinalStatus } from './booking-result';
import { FieldError, RadioTile, TextField } from './fields';

const stepNames = ['کی میاد', 'چه روزی', 'شماره‌تون'];

export type BookingFormProps = {
  services: { slug: string; name: string }[];
  /** A round picture for every kind of animal. */
  faces: Record<keyof typeof pets, ReactNode>;
  /** One below the title of the section the form is in. */
  heading: 'h2' | 'h3';
};

/** Days depend on the visitor's clock, so they are only known in the browser. */
const useToday = () =>
  useSyncExternalStore(
    () => () => {},
    () => todayInTehran(),
    () => null,
  );

export function BookingForm({ services, faces, heading }: BookingFormProps) {
  const [fields, setFields] = useState(emptyBooking);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<FinalStatus | null>(null);
  const [pending, startTransition] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const focusNext = useRef<string | null>(null);
  const today = useToday();

  const days = today ? upcomingDays(DAYS_AHEAD) : [];
  const chosenDay = days.find((day) => day.iso === fields.day);
  const available = chosenDay ? openWindows(chosenDay) : null;
  const slugs = services.map((service) => service.slug);
  const serviceTitle = services.find((service) => service.slug === fields.service)?.name ?? '';

  // What a link such as /appointment?pet=dog&service=dentistry asks for, and whatever was already chosen or typed
  // in the plain form before this code took over.
  useLayoutEffect(() => {
    const asked = new URLSearchParams(location.search);
    const pet = asked.get('pet') ?? '';
    const service = asked.get('service') ?? '';
    const typed = [...new FormData(form.current!)].filter(([name, value]) => value && name in emptyBooking);
    setFields((empty) => ({
      ...empty,
      pet: Object.hasOwn(pets, pet) ? pet : '',
      service: slugs.includes(service) ? service : '',
      ...Object.fromEntries(typed),
    }));
  }, []);

  // The title of a newly opened step, or the first field with a problem.
  useEffect(() => {
    const target = focusNext.current && form.current?.querySelector<HTMLElement>(focusNext.current);
    focusNext.current = null;
    if (!target) return;
    target.focus({ preventScroll: true });
    const part = target.closest('fieldset, div')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    (part.clientHeight < innerHeight ? part : target).scrollIntoView({ block: 'nearest', behavior: calm ? 'instant' : 'smooth' });
  });

  const set = (name: keyof BookingFields, value: string) => {
    setFields((previous) => {
      const next = { ...previous, [name]: value };
      if (name === 'day') {
        const day = days.find((item) => item.iso === value);
        if (day && !openWindows(day).some((id) => id === next.window)) next.window = '';
      }
      return next;
    });
    // A message stays until the answer is right, and says what is still missing.
    setErrors(({ [name]: problem, ...rest }) => {
      const left = problem && validateBooking({ ...fields, [name]: value }, slugs)[name];
      return left ? { ...rest, [name]: left } : rest;
    });
  };

  const bind = (name: keyof BookingFields) => ({
    name,
    value: fields[name],
    error: errors[name],
    onChange: (event: { target: { value: string } }) => set(name, event.target.value),
  });

  /** Opens the first step that has a problem, with the cursor on it. */
  const reveal = (found: FieldErrors) => {
    const target = steps.findIndex((names) => names.some((name) => found[name]));
    focusNext.current = `[name="${steps[target]?.find((name) => found[name])}"]:not(:disabled)`;
    setErrors(found);
    setStep(Math.max(target, 0));
  };

  /** Problems in the steps before `target`. */
  const problemsBefore = (target: number) => {
    const all = validateBooking(fields, slugs);
    return Object.fromEntries(steps.slice(0, target).flatMap((names) => names.flatMap((name) => (all[name] ? [[name, all[name]]] : [])))) as FieldErrors;
  };

  const go = (target: number) => {
    const found = problemsBefore(target);
    // On phones the first step starts with one question. Those that were not asked yet do not complain.
    for (const name of steps[step]!) if (!form.current!.querySelector(`[name="${name}"]`)!.getClientRects().length) delete found[name];
    if (target > step && Object.keys(found).length) return reveal(found);
    focusNext.current = `[data-step="${target}"] [data-step-title]`;
    setErrors({});
    setStep(target);
  };

  const send = (website: string) =>
    startTransition(async () => {
      try {
        const outcome = await requestAppointment({ ...fields, website });
        if (outcome.status === 'invalid') reveal(outcome.errors);
        else setResult(outcome.status);
      } catch {
        // No connection to our own server: keep what was typed and offer the other ways to send it.
        setResult('failed');
      }
    });

  /** The main button and the Enter key both land here: on to the next step, or off to the clinic. */
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < steps.length - 1) return go(step + 1);
    const found = problemsBefore(steps.length);
    if (Object.keys(found).length) return reveal(found);
    send(String(new FormData(event.currentTarget).get('website') ?? ''));
  };

  if (result) {
    return (
      <div className="booking">
        <div className="booking-paper">
          <BookingResult
            heading={heading}
            status={result}
            text={bookingText(fields, serviceTitle)}
            onBack={() => {
              setResult(null);
              if (result === 'sent') {
                setFields(emptyBooking);
                setStep(0);
              }
            }}
          />
        </div>
      </div>
    );
  }

  // Before the page is interactive, the plain form opens the appointment page with the first choices filled in.
  return (
    <form ref={form} action="/appointment" onSubmit={onSubmit} noValidate className="booking">
      <ol className="booking-tabs" style={{ '--step': step } as CSSProperties}>
        <li aria-hidden="true" className="booking-tab" />
        {stepNames.map((name, index) => (
          <li key={name} className="relative">
            <button
              type="button"
              onClick={() => go(index)}
              aria-current={index === step ? 'step' : undefined}
            >
              <span>{toFa(index + 1)}</span>
              {name}
            </button>
          </li>
        ))}
      </ol>

      <div className="booking-paper p-[clamp(1.25rem,3.2vw,2.75rem)]">
        <div data-step="0" hidden={step !== 0} className="first-step space-y-7 sm:space-y-8">
          <fieldset aria-describedby={errors.pet ? 'booking-pet-error' : undefined}>
            <legend data-step-title tabIndex={-1} className="subtitle mb-3.5 outline-none">
              کی رو میارید؟
            </legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(Object.keys(pets) as (keyof typeof pets)[]).map((id) => (
                <RadioTile
                  key={id}
                  name="pet"
                  value={id}
                  checked={fields.pet === id}
                  onChange={() => set('pet', id)}
                  className="flex items-center gap-3 p-2 max-[24rem]:flex-col max-[24rem]:gap-1 max-[24rem]:text-center sm:flex-col sm:p-4 sm:text-center"
                >
                  {faces[id]}
                  <span className="text-sm leading-6 sm:text-base">{pets[id]}</span>
                </RadioTile>
              ))}
            </div>
            <FieldError id="booking-pet-error">{errors.pet}</FieldError>
          </fieldset>

          <TextField label={'اسمش چیه؟ (اگه\u00a0دوست\u00a0داشتید)'} autoComplete="off" maxLength={40} className="sm:max-w-[20rem]" {...bind('petName')} />

          <fieldset aria-describedby={errors.service ? 'booking-service-error' : undefined}>
            <legend className="subtitle mb-3.5">برای چی میاید؟</legend>
            <div className="flex flex-wrap gap-2.5">
              {services.map(({ slug, name }) => (
                <RadioTile
                  key={slug}
                  name="service"
                  value={slug}
                  checked={fields.service === slug}
                  onChange={() => set('service', slug)}
                  className="flex min-h-11 items-center rounded-full! px-4 text-sm sm:text-base"
                >
                  {name}
                </RadioTile>
              ))}
            </div>
            <FieldError id="booking-service-error">{errors.service}</FieldError>
          </fieldset>
        </div>

        <div data-step="1" hidden={step !== 1} className="space-y-8">
          <fieldset aria-describedby={errors.day ? 'booking-day-error' : undefined} className="min-w-0">
            <legend data-step-title tabIndex={-1} className="subtitle mb-3.5 outline-none">
              چه روزی براتون خوبه؟
            </legend>
            <div className="no-scrollbar -mx-[clamp(1.25rem,3.2vw,2.75rem)] flex scroll-px-[clamp(1.25rem,3.2vw,2.75rem)] snap-x gap-2.5 overflow-x-auto px-[clamp(1.25rem,3.2vw,2.75rem)] py-1">
              {days.map((day) => {
                const closed = !openWindows(day).length;
                return (
                  <RadioTile
                    key={day.iso}
                    name="day"
                    value={day.iso}
                    checked={fields.day === day.iso}
                    disabled={closed}
                    onChange={() => set('day', day.iso)}
                    className="flex w-[5.25rem] flex-none snap-start flex-col items-center py-4 text-center"
                  >
                    <span className="text-xs">{day.weekday}</span>
                    <span className="my-1 text-[1.75rem] leading-tight font-extrabold">{day.day}</span>
                    <span className="text-xs">{closed ? 'نیستیم' : day.month}</span>
                  </RadioTile>
                );
              })}
            </div>
            <FieldError id="booking-day-error">{errors.day}</FieldError>
          </fieldset>

          <fieldset aria-describedby={errors.window ? 'booking-window-error' : undefined}>
            <legend className="subtitle mb-3.5">چه موقع روز راحت‌ترید؟</legend>
            <div className="grid grid-cols-3 gap-2.5">
              {windows.map((item) => (
                <RadioTile
                  key={item.id}
                  name="window"
                  value={item.id}
                  checked={fields.window === item.id}
                  disabled={available ? !available.includes(item.id) : false}
                  onChange={() => set('window', item.id)}
                  className="flex flex-col items-center px-2 py-4 text-center"
                >
                  <span className="text-lg">{item.name}</span>
                  <span className="text-xs">{item.hint}</span>
                </RadioTile>
              ))}
            </div>
            <FieldError id="booking-window-error">{errors.window}</FieldError>
          </fieldset>
        </div>

        <div data-step="2" hidden={step !== 2} className="space-y-6">
          {step === 2 && chosenDay && (
            <p data-step-title tabIndex={-1} className="flex gap-3 rounded-2xl bg-paper px-5 py-4 text-ink-2 outline-none">
              <Icon shape={icons.calendar} className="mt-1 flex-none" />
              <span>
                {serviceTitle} برای {fields.petName.trim() || pets[fields.pet as keyof typeof pets]}،{' '}
                <span className="whitespace-nowrap">{dayLabel(fields.day)}،</span> {windows.find((item) => item.id === fields.window)?.name}
              </span>
            </p>
          )}
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField label="اسم شما" autoComplete="name" maxLength={60} {...bind('owner')} />
            <TextField label="شمارهٔ موبایل" type="tel" inputMode="tel" autoComplete="tel" placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" dir="ltr" className="text-right" {...bind('phone')} />
          </div>
          <TextField label={'چیزی هست که بهتره از قبل بدونیم؟ (اگه\u00a0دوست\u00a0داشتید)'} placeholder="مثلاً از دیشب غذا نخورده، یا از غریبه‌ها می‌ترسه." multiline maxLength={600} {...bind('note')} />
          <div aria-hidden="true" className="absolute -left-[999rem]">
            <label>
              وب‌سایت
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
          <Button type="submit" disabled={pending}>
            {step < steps.length - 1 ? (
              'بعدی'
            ) : pending ? (
              'داره می‌ره…'
            ) : (
              <span>
                بفرستید<span className="max-sm:hidden"> برامون</span>
              </span>
            )}
          </Button>
          {step > 0 && (
            <Button look="line" onClick={() => go(step - 1)}>
              قبلی
            </Button>
          )}
          <p className="basis-full pt-1 text-sm text-ink-3 sm:basis-auto sm:ps-3 sm:pt-0">
            {step === 2 ? 'شماره‌تون رو فقط برای همین نوبت می‌خوایم.' : 'ساعت دقیقش رو پشت تلفن با هم جور می‌کنیم.'}
          </p>
        </div>
      </div>
    </form>
  );
}
