import type { ComponentProps } from 'react';
import type { PictureData } from '@/lib/pictures';

type Props = {
  src: PictureData;
  /** Another cut for phones, where a tall frame would show only a strip of the wide picture. */
  narrow?: { src: PictureData; sizes: string };
  alt: string;
  /** Width in the layout, as in the HTML attribute. The last entry is the one phones use. */
  sizes: string;
  /** The main picture of the page: fetched before all others. */
  lead?: boolean;
} & Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'sizes' | 'alt' | 'width' | 'height' | 'loading'>;

/** On phones with three pixels to a point, two are enough: nobody can tell, and the file is half as heavy. */
const forPhones = (sizes: string) =>
  `(max-width: 639px) and (min-resolution: 2.5dppx) calc(${sizes.split(/, (?![^(]*\))/).at(-1)} * 0.66), ${sizes}`;

const files = ({ src, widths }: PictureData) => widths.map((width) => `${src}-${width}.avif ${width}w`).join(', ');

/** Every raster picture on the site. The browser picks the smallest file that is sharp enough. */
export const Picture = ({ src, narrow, alt, sizes, lead, ...img }: Props) => (
  <picture>
    {narrow && <source media="(max-width: 639px)" type="image/avif" srcSet={files(narrow.src)} sizes={forPhones(narrow.sizes)} />}
    <source type="image/avif" srcSet={files(src)} sizes={forPhones(sizes)} />
    <img
      src={`${src.src}.webp`}
      alt={alt}
      width={src.width}
      height={src.height}
      loading={lead ? 'eager' : 'lazy'}
      fetchPriority={lead ? 'high' : undefined}
      decoding="async"
      {...img}
    />
  </picture>
);
