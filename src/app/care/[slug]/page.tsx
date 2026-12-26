import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookingBanner } from '@/components/booking-banner';
import { PageHead } from '@/components/page-head';
import { SourceList } from '@/components/source-list';
import { CheckList } from '@/components/ui/check-list';
import { Fold } from '@/components/ui/fold';
import { MoreLink } from '@/components/ui/more-link';
import { Photo } from '@/components/ui/photo';
import { RowLink } from '@/components/ui/row-link';
import { articleBySlug, articles } from '@/content/articles';
import { dateLabel } from '@/lib/calendar';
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

  const at = articles.indexOf(article);
  const more = [1, 2].map((step) => articles[(at + step) % articles.length]!);
  const trail = [{ label: 'مراقبت', href: '/care' as const }];

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <JsonLd data={breadcrumbSchema(trail, { label: article.title, path: `/care/${article.slug}` })} />

      <article>
        <PageHead title={article.title} long lead={article.excerpt} trail={trail} photo={{ src: article.photo, alt: article.photoAlt, position: article.position }} />

        <div className="panel">
          <div className="wrap grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-5 py-(--section) lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
            <aside aria-labelledby="summary-title" className="card-float p-5 sm:p-7 lg:sticky lg:top-28">
              <h2 id="summary-title" className="subtitle text-2xl!">
                خلاصه‌ش اینه
              </h2>
              <CheckList items={article.summary} className="mt-4 space-y-3" />
              <p className="mt-5 border-t border-ink/10 pt-4 text-sm text-ink-2">
                کاملش رو {toFa(article.minutes)} دقیقه‌ای می‌خونید. آخرین بار <span className="whitespace-nowrap">{dateLabel(article.checked)}</span> با منبع‌ها چکش کردیم.
              </p>
            </aside>

            <div className="space-y-2">
              {article.sections.map(({ title, blocks }) => (
                <Fold key={title} heading="h2" title={title}>
                  <div className="reading">
                    {blocks.map((block, order) =>
                      'p' in block ? (
                        <p key={order}>{block.p}</p>
                      ) : (
                        <ul key={order} className="dots">
                          {block.list.map((item) => (
                            <li key={item}>
                              <Point text={item} />
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                </Fold>
              ))}
              <Fold heading="h2" title="این‌ها رو از کجا می‌گیم؟">
                <SourceList sources={article.sources} />
                <p className="mt-3 text-sm">خوندن این‌ها جای معاینه رو نمی‌گیره. اگه حالش نگرانتون کرده، زنگ بزنید.</p>
              </Fold>
            </div>
          </div>

          <section aria-labelledby="more-title" className="wrap pb-(--section)">
            <div className="head">
              <h2 id="more-title" className="title">
                این‌ها رو هم بخونید
              </h2>
              <MoreLink href="/care">همهٔ خوندنی‌ها</MoreLink>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 sm:gap-(--gap)">
              {more.map(({ slug, title, minutes, photo, position }) => (
                <li key={slug}>
                  <RowLink
                    href={`/care/${slug}`}
                    heading="h3"
                    title={title}
                    note={`${toFa(minutes)} دقیقه‌ای می‌خونیدش`}
                    mark={
                      <span className="row-mark shot">
                        <Photo src={photo} alt="" position={position} sizes="112px" />
                      </span>
                    }
                  />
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
