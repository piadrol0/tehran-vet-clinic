import { ArticleCard } from '@/components/article-card';
import { Vitals } from '@/components/care/vitals';
import { PairHeading } from '@/components/ui/pair-heading';
import { TextLink } from '@/components/ui/text-link';
import { articleBySlug } from '@/content/articles';
import { species } from '@/content/species';

const featured = ['first-year-vaccines', 'toxic-foods', 'polluted-days'].map((slug) => articleBySlug(slug)!);

export function Care() {
  return (
    <section aria-labelledby="care-title" className="wrap pb-(--section)">
      <div className="mb-12 grid items-end gap-6 lg:grid-cols-2">
        <PairHeading id="care-title" pair={['عددهای سالم', 'عادت‌های خوب']} />
        <p className="max-w-[34rem] text-lg text-ink-2 lg:justify-self-end">
          این سه عدد را وقتی حالش خوب است اندازه بگیرید و جایی بنویسید. روزی که حالش بد شود، اولین سؤال ما همین‌هاست.
        </p>
      </div>
      <Vitals species={species.map(({ id, name, face, vitals, advice }) => ({ id, name, face, vitals, advice }))} />
      <div className="mt-20">
        <ul className="rail grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((article) => (
            <li key={article.slug} className="sm:max-lg:last:hidden">
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      </div>
      <TextLink href="/care" className="relative mt-8">
        همهٔ دانستنی‌ها
      </TextLink>
    </section>
  );
}
