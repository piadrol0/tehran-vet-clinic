import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import { services } from '@/content/services';

/** All services with what each of them includes, so that the list alone answers most questions. */
export const ServiceGrid = () => (
  <ul className="grid gap-3 sm:gap-(--gap) lg:grid-cols-2">
    {services.map(({ slug, name, photo, photoAlt, position, short, includes }) => (
      <li key={slug} className="rise">
        <Link href={`/services/${slug}`} className="service-row card lift">
          <span className="shot">
            <Photo src={photo} alt={photoAlt} position={position} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 112px" heights="17rem, 13rem, 112px" />
          </span>
          <div className="self-center">
            <h2 className="subtitle flex items-center gap-2 sm:text-2xl!">
              {name}
              <Icon shape={icons.chevron} size={18} className="flex-none text-[#0062ba]" />
            </h2>
            <p className="text-ink-2 max-sm:text-sm">{short}</p>
          </div>
          <ul className="dots grid gap-x-2 gap-y-1 text-ink-2 max-sm:grid-cols-[auto_auto] max-sm:text-sm sm:max-lg:grid-cols-2">
            {includes.map(({ title }) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
        </Link>
      </li>
    ))}
  </ul>
);
