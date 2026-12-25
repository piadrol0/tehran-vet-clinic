import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import type { GalleryItem } from '@/content/gallery';
import { cx } from '@/lib/cx';
import { Opener } from './opener';

/**
 * Uneven on purpose: one wide and one tall picture with two small ones that close the gap, then three upright ones, then
 * two wide ones. `sizes` and `heights` are the frame on wide screens, tablets and phones.
 */
const tiles: { place: string; sizes: string; heights: string }[] = [
  { place: 'col-span-2 lg:col-span-7 aspect-[1.45] sm:aspect-[1.7]', sizes: 'min(52vw,47rem), 90vw, 90vw', heights: 'min(27vw,24rem), 53vw, 62vw' },
  { place: 'sm:row-span-2 lg:col-span-5 aspect-square sm:aspect-auto', sizes: 'min(37vw,34rem), 44vw, 44vw', heights: 'min(48vw,44rem), 68vw, 44vw' },
  { place: 'lg:col-span-3 aspect-square sm:aspect-[1.34]', sizes: 'min(22vw,20rem), 44vw, 44vw', heights: 'min(20vw,18rem), 33vw, 44vw' },
  { place: 'max-sm:col-span-2 lg:col-span-4 aspect-[1.45] sm:aspect-[1.34]', sizes: 'min(30vw,27rem), 44vw, 90vw', heights: 'min(20vw,18rem), 33vw, 62vw' },
  { place: 'lg:col-span-4 aspect-[0.82] sm:aspect-[0.92]', sizes: 'min(30vw,27rem), 44vw, 44vw', heights: 'min(27vw,24rem), 48vw, 54vw' },
  { place: 'lg:col-span-4 aspect-[0.82] sm:aspect-[0.92]', sizes: 'min(30vw,27rem), 44vw, 44vw', heights: 'min(27vw,24rem), 48vw, 54vw' },
  { place: 'max-lg:col-span-2 lg:col-span-4 aspect-[1.45] sm:aspect-[1.7]', sizes: 'min(30vw,27rem), 90vw, 90vw', heights: 'min(27vw,24rem), 53vw, 62vw' },
  { place: 'lg:col-span-7 aspect-square sm:aspect-[1.34]', sizes: 'min(52vw,47rem), 44vw, 44vw', heights: 'min(27vw,24rem), 33vw, 44vw' },
  { place: 'lg:col-span-5 aspect-square sm:aspect-[1.34]', sizes: 'min(37vw,34rem), 44vw, 44vw', heights: 'min(27vw,24rem), 33vw, 44vw' },
];

/** The first four make a complete picture on their own, and on phones three of them are enough. */
const taste = 4;

/** Every photograph opens large. */
export const Gallery = ({ pictures }: { pictures: GalleryItem[] }) => (
  <Opener pictures={pictures}>
    <ul className="grid grid-cols-2 gap-2.5 sm:gap-(--gap) lg:auto-rows-[clamp(16rem,26vw,24rem)] lg:grid-cols-12 lg:grid-rows-[clamp(16rem,26vw,24rem)_clamp(13rem,19vw,18rem)]">
      {pictures.map(({ id, title, photo, alt, position }, index) => {
        const { place, sizes, heights } = tiles[index % tiles.length]!;
        const [wide, tablet, phone] = sizes.split(', ');
        return (
          <li key={id} className={cx('rise lg:aspect-auto', place, pictures.length === taste && index === taste - 1 && 'max-sm:hidden')}>
            <button type="button" data-tile={index} className="lift relative block size-full rounded-[1.75rem] text-start">
              <span className="shot absolute! inset-0 rounded-[1.75rem]!">
                <Photo
                  src={photo}
                  alt={alt}
                  position={position}
                  sizes={`(min-width: 1024px) ${wide}, (min-width: 640px) ${tablet}, ${phone}`}
                  heights={heights}
                />
              </span>
              <span className="absolute start-3 bottom-3 flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold sm:start-4 sm:bottom-4 sm:text-base">
                {title}
                <Icon shape={icons.expand} size={14} />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  </Opener>
);
