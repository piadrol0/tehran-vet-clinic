import type { SVGProps } from 'react';
import { cx } from '@/lib/cx';

type Props = SVGProps<SVGSVGElement> & {
  /** One of the outlines in `icons`. Passed in, so that a page only loads those it shows. */
  shape: string;
  size?: number;
};

export const Icon = ({ shape, size = 20, className, ...props }: Props) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={cx('icon', className)} {...props}>
    <path d={shape} />
  </svg>
);
