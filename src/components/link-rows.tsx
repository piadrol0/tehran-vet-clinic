import type { Route } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/ui/arrow';
import { isExternal, type Href } from '@/lib/links';

export type LinkRow = { title: string; text: string; href: Href };

/** Large choices, one per line. */
export const LinkRows = ({ rows }: { rows: LinkRow[] }) => (
  <ul>
    {rows.map(({ title, text, href }) => {
      const content = (
        <>
          <span className="text-title leading-tight">{title}</span>
          <span className="text-ink-2 max-md:col-start-1">{text}</span>
          <Arrow className="bg-white/35 max-md:col-start-2 max-md:row-span-2 max-md:row-start-1" />
        </>
      );
      const className =
        'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] md:gap-x-10 md:py-9';
      return (
        <li key={title} className="border-t hairline last:border-b">
          {isExternal(href) ? (
            <a href={href} className={className} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
              {content}
            </a>
          ) : (
            <Link href={href as Route} className={className}>
              {content}
            </Link>
          )}
        </li>
      );
    })}
  </ul>
);
