'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Link } from '@/components/ui/link';
import { mainNav } from '@/content/navigation';

type Props = {
  className?: string;
  itemClassName?: string;
  linkClassName: string;
  /** Follows every label. */
  mark?: ReactNode;
};

/** The main pages, with the one you are on marked. The mark is the only reason this runs in the browser. */
export function MainNav({ className, itemClassName, linkClassName, mark }: Props) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {mainNav.map(({ label, href }) => (
        <li key={href} className={itemClassName}>
          <Link
            href={href}
            aria-current={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'page' : undefined}
            className={linkClassName}
          >
            {label}
            {mark}
          </Link>
        </li>
      ))}
    </ul>
  );
}
