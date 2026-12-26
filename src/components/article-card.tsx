import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import type { Article } from '@/content/articles';
import { toFa } from '@/lib/fa';

/** Photograph, title, reading time. On phones the card lies on its side, so that a list of them stays short. */
export const ArticleCard = ({ article }: { article: Article }) => (
  <Link href={`/care/${article.slug}`} className="card lift flex h-full p-2 sm:flex-col">
    <span className="shot aspect-square w-20 flex-none max-[15rem]:hidden sm:aspect-[1.6] sm:w-auto">
      <Photo
        src={article.photo}
        alt={article.photoAlt}
        position={article.position}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 120px"
      />
    </span>
    <span className="flex grow flex-col justify-center px-3 sm:justify-between sm:pt-3 sm:pb-2">
      <h3 className="subtitle text-pretty max-sm:text-(length:--text-lg)!">{article.title}</h3>
      <span className="text-sm text-ink-3 sm:pt-1">{toFa(article.minutes)} دقیقه‌ای می‌خونیدش</span>
    </span>
  </Link>
);
