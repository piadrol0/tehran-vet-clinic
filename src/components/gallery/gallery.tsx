import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import type { GalleryItem } from '@/content/gallery';
import { cx } from '@/lib/cx';
import { Opener } from './opener';

/**
 * The first picture is as large as four of the others. In three columns on phones and four elsewhere that leaves no gap
 * with three, five or nine pictures, so with five of them phones show three. Every photograph opens large.
 */
export const Gallery = ({ pictures }: { pictures: GalleryItem[] }) => (
  <Opener pictures={pictures}>
    <ul className="gallery">
      {pictures.map(({ id, title, photo, alt, position }, index) => (
        <li key={id} className={cx(!index && 'col-span-2 row-span-2', pictures.length === 5 && index > 2 && 'max-sm:hidden')}>
          <button type="button" data-tile={index} aria-label={`${title}، بزرگش کنید`} className="lift relative block size-full rounded-(--round) text-start">
            <span className="shot absolute! inset-0 rounded-(--round)!">
              <Photo
                src={photo}
                alt={alt}
                position={position}
                sizes={index ? '(min-width: 640px) min(24vw, 21rem), 30vw' : '(min-width: 640px) min(47vw, 42rem), 60vw'}
                heights={index ? 'min(16vw, 14rem), 30vw' : 'min(33vw, 29rem), 61vw'}
              />
            </span>
            <span className={cx('gallery-name', index > 0 && 'max-sm:hidden')}>
              {title}
              <Icon shape={icons.expand} size={14} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  </Opener>
);
