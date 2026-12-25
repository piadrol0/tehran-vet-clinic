import { ArticleCard } from '@/components/article-card';
import { BookingBanner } from '@/components/booking-banner';
import { Vitals } from '@/components/care/vitals';
import { PageStage } from '@/components/page-stage';
import { SourceList } from '@/components/source-list';
import { PairHeading } from '@/components/ui/pair-heading';
import { articles, vitalSources } from '@/content/articles';
import { species, speciesById } from '@/content/species';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'مراقبت و دانستنی‌ها',
  description:
    'دما، نبض و تنفس طبیعی گربه، سگ و مرغ عشق، شمارندهٔ تنفس، و راهنمای کوتاه واکسن، خوراکی‌های سمی، روزهای آلودهٔ تهران و نشانه‌های فوریت؛ همه با منبع.',
  path: '/care',
});

const bird = speciesById('bird');

export default function CarePage() {
  return (
    <>
      <PageStage
        word="care"
        pair={['دانستن', 'نترسیدن']}
        lead="راهنمای کوتاه برای روزهای بین دو نوبت. هر عددی که اینجا می‌بینید منبع دارد."
        subject={{ animal: bird.image, alt: bird.picture }}
      />

      <section id="vitals" aria-labelledby="vitals-title" className="wrap pt-(--section)">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-2">
          <PairHeading id="vitals-title" pair={['سه عدد', 'یک دفترچه']} />
          <p className="max-w-[34rem] text-lg text-ink-2 lg:justify-self-end">
            وقتی حالش خوب است اندازه بگیرید و بنویسید. روزی که حالش بد شود، فرقش را با همین عددها می‌فهمیم.
          </p>
        </div>
        <Vitals species={species.map(({ id, name, face, vitals, advice }) => ({ id, name, face, vitals, advice }))} counter />
        <details className="faq-item mt-8 max-w-[46rem]">
          <summary className="inline-flex min-h-11 items-center gap-2 text-sm font-medium">
            <span className="link">منبع این عددها</span>
          </summary>
          <div className="pt-2 pb-4">
            <SourceList sources={vitalSources} />
          </div>
        </details>
      </section>

      <section aria-labelledby="articles-title" className="wrap pt-(--section)">
        <PairHeading id="articles-title" pair={['خواندنی', 'کوتاه']} className="mb-12" />
        <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      </section>

      <BookingBanner />
    </>
  );
}
