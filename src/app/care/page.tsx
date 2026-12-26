import { ArticleCard } from '@/components/article-card';
import { BookingBanner } from '@/components/booking-banner';
import { BreathCounter } from '@/components/care/breath-counter';
import { Vitals } from '@/components/care/vitals';
import { PageHead } from '@/components/page-head';
import { SourceList } from '@/components/source-list';
import { articles, vitalSources } from '@/content/articles';
import { cx } from '@/lib/cx';
import { picture } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'مراقبت از حیوان خانگی',
  description:
    'دما، نبض و نفس معمولی سگ، گربه و مرغ عشق چنده؟ چی براشون سمیه؟ کِی باید همین الان راه بیفتید؟ کوتاه و ساده نوشتیم، با منبع.',
  path: '/care',
});

/** On wide screens the first two are larger; the rest share one row. */
const place = (index: number) => ['lg:col-span-7', 'lg:col-span-5'][index] ?? 'lg:col-span-3';

export default function CarePage() {
  return (
    <>
      <PageHead
        title={'تو خونه چی\u00a0کار\u00a0کنیم؟'}
        lead="بین دو تا نوبت، بیشترِ مراقبت با خودتونه. این‌ها رو کوتاه و ساده نوشتیم؛ منبع هر عدد هم پایینش هست."
        photo={{ src: picture('photos/page-care'), alt: 'زنی کنار سگ شیبایش روی مبل دراز کشیده و او را بغل کرده است', position: '66% 60%' }}
      >
        <a href="#articles" className="chip">
          خوندنی‌ها
        </a>
        <a href="#vitals" className="chip">
          دما، نبض و نفس
        </a>
      </PageHead>

      <div className="panel">
        <section id="articles" aria-labelledby="articles-title" className="wrap py-(--section)">
          <h2 id="articles-title" className="title mb-[clamp(1.5rem,2.8vw,2.75rem)]">
            سه چهار دقیقه وقت دارید؟
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-(--gap) lg:grid-cols-12">
            {articles.map((article, index) => (
              <li key={article.slug} className={cx('rise', place(index))}>
                <ArticleCard
                  article={article}
                  large={index < 2}
                  row={index ? 'sm' : undefined}
                  sizes={`(min-width: 1024px) ${index < 2 ? 52 : 23}vw, (min-width: 640px) 46vw, ${index ? '168px' : '90vw'}`}
                />
              </li>
            ))}
          </ul>
        </section>

        <section id="vitals" aria-labelledby="vitals-title" className="wrap pb-(--section)">
          <div className="block-card bg-mist">
            <Vitals counter={BreathCounter}>
              <h2 id="vitals-title" className="title">
                از کجا بفهمم حالش خوبه؟
              </h2>
              <p className="lead mt-2 max-w-[36rem]">
                این سه تا عدد رو یه روز که سرحاله بگیرید و یه جا بنویسید. اگه یه روز حالش بد شد، از روی همین‌ها می‌فهمیم چی فرق کرده.
              </p>
            </Vitals>
            <details className="faq-item mt-2">
              <summary className="inline-flex min-h-11 items-center px-1 text-sm font-semibold">
                <span className="link">این عددها از کجا اومده؟</span>
              </summary>
              <div className="px-1 pt-1">
                <SourceList sources={vitalSources} />
              </div>
            </details>
          </div>
        </section>

        <BookingBanner title="جوابتون رو پیدا نکردید؟" text="بیاریدش ببینیمش. بگید چه روزی خوبه، ساعتش رو با هم جور می‌کنیم." />
      </div>
    </>
  );
}
