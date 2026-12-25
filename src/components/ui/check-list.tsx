import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';

/** Short points, each behind the blue tick that the site uses for «done» and «promised». */
export const CheckList = ({ items, small, className }: { items: readonly ReactNode[]; small?: boolean; className?: string }) => (
  <ul className={className}>
    {items.map((item, index) => (
      <li key={index} className={cx('flex', small ? 'gap-2.5' : 'gap-3')}>
        <span className={cx('grid flex-none place-items-center rounded-full bg-azure text-white', small ? 'mt-1 size-5.5' : 'mt-0.5 size-7')}>
          <Icon shape={icons.check} size={small ? 13 : 16} style={{ strokeWidth: small ? 2.75 : 2.25 }} />
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
