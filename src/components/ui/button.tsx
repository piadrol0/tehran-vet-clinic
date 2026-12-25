import type { ComponentProps, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';
import { Link } from './link';

type Look = 'primary' | 'white' | 'line';

type Shared = { look?: Look; small?: boolean; className?: string; children: ReactNode };

const looks: Record<Look, string> = { primary: 'btn-primary', white: 'btn-white', line: 'btn-line' };

const classes = ({ look = 'primary', small, className }: Shared) => cx('btn', looks[look], small && 'btn-sm', className);

/** The round knob is part of the primary button's identity, so it is not optional. */
const Knob = () => (
  <span className="btn-knob" aria-hidden="true">
    <Icon shape={icons.chevron} />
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

export const ButtonLink = ({ look = 'primary', small, className, children, ...props }: Shared & Omit<ComponentProps<typeof Link>, keyof Shared>) => (
  <Link className={classes({ look, small, className, children })} {...props}>
    {children}
    {look === 'primary' && <Knob />}
  </Link>
);
