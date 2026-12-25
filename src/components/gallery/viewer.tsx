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
      className="sheet m-auto max-h-none w-[min(94vw,70rem)] max-w-none overflow-visible bg-transparent text-ink backdrop:bg-[rgb(23_72_104/0.6)] backdrop:backdrop-blur-md"
    >
      <figure className="card-float rounded-[2rem]! p-2">
        <div className="relative h-[min(70svh,46rem)] overflow-clip rounded-3xl bg-[#e2eff6]">
          <Picture
            key={current.id}
            src={current.photo}
            alt={current.alt}
            sizes="(min-width: 1192px) 1120px, 94vw"
            fetchPriority="high"
            className="size-full object-contain"
            style={{ background: small(index) }}
          />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 pt-4 pb-3 sm:px-6">
          <span aria-live="polite" className="max-w-[40rem]">
            <span className="subtitle block">{current.title}</span>
            <span className="block text-ink-2">{current.text}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="me-2 text-ink-2 tabular-nums">
              {toFa(index + 1)} از {toFa(pictures.length)}
            </span>
            <button type="button" onClick={() => step(-1)} aria-label="عکس قبلی" className="round bg-[#e2eff6]!">
              <Icon shape={icons.chevron} className="rotate-180" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="عکس بعدی" className="round bg-azure! text-white! hover:bg-cobalt!">
              <Icon shape={icons.chevron} />
            </button>
          </span>
        </figcaption>
      </figure>
      <button type="button" onClick={() => dialog.current?.close()} aria-label="بستن" className="round absolute end-5 top-5">
        <Icon shape={icons.close} />
      </button>
    </dialog>
  );
}
