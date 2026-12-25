import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/article-card';
import { BookingBanner } from '@/components/booking-banner';
import { PageStage } from '@/components/page-stage';
import { SourceList } from '@/components/source-list';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { articleBySlug, articles } from '@/content/articles';
import { dateLabel } from '@/lib/calendar';
import { toFa } from '@/lib/fa';
import { articleSchema, breadcrumbSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/care/[slug]'>): Promise<Metadata> {
  const article = articleBySlug((await params).slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.excerpt, path: `/care/${article.slug}` });
}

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
        <PageStage
          word="care"
          pair={article.heading}
          lead={article.excerpt}
          trail={trail}
          subject={{ photo: article.photo, alt: article.photoAlt, position: article.position }}
        />

        <div className="wrap grid items-start gap-x-4 gap-y-4 pt-(--section) lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          <aside aria-label="خلاصه" className="glass p-[clamp(1.5rem,3vw,2.5rem)] lg:sticky lg:top-28 lg:order-2">
            <h2 className="text-2xl">در یک نگاه</h2>
            <ul className="mt-5 space-y-4">
              {article.summary.map((item) => (
                <li key={item} className="flex gap-3">
                  <Icon shape={icons.check} className="mt-1.5 flex-none text-ink-2" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t hairline pt-5 text-sm text-ink-2">
              خواندنش {toFa(article.minutes)} دقیقه وقت می‌برد. آخرین بررسی: <span className="whitespace-nowrap">{dateLabel(article.checked)}</span>
            </p>
          </aside>

          <div className="paper px-[clamp(1.5rem,5vw,5rem)] py-[clamp(2rem,5vw,4.5rem)]">
            <div className="prose-fa max-w-[42rem] text-lg text-ink-2">
              {article.sections.map(({ title, blocks }) => (
                <section key={title}>
                  <h2 className="text-ink">{title}</h2>
                  {blocks.map((block, index) =>
                    'p' in block ? (
                      <p key={index}>{block.p}</p>
                    ) : (
                      <ul key={index}>
                        {block.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ),
                  )}
                </section>
              ))}
            </div>
            <div className="mt-14 border-t hairline pt-6">
              <h2 className="mb-3 text-lg">منبع‌ها</h2>
              <SourceList sources={article.sources} />
              <p className="mt-6 max-w-[42rem] text-sm text-ink-2">
                این متن برای آگاهی است و جای معاینه را نمی‌گیرد. اگر حال حیوان‌تان نگران‌تان کرده، تماس بگیرید.
              </p>
            </div>
          </div>
        </div>
      </article>

      <section aria-labelledby="more-title" className="wrap pt-(--section)">
        <h2 id="more-title" className="mb-8 text-2xl">
          بعد از این بخوانید
        </h2>
        <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((item) => (
            <li key={item.slug} className="sm:max-lg:last:hidden">
              <ArticleCard article={item} />
            </li>
          ))}
        </ul>
      </section>

      <BookingBanner />
    </>
  );
}
