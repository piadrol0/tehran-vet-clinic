'use client';

import type { StaticImageData } from 'next/image';
import { useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/ui/icon';
import { Photo } from '@/components/ui/photo';
import { cx } from '@/lib/cx';
import { toFa } from '@/lib/fa';

type Picture = { id: string; title: string; text: string; photo: StaticImageData; alt: string; position?: string };

/** Tiles on wide screens, in rows of 2, 3 and 3. */
const spans = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-3',
  'lg:col-span-5',
  'lg:col-span-4',
];

type Props = { pictures: Picture[]; /** Swipe sideways on phones instead of stacking. */ rail?: boolean };

export function Gallery({ pictures, rail }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const current = pictures[index]!;

  const open = (next: number) => {
    setIndex(next);
    setOpened(true);
    dialog.current?.showModal();
  };
  const step = (by: number) => setIndex((value) => (value + by + pictures.length) % pictures.length);

  // Right to left: the next picture lies to the left.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') step(1);
    if (event.key === 'ArrowRight') step(-1);
  };

  return (
    <>
      <ul className={cx('grid gap-4 sm:grid-cols-2 lg:grid-cols-12', rail && 'rail')}>
        {pictures.map((picture, i) => (
          <li key={picture.id} className={cx('max-lg:odd:last:sm:col-span-2', spans[i % spans.length])}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative isolate block h-64 w-full overflow-clip rounded-card text-start text-white sm:h-80 xl:h-[23rem]"
            >
              <Photo
                src={picture.photo}
                alt={picture.alt}
                position={picture.position}
                sizes={i % spans.length < 2 ? '(min-width: 1024px) 54vw, (min-width: 640px) 48vw, 94vw' : '(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 94vw'}
                className="absolute inset-0 -z-10 transition-transform duration-700 ease-settle group-hover:scale-[1.025]"
              />
              <span className="glass glass-smoke glass-label absolute start-3 bottom-3 rounded-full px-5 py-2.5">{picture.title}</span>
              <span className="arrow arrow-white absolute end-4 top-4" aria-hidden="true">
                <Icon name="expand" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="نمایش عکس"
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="sheet on-dark m-auto max-h-none w-[min(96vw,76rem)] max-w-none overflow-visible bg-transparent text-white backdrop:bg-[rgb(23_56_74/0.82)] backdrop:backdrop-blur-md"
      >
        <figure className="overflow-clip rounded-card bg-dusk">
          <div className="relative h-[min(68svh,44rem)] bg-ink">
            {opened && (
              <Photo key={current.id} src={current.photo} alt={current.alt} sizes="(min-width: 1280px) 1216px, 96vw" className="object-contain!" />
            )}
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
                <Icon name="chevron" className="rotate-180" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="عکس بعدی" className="arrow arrow-white">
                <Icon name="chevron" />
              </button>
            </span>
          </figcaption>
        </figure>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="بستن"
          className="arrow arrow-white absolute end-4 top-4"
        >
          <Icon name="close" />
        </button>
      </dialog>
    </>
  );
}
