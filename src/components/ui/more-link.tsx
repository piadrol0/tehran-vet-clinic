import type { ReactNode } from 'react';
import type { InternalHref } from '@/lib/links';
import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';
import { Link } from './link';

/** Leads on from a section. */
export const MoreLink = ({ href, children, className }: { href: InternalHref; children: ReactNode; className?: string }) => (
  <Link href={href} className={cx('more', className)}>
    <span>{children}</span>
    <Icon shape={icons.chevron} size={18} />
  </Link>
);
