import { ButtonLink } from '@/components/ui/button';
import { Fold } from '@/components/ui/fold';
import { MoreLink } from '@/components/ui/more-link';
import { Photo } from '@/components/ui/photo';
import { serviceName, services, type Service } from '@/content/services';
import { site } from '@/content/site';

const half = Math.ceil(services.length / 2);

const Row = ({ service }: { service: Service }) => {
  const { slug, name, photo, position, short, includes, urgent } = service;
  return (
    <Fold
      heading="h2"
      title={name}
      note={short}
      mark={
        <span className="row-mark shot">
          <Photo src={photo} alt="" position={position} sizes="112px" />
        </span>
      }
    >
      <ul className="dots grid grid-cols-2 gap-x-3 gap-y-1 max-[15rem]:grid-cols-1">
        {includes.map(({ title }) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
        <ButtonLink small look="line" href={urgent ? site.phone.href : `/appointment?service=${slug}`}>
          {urgent ? 'زنگ بزنید' : 'نوبت بگیرید'}
        </ButtonLink>
        <MoreLink href={`/services/${slug}`}>بیشتر دربارهٔ {serviceName(service)}</MoreLink>
      </p>
    </Fold>
  );
};

/** All services by name. Each one opens to what it includes. Two columns of their own, so that opening one moves nothing beside it. */
export const ServiceList = () => (
  <div className="grid items-start gap-x-(--gap) gap-y-2 lg:grid-cols-2">
    {[services.slice(0, half), services.slice(half)].map((column) => (
      <ul key={column[0]!.slug} className="space-y-2">
        {column.map((service) => (
          <li key={service.slug}>
            <Row service={service} />
          </li>
        ))}
      </ul>
    ))}
  </div>
);
