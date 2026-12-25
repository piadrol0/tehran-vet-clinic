import { PairHeading } from '@/components/ui/pair-heading';
import { TextLink } from '@/components/ui/text-link';
import { serviceName, services } from '@/content/services';
import { ServicesExplorer } from './services-explorer';

const rows = services.map((service) => ({
  slug: service.slug,
  name: serviceName(service),
  short: service.short,
  photo: service.photo,
  position: service.position,
  includes: service.includes.map((item) => item.title),
}));

export function Services() {
  return (
    <section aria-labelledby="services-title" className="wrap pb-(--section)">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <PairHeading id="services-title" pair={['پیشگیری', 'درمان']} />
        <TextLink href="/services">همهٔ خدمات</TextLink>
      </div>
      <ServicesExplorer rows={rows} />
    </section>
  );
}
