import type { Route } from 'next';
import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';
import { Link } from './link';

/** Quiet link that leads on from a section. */
export const TextLink = ({ href, children, className }: { href: Route; children: ReactNode; className?: string }) => (
  <Link href={href} className={cx('group/link inline-flex min-h-11 items-center gap-2 font-medium', className)}>
    <span className="link">{children}</span>
    <Icon shape={icons.chevron} size={18} className="transition-transform duration-300 ease-settle group-hover/link:-translate-x-1" />
  </Link>
);
