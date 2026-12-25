import { Arrow } from '@/components/ui/arrow';
import { Choices } from '@/components/ui/choices';
import { FolderCard } from '@/components/ui/folder-card';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { PairHeading } from '@/components/ui/pair-heading';
import { Photo } from '@/components/ui/photo';
import { TextLink } from '@/components/ui/text-link';
import { serviceName, services } from '@/content/services';
import { only } from '@/lib/choices';

const part = (slug: string) => only(slug, services[0]!.slug);

/** A list first. On wide screens, the photograph beside it follows whatever row you point at or tab to. */
export const Services = () => (
  <section aria-labelledby="services-title" className="wrap pb-(--section)">
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <PairHeading id="services-title" pair={['پیشگیری', 'درمان']} />
      <TextLink href="/services">همهٔ خدمات</TextLink>
    </div>

    <Choices className="grid gap-x-[clamp(2.5rem,5vw,6rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <ul>
        {services.map((service) => (
          <li key={service.slug} data-choice={service.slug} className="border-t hairline last:border-b">
            <Link
              href={`/services/${service.slug}`}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 lg:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_auto] lg:py-[1.375rem] xl:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)_auto]"
            >
              <span className="text-xl xl:text-2xl">{serviceName(service)}</span>
              <span className="text-sm text-ink-2 max-lg:col-start-1">{service.short}</span>
              <Arrow className="bg-white/35 max-lg:col-start-2 max-lg:row-span-2 max-lg:row-start-1" />
            </Link>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="max-lg:hidden">
        <div className="dissolve sticky top-28 isolate h-[min(38rem,calc(100svh-9rem))] overflow-clip rounded-stage bg-slate">
          {services.map(({ slug, photo, position }) => (
            <Photo key={slug} src={photo} alt="" position={position} sizes="38vw" heights="38rem" className="absolute inset-0" {...part(slug)} />
          ))}
          <FolderCard className="absolute bottom-6 left-6 w-[min(82%,21rem)]" bodyClassName="px-7 pb-6 pt-6!">
            <span className="block pe-24 text-xl text-ink-2">در این بخش</span>
            {services.map(({ slug, includes }) => (
              <span key={slug} {...part(slug)} className="mt-4 block">
                {includes.map(({ title }) => (
                  <span key={title} className="flex items-center gap-3 border-t hairline py-2 text-sm text-ink-2">
                    <Icon shape={icons.check} size={16} className="flex-none text-azure" />
                    {title}
                  </span>
                ))}
              </span>
            ))}
          </FolderCard>
        </div>
      </div>
    </Choices>
  </section>
);
