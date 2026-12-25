'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Arrow } from '@/components/ui/arrow';
import { FolderCard } from '@/components/ui/folder-card';
import { GlassObject } from '@/components/ui/glass-object';
import { Icon } from '@/components/ui/icon';
import type { GlassName } from '@/content/glass';
import { cx } from '@/lib/cx';

export type ServiceRow = { slug: string; name: string; short: string; glass: GlassName; includes: string[] };

/** A list first. On wide screens, whatever row you point at or tab to is shown on the stage beside it. */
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
              className="grid grid-cols-[3.75rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-5 sm:gap-x-6 lg:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_auto] xl:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)_auto] lg:py-[1.375rem]"
            >
              <GlassObject name={row.glass} sizes="60px" className="row-span-2 size-15 object-contain lg:hidden" />
              <span className="text-xl xl:text-2xl">{row.name}</span>
              <span className="col-start-2 text-sm text-ink-2 lg:col-start-auto">{row.short}</span>
              <Arrow className="col-start-3 row-span-2 row-start-1 bg-white/35 lg:row-span-1" />
            </Link>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="max-lg:hidden">
        <div className="stage stage-shade sticky top-28 h-[min(38rem,calc(100svh-9rem))]" style={{ width: '100%' }}>
          {rows.map(
            (row, index) =>
              (primed || index === active) && (
                <GlassObject
                  key={row.slug}
                  name={row.glass}
                  sizes="420px"
                  className={cx(
                    'absolute inset-x-0 top-[5%] mx-auto w-[min(72%,24rem)] transition-[opacity,transform] duration-500 ease-settle',
                    index === active ? 'opacity-100' : 'translate-y-4 scale-95 opacity-0',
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
