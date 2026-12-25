import Link from 'next/link';
import { BookingBanner } from '@/components/booking-banner';
import { PageStage } from '@/components/page-stage';
import { Arrow } from '@/components/ui/arrow';
import { FolderCard } from '@/components/ui/folder-card';
import { GlassObject } from '@/components/ui/glass-object';
import { serviceName, services } from '@/content/services';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'خدمات دامپزشکی',
  description:
    'معاینه و چکاپ، واکسن و انگل‌زدایی، جراحی، دندان، آزمایش، رادیولوژی و سونوگرافی، پرنده و جونده و فوریت‌ها در کلینیک دامپزشکی طهران.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageStage
        word="services"
        pair={['پیشگیری', 'درمان']}
        lead="هشت بخش، یک پرونده. هر جا که شروع کنید، سابقهٔ حیوان‌تان همراهش می‌ماند."
        subject={{ glass: 'stethoscope' }}
      />

      <section aria-label="فهرست خدمات" className="wrap pt-(--section)">
        <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className="block h-full">
                <FolderCard
                  className="h-full"
                  bodyClassName="flex grow flex-col px-[clamp(1.5rem,9cqi,2.125rem)] pb-8"
                  tab={<GlassObject name={service.glass} shared={service.slug} sizes="110px" className="aspect-square h-auto w-full object-contain" />}
                  corner={<Arrow white />}
                >
                  <h2 className="text-2xl text-ink">{serviceName(service)}</h2>
                  <p className="mt-3 text-sm text-ink-2">{service.short}</p>
                </FolderCard>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <BookingBanner />
    </>
  );
}
