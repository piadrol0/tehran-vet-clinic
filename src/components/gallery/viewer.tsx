'use client';

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Picture } from '@/components/ui/picture';
import type { GalleryItem } from '@/content/gallery';
import { toFa } from '@/lib/fa';

/** The tile's own file is already here, so it stands in until the large one has arrived. */
const small = (index: number) => {
  const tile = document.querySelector<HTMLImageElement>(`[data-tile="${index}"] img`);
  return tile?.currentSrc ? `url("${tile.currentSrc}") center / contain no-repeat` : undefined;
};

/** One photograph at a time, over the page. Opens as soon as it is on the page. */
export function Viewer({ pictures, start }: { pictures: GalleryItem[]; start: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const current = pictures[index]!;

  useLayoutEffect(() => dialog.current!.showModal(), []);

  const step = (by: number) => setIndex((value) => (value + by + pictures.length) % pictures.length);

  // Right to left: the next picture lies to the left.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') step(1);
    if (event.key === 'ArrowRight') step(-1);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="نمایش عکس"
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      className="sheet on-dark m-auto max-h-none w-[min(96vw,76rem)] max-w-none overflow-visible bg-transparent text-white backdrop:bg-[rgb(23_56_74/0.82)] backdrop:backdrop-blur-md"
    >
      <figure className="overflow-clip rounded-card bg-dusk">
        <div className="relative h-[min(68svh,44rem)] bg-ink">
          <Picture
            key={current.id}
            src={current.photo}
            alt={current.alt}
            sizes="(min-width: 1280px) 1216px, 96vw"
            fetchPriority="high"
            className="size-full object-contain"
            style={{ background: small(index) }}
          />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <span aria-live="polite" className="max-w-[40rem]">
            <span className="block text-lg">{current.title}</span>
            <span className="block text-sm">{current.text}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="me-2 text-sm tabular-nums">
              {toFa(index + 1)} از {toFa(pictures.length)}
            </span>
            <button type="button" onClick={() => step(-1)} aria-label="عکس قبلی" className="arrow arrow-white">
              <Icon shape={icons.chevron} className="rotate-180" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="عکس بعدی" className="arrow arrow-white">
              <Icon shape={icons.chevron} />
            </button>
          </span>
        </figcaption>
      </figure>
      <button type="button" onClick={() => dialog.current?.close()} aria-label="بستن" className="arrow arrow-white absolute end-4 top-4">
        <Icon shape={icons.close} />
      </button>
    </dialog>
  );
}
