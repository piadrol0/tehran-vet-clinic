import Image, { type StaticImageData } from 'next/image';
import { cx } from '@/lib/cx';

type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  /** The main picture of the page: fetched before everything else. */
  lead?: boolean;
};

/** Every photograph on the site: fills its frame, loads late, and starts from a blurred preview. */
export const Photo = ({ src, alt, sizes, className, position, lead }: Props) => (
  <Image
    src={src}
    alt={alt}
    sizes={sizes}
    quality={75}
    placeholder="blur"
    loading={lead ? 'eager' : 'lazy'}
    fetchPriority={lead ? 'high' : 'auto'}
    className={cx('size-full object-cover', className)}
    style={{ objectPosition: position }}
  />
);
