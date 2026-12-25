import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/article-card';
import { BookingBanner } from '@/components/booking-banner';
import { DoctorCard } from '@/components/doctor-card';
import { PageStage } from '@/components/page-stage';
import { ButtonLink } from '@/components/ui/button';
import { FolderPhoto } from '@/components/ui/folder-photo';
import { Icon } from '@/components/ui/icon';
import { TextLink } from '@/components/ui/text-link';
import { articleBySlug } from '@/content/articles';
import { doctorByService } from '@/content/doctors';
import { serviceBySlug, serviceName, services } from '@/content/services';
import { cx } from '@/lib/cx';
import { breadcrumbSchema, JsonLd, pageMetadata, serviceSchema } from '@/lib/seo';

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const service = serviceBySlug((await params).slug);
  if (!service) return {};
  return pageMetadata({ title: serviceName(service), description: service.lead, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const service = serviceBySlug((await params).slug);
  if (!service) notFound();

  const name = serviceName(service);
  const doctor = doctorByService(service.slug);
  const article = articleBySlug(service.article);
  const position = services.indexOf(service);
  const next = services[(position + 1) % services.length]!;
  const trail = [{ label: 'خدمات', href: '/services' as const }];

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={breadcrumbSchema(trail, { label: name, path: `/services/${service.slug}` })} />

      <PageStage
        word="services"
        pair={service.title}
        lead={service.short}
        trail={trail}
        subject={{ glass: service.glass, shared: service.slug }}
        actions={
          <>
            <ButtonLink href={`/appointment?service=${service.slug}`}>رزرو نوبت</ButtonLink>
            <ButtonLink href="/contact" look="white">
              تماس با ما
            </ButtonLink>
          </>
        }
      />

      <section
        aria-labelledby="includes-title"
        className="wrap grid items-start gap-x-[clamp(3rem,7vw,8rem)] gap-y-12 pt-(--section) lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
      >
        <div>
          <p className="max-w-[38rem] text-xl leading-loose text-ink">{service.lead}</p>
          <h2 id="includes-title" className="mt-14 text-2xl">
            چه کارهایی انجام می‌شود
          </h2>
          <dl className="mt-6">
            {service.includes.map(({ title, text }) => (
              <div key={title} className="grid items-baseline gap-x-8 gap-y-1 border-t hairline py-5 last:border-b sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <dt className="text-lg">{title}</dt>
                <dd className="text-ink-2">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <FolderPhoto
          src={service.photo}
          alt={service.photoAlt}
          position={service.position}
          sizes="(min-width: 1024px) 44vw, 92vw"
          className="aspect-square sm:aspect-[4/3.4] lg:sticky lg:top-28 lg:aspect-[1/1.08]"
        />
      </section>

      <section className="wrap grid gap-4 pt-(--section) lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="paper p-[clamp(1.75rem,3.6vw,3.25rem)]">
          <h2 className="text-2xl">پیش از آمدن</h2>
          <ul className="mt-6 space-y-4">
            {service.prepare.map((item) => (
              <li key={item} className="flex gap-4 text-ink-2">
                <Icon name="check" className="mt-1.5 flex-none text-azure" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass p-[clamp(1.75rem,3.6vw,3.25rem)]">
          <h2 className="text-2xl">منتظر نوبت نمانید</h2>
          <p className="mt-2 text-sm text-ink-2">با دیدن هر کدام از این‌ها همین حالا تماس بگیرید.</p>
          <ul className="mt-6 space-y-4">
            {service.callUs.map((item) => (
              <li key={item} className="flex gap-4">
                <Icon name="alert" className="mt-1.5 flex-none text-alert" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {doctor && (
        <section
          aria-labelledby="doctor-title"
          className={cx(
            'wrap grid items-end gap-x-[clamp(1.5rem,3.5vw,4rem)] gap-y-10 pt-(--section) md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]',
            article && 'xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]',
          )}
        >
          <DoctorCard doctor={doctor} href={`/doctors#${doctor.id}`} sizes="(min-width: 768px) 40vw, 92vw" className="h-[27rem] md:h-[30rem]" />
          <div>
            <h2 id="doctor-title" className="text-title">
              {doctor.department}
            </h2>
            <p className="mt-2 text-lg text-ink-2">{doctor.role}</p>
            <ul className="mt-6 max-w-[34rem]">
              {doctor.focus.map((item) => (
                <li key={item} className="border-t hairline py-3 last:border-b">
                  {item}
                </li>
              ))}
            </ul>
            <TextLink href={`/doctors#${doctor.id}`} className="mt-5">
              معرفی این بخش
            </TextLink>
          </div>
          {article && (
            <div className="md:max-xl:col-span-2 md:max-xl:max-w-[30rem]">
              <ArticleCard article={article} />
            </div>
          )}
        </section>
      )}

      <nav aria-label="خدمت بعدی" className="wrap pt-(--section)">
        <Link href={`/services/${next.slug}`} className="group flex flex-wrap items-center justify-between gap-4 border-y hairline py-8">
          <span className="text-ink-2">خدمت بعدی</span>
          <span className="flex items-center gap-5 text-title leading-tight">
            {serviceName(next)}
            <Icon name="chevron" size={32} className="transition-transform duration-300 ease-settle group-hover:-translate-x-2" />
          </span>
        </Link>
      </nav>

      <BookingBanner href={`/appointment?service=${service.slug}`} glass={service.glass} />
    </>
  );
}
