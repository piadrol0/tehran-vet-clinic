import type { Route } from 'next';
import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';
import { Link } from './link';

export type Crumb = { label: string; href: Route };

type Props = { trail: Crumb[]; current: string; className?: string };

/** Only on pages below the first level, where the menu alone does not say where you are. */
export const Breadcrumbs = ({ trail, current, className }: Props) => (
  <nav aria-label="مسیر صفحه" className={cx('text-sm', className)}>
    <ol className="flex flex-wrap items-center gap-x-2">
      {trail.map(({ label, href }) => (
        <li key={href} className="flex items-center gap-2">
          <Link href={href} className="link tap">
            {label}
          </Link>
          <Icon shape={icons.chevron} size={16} />
        </li>
      ))}
      <li aria-current="page">{current}</li>
    </ol>
  </nav>
);
