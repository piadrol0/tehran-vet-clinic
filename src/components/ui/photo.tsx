import type { ComponentProps } from 'react';
import { cx } from '@/lib/cx';
import type { PictureData } from '@/lib/pictures';
import { Picture } from './picture';

type Props = Omit<ComponentProps<typeof Picture>, 'style'> & {
  /** Height of the frame, one entry for each in `sizes`. Only for frames that are taller than the photograph. */
  heights?: string;
  /** Focal point, as in the CSS property. */
  position?: string;
};

/** In a tall frame the sides of the photograph are cut off, but they are part of the file: it has to be wider than the frame. */
const wideEnough = (sizes: string, heights: string, { width, height }: PictureData) => {
  const tall = heights.split(', ');
  const ratio = (width / height).toFixed(2);
  return sizes
    .split(', ')
    .map((entry, index) => entry.replace(/[^ ]+$/, (frame) => `max(${frame}, ${ratio} * ${tall[index]})`))
    .join(', ');
};

/** Every photograph on the site: fills its frame, loads late, and starts from its own three colours. */
export const Photo = ({ src, sizes, heights, className, position, ...props }: Props) => (
  <Picture
    src={src}
    sizes={heights ? wideEnough(sizes, heights, src) : sizes}
    className={cx('size-full object-cover', className)}
    style={{ objectPosition: position, backgroundImage: src.tint && `linear-gradient(${src.tint})` }}
    {...props}
  />
);
