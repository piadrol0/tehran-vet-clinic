import type { ComponentProps, ReactNode } from 'react';
import { cx } from '@/lib/cx';

export const FieldError = ({ id, children }: { id: string; children?: string }) =>
  children ? (
    <p id={id} className="mt-2 text-sm font-medium text-alert">
      {children}
    </p>
  ) : null;

/** A radio button drawn as a tile. The input stays in place for the keyboard and for screen readers. */
export function RadioTile({ className, children, ...input }: ComponentProps<'input'> & { children: ReactNode }) {
  return (
    <label className={cx('tile', className)}>
      <input type="radio" className="sr-only" {...input} />
      {children}
    </label>
  );
}

type TextProps = { label: string; hint?: string; error?: string; name: string; multiline?: boolean } & Omit<
  ComponentProps<'input'> & ComponentProps<'textarea'>,
  'ref'
>;

export function TextField({ label, hint, error, name, multiline, className, ...props }: TextProps) {
  const id = `booking-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const shared = {
    id,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: cx('field', className),
    ...props,
  } as const;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {multiline ? <textarea rows={3} {...shared} /> : <input {...shared} />}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-ink-3">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
