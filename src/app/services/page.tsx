import { BookingBanner } from '@/components/booking-banner';
import { PageStage } from '@/components/page-stage';
import { Arrow } from '@/components/ui/arrow';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import { serviceName, services } from '@/content/services';
import { speciesById } from '@/content/species';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'خدمات دامپزشکی',
  description:
    'معاینه و چکاپ، واکسن و انگل‌زدایی، جراحی، دندان، آزمایش، رادیولوژی و سونوگرافی، پرنده و جونده و فوریت‌ها در کلینیک دامپزشکی طهران.',
  path: '/services',
});

const cat = speciesById('cat');

export default function ServicesPage() {
  return (
    <>
      <PageStage
        word="services"
        pair={['پیشگیری', 'درمان']}
        lead="هشت بخش، یک پرونده. هر جا که شروع کنید، سابقهٔ حیوان‌تان همراهش می‌ماند."
        subject={{ animal: cat.image, alt: cat.picture }}
      />

      <section aria-label="فهرست خدمات" className="wrap pt-(--section)">
        <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className="group folder-box block h-full">
                <span className="folder folder-paper">
                  <span className="relative block aspect-[1/0.94] w-full overflow-hidden">
                    <Photo
                      src={service.photo}
                      alt={service.photoAlt}
                      position={service.position}
                      sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 86vw"
                      heights="21vw, 42vw, 81vw"
                      className="absolute inset-0 transition-transform duration-700 ease-settle group-hover:scale-[1.025]"
                    />
                  </span>
                  <span className="flex grow flex-col px-[clamp(1.5rem,8cqi,2rem)] pt-5 pb-6">
                    <span className="flex items-start justify-between gap-3">
                      <h2 className="text-xl">{serviceName(service)}</h2>
                      <Arrow white className="-me-2" />
                    </span>
                    <span className="mt-2 block text-sm text-ink-2">{service.short}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <BookingBanner pet="dog" />
    </>
  );
}
