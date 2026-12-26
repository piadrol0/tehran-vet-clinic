import type { CSSProperties } from 'react';
import services from '@/assets/services.svg';
import tehran from '@/assets/tehran.svg';
import { cx } from '@/lib/cx';

/** «طهران» and «خدمات» in the hand of the logo, drawn from El Messiri. */
const words = { tehran, services };

type Props = { name?: keyof typeof words; className?: string };

/** One of these words, very large. A mask, so the stylesheet picks its colour. Decoration only: wherever it stands, the text says it too. */
export const Word = ({ name = 'tehran', className }: Props) => {
  const { src, width, height } = words[name];
  return <span aria-hidden="true" className={cx('word', className)} style={{ '--word': `url(${src})`, '--word-ratio': `${width}/${height}` } as CSSProperties} />;
};
