import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookingBanner } from '@/components/booking-banner';
import { DoctorProfile } from '@/components/doctor-profile';
import { PageHead } from '@/components/page-head';
import { ButtonLink } from '@/components/ui/button';
import { Fold } from '@/components/ui/fold';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import { RowLink } from '@/components/ui/row-link';
import { SampleTag } from '@/components/ui/sample-tag';
import { articleBySlug } from '@/content/articles';
import { doctorByService } from '@/content/doctors';
import { serviceBySlug, serviceName, services } from '@/content/services';
import { site } from '@/content/site';
import { toFa } from '@/lib/fa';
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

  // Peach, so that nobody takes it for one row among others. Comes first and open where there is no time to lose.
  const calls = (
    <Fold
      open={urgent}
      heading="h3"
      title={urgent ? 'برای این‌ها صبر نکنید' : 'کِی نباید منتظر نوبت بمونید؟'}
      mark={<Icon shape={icons.alert} className="row-icon" />}
      className="fold-alert"
    >
      <ul className="dots space-y-1.5">
        {callUs.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a href={site.phone.href} className="btn btn-white btn-sm mt-4">
        <Icon shape={icons.phone} size={18} />
        همین الان زنگ بزنید
      </a>
    </Fold>
  );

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
        <div className="wrap grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-6 py-(--section) lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="lg:sticky lg:top-28">
            <h2 className="title">{urgent ? 'اول این‌ها رو بخونید' : 'چی خوبه بدونید؟'}</h2>
            <SampleTag show={site.servicesAreSamples} className="mt-2">
              لیست خدمات نمونه‌ست
            </SampleTag>
          </div>

          <div className="space-y-2">
            {urgent && calls}
            <Fold open={!urgent} heading="h3" title="چی کار می‌کنیم؟">
              <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {includes.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-semibold text-ink">{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </Fold>
            <Fold open={urgent} heading="h3" title={urgent ? 'تا برسید' : 'قبل از اومدن'}>
              {urgent ? (
                <ul className="dots space-y-2">
                  {prepare.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <>
                  <p>هر کدوم آماده شد، تیکش رو بزنید.</p>
                  <ul className="mt-1 divide-y divide-ink/10 text-ink">
                    {prepare.map((item) => (
                      <li key={item}>
                        <label className="tick">
                          <input type="checkbox" />
                          <span>{item}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </Fold>
            {!urgent && calls}
            {doctor && (
              <Fold heading="h3" title="کدوم دکتر می‌بینتش؟">
                <DoctorProfile doctor={doctor} within={slug} />
              </Fold>
            )}
            <Fold heading="h3" title="کار دیگه‌ای دارید؟">
              <nav aria-label="بقیهٔ خدمات" className="flex flex-wrap gap-2">
                {services
                  .filter((other) => other !== service)
                  .map((other) => (
                    <Link key={other.slug} href={`/services/${other.slug}`} className="chip text-ink">
                      {serviceName(other)}
                    </Link>
                  ))}
              </nav>
            </Fold>
            {article && (
              <RowLink
                href={`/care/${article.slug}`}
                title={article.title}
                note={`${toFa(article.minutes)} دقیقه‌ای می‌خونیدش`}
                mark={
                  <span className="row-mark shot">
                    <Photo src={article.photo} alt="" position={article.position} sizes="112px" />
                  </span>
                }
              />
            )}
          </div>
        </div>

        {urgent ? (
          <BookingBanner title="عجله‌ای نیست؟" text="پس نوبت بگیرید که معطل نشید. بگید چه روزی براتون خوبه، زنگ می‌زنیم." />
        ) : (
          <BookingBanner href={booking} />
        )}
      </div>
    </>
  );
}
