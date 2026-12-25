import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import type { Route } from 'next';
import { cx } from '@/lib/cx';
import { isExternal, type Href } from '@/lib/links';
import { Icon } from './icon';

type Look = 'primary' | 'white' | 'line';

type Shared = { look?: Look; small?: boolean; className?: string; children: ReactNode };

const looks: Record<Look, string> = { primary: 'btn-primary', white: 'btn-white', line: 'btn-line' };

const classes = ({ look = 'primary', small, className }: Shared) => cx('btn', looks[look], small && 'btn-sm', className);

/** The round knob is part of the primary button's identity, so it is not optional. */
const Knob = () => (
  <span className="btn-knob" aria-hidden="true">
    <Icon name="chevron" />
  </span>
);

export function Button({ look = 'primary', small, className, children, ...props }: Shared & Omit<ComponentProps<'button'>, keyof Shared>) {
  return (
    <button type="button" className={classes({ look, small, className, children })} {...props}>
      {children}
      {look === 'primary' && <Knob />}
    </button>
  );
}

export function ButtonLink({
  look = 'primary',
  small,
  className,
  children,
  href,
  ...props
}: Shared & { href: Href } & Omit<ComponentProps<'a'>, keyof Shared | 'href'>) {
  const content = (
    <>
      {children}
      {look === 'primary' && <Knob />}
    </>
  );
  const name = classes({ look, small, className, children });
  if (isExternal(href)) {
    const newTab = href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={name} {...newTab} {...props}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href as Route} className={name} {...props}>
      {content}
    </Link>
  );
}
