import { ArticleCard } from '@/components/article-card';
import { BookingBanner } from '@/components/booking-banner';
import { Vitals } from '@/components/care/vitals';
import { PageHead } from '@/components/page-head';
import { SourceList } from '@/components/source-list';
import { Fold } from '@/components/ui/fold';
import { articles, vitalSources } from '@/content/articles';
import { picture } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'مراقبت از حیوان خانگی',
  description:
    'دما، نبض و نفس معمولی سگ، گربه و مرغ عشق چنده؟ چی براشون سمیه؟ کِی باید همین الان راه بیفتید؟ کوتاه و ساده نوشتیم، با منبع.',
  path: '/care',
});

export default function CarePage() {
  return (
    <>
      <PageHead
        title={'تو خونه چی\u00a0کار\u00a0کنیم؟'}
        lead="بین دو تا نوبت، بیشترِ مراقبت با خودتونه. این‌ها رو کوتاه و ساده نوشتیم؛ منبع هر عدد هم پایینش هست."
        photo={{ src: picture('photos/page-care'), alt: 'گربهٔ سه‌رنگ روی قالی قرمز ایرانی لم داده و به بالا نگاه می‌کند', position: '55% 45%' }}
      />

      <div className="panel">
        <section id="articles" aria-labelledby="articles-title" className="wrap py-(--section)">
          <h2 id="articles-title" className="title mb-[clamp(1.25rem,2.4vw,2.25rem)]">
            سه چهار دقیقه وقت دارید؟
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 sm:gap-(--gap) lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        </section>

        <section id="vitals" aria-labelledby="vitals-title" className="wrap pb-(--section)">
          <div className="block-card bg-mist">
            <Vitals>
              <h2 id="vitals-title" className="title">
                از کجا بفهمم حالش خوبه؟
              </h2>
              <p className="lead mt-1 max-w-[36rem]">این سه تا عدد رو یه روز که سرحاله بگیرید و یه جا بنویسید. اگه یه روز حالش بد شد، از روی همین‌ها می‌فهمیم چی فرق کرده.</p>
            </Vitals>
            <Fold className="mt-2" heading="h3" title="این عددها از کجا اومده؟">
              <SourceList sources={vitalSources} />
            </Fold>
          </div>
        </section>

        <BookingBanner title="جوابتون رو پیدا نکردید؟" text="بیاریدش ببینیمش. بگید چه روزی خوبه، ساعتش رو با هم جور می‌کنیم." />
      </div>
    </>
  );
}
