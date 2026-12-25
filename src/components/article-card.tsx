import { Arrow } from '@/components/ui/arrow';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import type { Article } from '@/content/articles';
import { toFa } from '@/lib/fa';

/** Folder with the photograph on its cover and the paper showing underneath. */
export const ArticleCard = ({ article }: { article: Article }) => (
  <Link href={`/care/${article.slug}`} className="group block h-full">
    <span className="folder-box block h-full">
      <span className="folder folder-paper">
        <span className="relative block aspect-[4/3.1] w-full overflow-hidden">
          <Photo
            src={article.cover}
            alt={article.photoAlt}
            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
            className="absolute inset-0 transition-transform duration-700 ease-settle group-hover:scale-[1.025]"
          />
        </span>
        <span className="flex grow flex-col px-7 pt-6 pb-6">
          <span className="block text-xl text-balance">{article.title}</span>
          <span className="mt-2 mb-6 block text-sm text-ink-2">{article.excerpt}</span>
          <span className="mt-auto flex items-center justify-between text-sm text-ink-3">
            {toFa(article.minutes)} دقیقه
            <Arrow white />
          </span>
        </span>
      </span>
    </span>
  </Link>
);
