import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/article-card';
import { BookingBanner } from '@/components/booking-banner';
import { DoctorProfile } from '@/components/doctor-profile';
import { PageHead } from '@/components/page-head';
import { ButtonLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { SampleTag } from '@/components/ui/sample-tag';
import { articleBySlug } from '@/content/articles';
import { doctorByService } from '@/content/doctors';
import { serviceBySlug, serviceName, services } from '@/content/services';
import { site } from '@/content/site';
import { cx } from '@/lib/cx';
import { breadcrumbSchema, JsonLd, pageMetadata, serviceSchema } from '@/lib/seo';

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const service = serviceBySlug((await params).slug);
  if (!service) return {};
  return pageMetadata({ title: service.fullName, description: service.description, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const service = serviceBySlug((await params).slug);
  if (!service) notFound();

  const { slug, lead, book, photo, photoAlt, position, includes, prepare, callUs, urgent } = service;
  const name = serviceName(service);
  const doctor = doctorByService(slug);
  const article = articleBySlug(service.article);
  const trail = [{ label: 'خدمات', href: '/services' as const }];
  const booking = `/appointment?service=${slug}` as const;

  return (
    <>
      {!site.servicesAreSamples && <JsonLd data={serviceSchema(service)} />}
      <JsonLd data={breadcrumbSchema(trail, { label: name, path: `/services/${slug}` })} />

      <PageHead title={name} lead={lead} trail={trail} photo={{ src: photo, alt: photoAlt, position }}>
        {urgent ? (
          <>
            <ButtonLink href={site.phone.href}>{book}</ButtonLink>
            <ButtonLink href="/contact" look="white">
              شماره و آدرس
            </ButtonLink>
          </>
        ) : (
          <>
            <ButtonLink href={booking}>{book}</ButtonLink>
            <ButtonLink href="/contact" look="white">
              شماره و آدرس
            </ButtonLink>
          </>
        )}
      </PageHead>

      <div className="panel">
        <section aria-labelledby="includes-title" className="wrap py-(--section)">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <h2 id="includes-title" className="title">
              چی کار می‌کنیم؟
            </h2>
            <SampleTag show={site.servicesAreSamples}>لیست خدمات نمونه‌ست</SampleTag>
          </div>
          <dl className="mt-[clamp(1.5rem,2.8vw,2.75rem)] grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {includes.map(({ title, text }) => (
              <div key={title} className="relative ps-[2.625rem] sm:ps-0">
                <dt className="subtitle">
                  <Icon
                    shape={icons.check}
                    size={18}
                    className="absolute start-0 top-0 box-content rounded-full bg-azure p-1.5 text-white sm:static sm:mb-3 sm:block"
                    style={{ strokeWidth: 2.25 }}
                  />
                  {title}
                </dt>
                <dd className="mt-0.5 text-ink-2">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="wrap">
          <div className="block-card grid items-start gap-(--gap) bg-mist lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <section aria-labelledby="prepare-title" className="card-float p-5 sm:p-8">
              <h2 id="prepare-title" className="subtitle text-2xl!">
                {urgent ? 'تا برسید' : 'قبل از اومدن'}
              </h2>
              {!urgent && <p className="text-ink-2">هر کدوم آماده شد، تیکش رو بزنید.</p>}
              {urgent ? (
                <ul className="dots mt-4 space-y-3 text-lg">
                  {prepare.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-3 divide-y divide-ink/10">
                  {prepare.map((item) => (
                    <li key={item}>
                      <label className="tick">
                        <input type="checkbox" />
                        <span>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section aria-labelledby="call-title" className="rounded-(--card) bg-peach p-5 text-[#5c2a19] sm:p-8">
              <h2 id="call-title" className="subtitle text-2xl!">
                {urgent ? 'برای این‌ها صبر نکنید' : 'این‌ها رو دیدید؟ منتظر نوبت نمونید'}
              </h2>
              <ul className="mt-4 space-y-3">
                {callUs.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon shape={icons.alert} className="mt-1 flex-none" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href={site.phone.href} className="btn btn-white btn-sm mt-6">
                <Icon shape={icons.phone} size={18} />
                همین الان زنگ بزنید
              </a>
            </section>
          </div>
        </div>

        {doctor && (
          <section aria-labelledby="doctor-title" className="wrap pt-(--section)">
            <h2 id="doctor-title" className="title mb-[clamp(1.5rem,2.8vw,2.75rem)]">
              کدوم دکتر می‌بینتش؟
            </h2>
            <div className={cx('grid gap-(--gap)', article && 'lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]')}>
              <DoctorProfile doctor={doctor} within={slug} heading="h3" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 38vw, 88vw" />
              {article && <ArticleCard row="lg" article={article} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 37vw, 168px" />}
            </div>
          </section>
        )}

        <nav aria-label="بقیهٔ خدمات" className="wrap flex flex-wrap items-center gap-2.5 py-(--section)">
          <span className="subtitle me-2 max-sm:w-full">کار دیگه‌ای دارید؟</span>
          {services
            .filter((other) => other !== service)
            .map((other) => (
              <Link key={other.slug} href={`/services/${other.slug}`} className="chip">
                {serviceName(other)}
              </Link>
            ))}
        </nav>

        {urgent ? (
          <BookingBanner title="عجله‌ای نیست؟" text="پس نوبت بگیرید که معطل نشید. بگید چه روزی براتون خوبه، زنگ می‌زنیم." />
        ) : (
          <BookingBanner href={booking} />
        )}
      </div>
    </>
  );
}
