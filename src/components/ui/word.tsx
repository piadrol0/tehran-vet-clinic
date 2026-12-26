import type { CSSProperties } from 'react';
import tehran from '@/assets/tehran.svg';
import { cx } from '@/lib/cx';

/**
 * طهران in the hand of the logo, drawn from El Messiri. A mask, so the stylesheet picks its colour.
 * Decoration only: wherever it stands, the name is there as text too.
 */
const word = { '--word': `url(${tehran.src})`, '--word-ratio': `${tehran.width}/${tehran.height}` } as CSSProperties;

export const Word = ({ className }: { className?: string }) => <span aria-hidden="true" className={cx('word', className)} style={word} />;
