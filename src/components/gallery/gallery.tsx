import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import type { GalleryItem } from '@/content/gallery';
import { cx } from '@/lib/cx';
import { Opener } from './opener';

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

/** The same tiles as shares of the window. */
const widths = [52, 37, 30, 30, 30, 22, 37, 30];

/** Share of the window that a tile takes on tablets: half, or all of it when one is left over. */
const onTablet = (index: number, count: number) => (count % 2 && index === count - 1 ? 91 : 48);

type Props = { pictures: GalleryItem[]; /** Swipe sideways on phones instead of stacking. */ rail?: boolean };

export const Gallery = ({ pictures, rail }: Props) => (
  <Opener pictures={pictures}>
    <ul className={cx('grid gap-4 sm:grid-cols-2 lg:grid-cols-12', rail && 'rail')}>
      {pictures.map(({ id, title, photo, alt, position }, index) => (
        <li key={id} className={cx('max-lg:odd:last:sm:col-span-2', spans[index % spans.length])}>
          <button
            type="button"
            data-tile={index}
            className="group relative isolate block h-64 w-full overflow-clip rounded-card text-start text-white sm:h-80 xl:h-[23rem]"
          >
            <Photo
              src={photo}
              alt={alt}
              position={position}
              sizes={`(min-width: 1024px) ${widths[index % spans.length]}vw, (min-width: 640px) ${onTablet(index, pictures.length)}vw, ${rail ? 74 : 86}vw`}
              heights="23rem, 20rem, 16rem"
              className="absolute inset-0 -z-10 transition-transform duration-700 ease-settle group-hover:scale-[1.025]"
            />
            <span className="glass glass-smoke glass-label absolute start-3 bottom-3 rounded-full px-5 py-2.5">{title}</span>
            <span className="arrow arrow-white absolute end-4 top-4" aria-hidden="true">
              <Icon shape={icons.expand} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  </Opener>
);
