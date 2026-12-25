import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/article-card';
import { BookingBanner } from '@/components/booking-banner';
import { PageHead } from '@/components/page-head';
import { SourceList } from '@/components/source-list';
import { CheckList } from '@/components/ui/check-list';
import { MoreLink } from '@/components/ui/more-link';
import { articleBySlug, articles } from '@/content/articles';
import { dateLabel } from '@/lib/calendar';
import { cx } from '@/lib/cx';
import { toFa } from '@/lib/fa';
import { articleSchema, breadcrumbSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/care/[slug]'>): Promise<Metadata> {
  const article = articleBySlug((await params).slug);
  if (!article) return {};
  return pageMetadata({ ...article.search, path: `/care/${article.slug}` });
}

/** «سگ: دیستمپر و هاری» starts with what the point is about, so that part is set bold. */
const Point = ({ text }: { text: string }) => {
  const [subject, ...rest] = text.split(': ');
  if (!rest.length) return text;
  return (
    <>
      <strong>{subject}:</strong> {rest.join(': ')}
    </>
  );
};

export default async function ArticlePage({ params }: PageProps<'/care/[slug]'>) {
  const article = articleBySlug((await params).slug);
  if (!article) notFound();

  const position = articles.indexOf(article);
  const more = [1, 2, 3].map((step) => articles[(position + step) % articles.length]!);
  const trail = [{ label: 'مراقبت', href: '/care' as const }];

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <JsonLd data={breadcrumbSchema(trail, { label: article.title, path: `/care/${article.slug}` })} />

      <article>
        <PageHead title={article.title} long lead={article.excerpt} trail={trail} photo={{ src: article.photo, alt: article.photoAlt, position: article.position }} />

        <div className="panel">
          <div className="wrap grid items-start gap-x-[clamp(2rem,6vw,6.5rem)] gap-y-10 py-(--section) lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
            <aside aria-labelledby="summary-title" className="card-float p-5 sm:p-7 lg:sticky lg:top-28">
              <h2 id="summary-title" className="subtitle text-2xl!">
                خلاصه‌ش اینه
              </h2>
              <CheckList items={article.summary} className="mt-4 space-y-3" />
              <p className="mt-5 border-t border-ink/10 pt-4 text-sm text-ink-2">
                خوندن کاملش {toFa(article.minutes)} دقیقه وقت می‌بره. آخرین بار <span className="whitespace-nowrap">{dateLabel(article.checked)}</span> با منبع‌ها
                چکش کردیم.
              </p>
            </aside>

            <div className="max-w-[42rem]">
              <div className="reading">
                {article.sections.map(({ title, blocks }) => (
                  <section key={title}>
                    <h2>{title}</h2>
                    {blocks.map((block, index) =>
                      'p' in block ? (
                        <p key={index}>{block.p}</p>
                      ) : (
                        <ul key={index} className="dots">
                          {block.list.map((item) => (
                            <li key={item}>
                              <Point text={item} />
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </section>
                ))}
              </div>
              <div className="mt-12 rounded-(--card) bg-[#e2eff6] px-5 py-5 sm:px-7">
                <h2 className="subtitle">این‌ها رو از کجا می‌گیم؟</h2>
                <div className="mt-1">
                  <SourceList sources={article.sources} />
                </div>
                <p className="mt-3 text-sm text-ink-2">این‌ها جای معاینه رو نمی‌گیره. اگه حالش نگرانتون کرده، زنگ بزنید.</p>
              </div>
            </div>
          </div>

          <section aria-labelledby="more-title" className="wrap pb-(--section)">
            <div className="head">
              <h2 id="more-title" className="title">
                اینا رو هم بخونید
              </h2>
              <MoreLink href="/care">همهٔ خوندنی‌ها</MoreLink>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-(--gap) lg:grid-cols-3">
              {more.map((item, index) => (
                <li key={item.slug} className={cx('rise', index === 2 && 'sm:max-lg:hidden')}>
                  <ArticleCard row="sm" article={item} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 168px" />
                </li>
              ))}
            </ul>
          </section>

          <BookingBanner />
        </div>
      </article>
    </>
  );
}
