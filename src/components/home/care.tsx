import { ArticleCard } from '@/components/article-card';
import { MoreLink } from '@/components/ui/more-link';
import { articleBySlug } from '@/content/articles';

const picks = ['toxic-foods', 'first-year-vaccines', 'when-to-rush'].map((slug) => articleBySlug(slug)!);

export const Care = () => (
  <section aria-labelledby="articles-title" className="wrap py-(--section)">
    <div className="head">
      <h2 id="articles-title" className="title">
        چیزهایی که کاش زودتر می‌دونستیم
      </h2>
      <MoreLink href="/care">بقیه‌ش رو هم بخونید</MoreLink>
    </div>
    <ul className="grid gap-2 sm:grid-cols-3 sm:gap-(--gap)">
      {picks.map((article) => (
        <li key={article.slug}>
          <ArticleCard article={article} />
        </li>
      ))}
    </ul>
  </section>
);
