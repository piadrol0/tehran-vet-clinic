'use client';

import type { StaticImageData } from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Arrow } from '@/components/ui/arrow';
import { FolderCard } from '@/components/ui/folder-card';
import { Icon } from '@/components/ui/icon';
import { Photo } from '@/components/ui/photo';
import { cx } from '@/lib/cx';

export type ServiceRow = { slug: string; name: string; short: string; photo: StaticImageData; position?: string; includes: string[] };

/** A list first. On wide screens, the photograph beside it follows whatever row you point at or tab to. */
export function ServicesExplorer({ rows }: { rows: ServiceRow[] }) {
  const [active, setActive] = useState(0);
  const [primed, setPrimed] = useState(false);
  const current = rows[active]!;

  return (
    <div className="grid gap-x-[clamp(2.5rem,5vw,6rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <ul onPointerEnter={() => setPrimed(true)} onFocus={() => setPrimed(true)}>
        {rows.map((row, index) => (
          <li key={row.slug} className="border-t hairline last:border-b">
            <Link
              href={`/services/${row.slug}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 lg:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_auto] lg:py-[1.375rem] xl:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)_auto]"
            >
              <span className="text-xl xl:text-2xl">{row.name}</span>
              <span className="max-lg:col-start-1 text-sm text-ink-2">{row.short}</span>
              <Arrow className="bg-white/35 max-lg:col-start-2 max-lg:row-span-2 max-lg:row-start-1" />
            </Link>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="max-lg:hidden">
        <div className="sticky top-28 isolate h-[min(38rem,calc(100svh-9rem))] overflow-clip rounded-stage bg-slate">
          {rows.map(
            (row, index) =>
              (primed || index === active) && (
                <Photo
                  key={row.slug}
                  src={row.photo}
                  alt=""
                  position={row.position}
                  sizes="40vw"
                  className={cx(
                    'absolute inset-0 transition-opacity duration-500 ease-settle',
                    index !== active && 'opacity-0',
                  )}
                />
              ),
          )}
          <FolderCard className="absolute bottom-6 left-6 w-[min(82%,21rem)]" bodyClassName="px-7 pb-6 pt-6!">
            <span className="block pe-24 text-xl text-ink-2">در این بخش</span>
            <span className="mt-4 block">
              {current.includes.map((item) => (
                <span key={item} className="flex items-center gap-3 border-t hairline py-2 text-sm text-ink-2">
                  <Icon name="check" size={16} className="flex-none text-azure" />
                  {item}
                </span>
              ))}
            </span>
          </FolderCard>
        </div>
      </div>
    </div>
  );
}
