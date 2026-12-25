import type { CSSProperties } from 'react';
import { ArticleCard } from '@/components/article-card';
import { Vitals } from '@/components/care/vitals';
import { MoreLink } from '@/components/ui/more-link';
import { articleBySlug } from '@/content/articles';

const picks = ['toxic-foods', 'first-year-vaccines', 'when-to-rush'].map((slug) => articleBySlug(slug)!);

export const Care = () => (
  <>
    <section aria-labelledby="care-title" className="wrap">
      <div className="block-card bg-mist">
        <Vitals>
          <h2 id="care-title" className="title">
            از کجا بفهمم حالش خوبه؟
          </h2>
          <p className="lead mt-2 max-w-[36rem]">
            این سه تا عدد رو وقتی سرحاله بگیرید و یه جا بنویسید. روزی که حالش بد بشه، خیلی به دردمون می‌خوره.
          </p>
        </Vitals>
      </div>
    </section>

    <section aria-labelledby="articles-title" className="wrap py-(--section)">
      <div className="head">
        <h2 id="articles-title" className="title">
          چند تا چیز که به درد می‌خوره
        </h2>
        <MoreLink href="/care">بقیه‌ش رو هم بخونید</MoreLink>
      </div>
      <ul className="rail gap-(--gap) sm:grid sm:grid-cols-3" style={{ '--stop': '80%' } as CSSProperties}>
        {picks.map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} sizes="(min-width: 640px) 31vw, 76vw" />
          </li>
        ))}
      </ul>
    </section>
  </>
);
