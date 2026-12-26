import type { CSSProperties } from 'react';
import services from '@/assets/services.svg';
import { cx } from '@/lib/cx';

/**
 * «خدمات», very large, in the hand of the logo; drawn from El Messiri. A mask, so the stylesheet picks its colour.
 * Decoration only: the title beside it says it too.
 */
export const Word = ({ className }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={cx('word', className)}
    style={{ '--word': `url(${services.src})`, '--word-ratio': `${services.width}/${services.height}` } as CSSProperties}
  />
);
