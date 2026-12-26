import { ButtonLink } from '@/components/ui/button';
import { MoreLink } from '@/components/ui/more-link';
import { Photo } from '@/components/ui/photo';
import type { Department } from '@/content/doctors';
import { serviceBySlug, serviceName } from '@/content/services';

type Props = {
  department: Department;
  /** Stands on the page of the department's own service, which does not need a link to itself. */
  within?: boolean;
};

/** What opens under a department's row: what they do, who they are, and the way to an appointment. */
export const DepartmentTeam = ({ department, within }: Props) => {
  const { role, service, team, photo, photoAlt, position } = department;
  return (
    <div className="grid gap-x-6 gap-y-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="shot aspect-[1.5] sm:aspect-auto sm:min-h-[15rem]">
        <Photo src={photo} alt={photoAlt} position={position} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 34vw, 82vw" heights="20rem, 20rem, 55vw" />
      </div>
      <div>
        <p>{role}</p>
        {team.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {team.map(({ name, title }) => (
              <li key={name} className="flex flex-wrap items-baseline gap-x-2.5 leading-7">
                <span className="font-semibold text-ink">{name}</span>
                {title && <span className="text-sm text-ink-3">{title}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3">اسم دکترهای این بخش هنوز اینجا نیست. زنگ بزنید تا بگیم کی می‌بینتش.</p>
        )}
        <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
          <ButtonLink href={`/appointment?service=${service}`} look="line" small>
            برای همین بخش نوبت بگیرید
          </ButtonLink>
          {!within && <MoreLink href={`/services/${service}`}>بیشتر دربارهٔ {serviceName(serviceBySlug(service)!)}</MoreLink>}
        </p>
      </div>
    </div>
  );
};
