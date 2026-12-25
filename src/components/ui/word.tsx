import type { CSSProperties } from 'react';
import { words, type WordName } from '@/content/words';
import { cx } from '@/lib/cx';

/** Giant display word behind a page's subject. Decorative: the real heading carries the meaning. */
export const Word = ({ name, className, style }: { name: WordName; className?: string; style?: CSSProperties }) => {
  const { src, width, height } = words[name];
  return (
    <span
      aria-hidden="true"
      className={cx('word', className)}
      style={{ '--word': `url(${src})`, '--word-ratio': `${width}/${height}`, ...style } as CSSProperties}
    />
  );
};
