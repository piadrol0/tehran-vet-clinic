import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import type { Article } from '@/content/articles';
import { cx } from '@/lib/cx';
import { toFa } from '@/lib/fa';

type Props = {
  article: Article;
  sizes: string;
  /** On wide screens a flatter picture, so that cards of different widths still line up. */
  large?: boolean;
  /** Below this width the card lies on its side. On phones it shrinks to a small picture and the title. */
  row?: 'sm' | 'lg';
};

/** Photograph, title, excerpt, reading time: always in this order. */
export const ArticleCard = ({ article, sizes, large, row }: Props) => (
  <Link href={`/care/${article.slug}`} className={cx('card lift flex h-full p-2', row === 'lg' ? 'lg:flex-col' : row ? 'sm:flex-col' : 'flex-col')}>
    <span
      className={cx(
        'shot aspect-[1.5]',
        row && 'max-sm:aspect-square max-sm:w-28 max-sm:flex-none',
        row === 'lg' && 'sm:max-lg:w-2/5 sm:max-lg:flex-none',
        large && 'lg:aspect-auto lg:h-[clamp(16rem,25vw,23rem)]',
      )}
    >
      <Photo src={article.photo} alt={article.photoAlt} position={article.position} sizes={sizes} />
    </span>
    <div className={cx('flex grow flex-col px-3', row ? 'max-sm:justify-center max-sm:pe-1 sm:pt-4 sm:pb-3' : 'pt-4 pb-3')}>
      <h3 className={cx('subtitle text-balance', large && 'lg:text-2xl!')}>{article.title}</h3>
      <p className={cx('mt-1 text-pretty text-ink-2', row && 'max-sm:hidden')}>{article.excerpt}</p>
      <p className={cx('text-sm text-ink-3', row ? 'max-sm:mt-1 sm:mt-auto sm:pt-3' : 'mt-auto pt-3')}>{toFa(article.minutes)} دقیقه‌ای می‌خونیدش</p>
    </div>
  </Link>
);
