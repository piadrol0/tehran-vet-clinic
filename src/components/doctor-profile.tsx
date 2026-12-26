import { Fragment } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { CheckList } from '@/components/ui/check-list';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import type { Doctor } from '@/content/doctors';
import { serviceBySlug, serviceName } from '@/content/services';
import { cx } from '@/lib/cx';

type Props = {
  doctor: Doctor;
  /** The service whose page this stands on; it does not need a link to itself. */
  within?: string;
};

/** What opens under a doctor's row: portrait, name, what they do most, and the way to an appointment. */
export const DoctorProfile = ({ doctor, within }: Props) => {
  const covers = doctor.services.filter((slug) => slug !== within);
  return (
    <div className="grid gap-x-6 gap-y-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="shot aspect-[1.5] sm:aspect-auto sm:min-h-[17rem]">
        <Photo
          src={doctor.photo}
          alt={doctor.photoAlt}
          position={doctor.position}
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 34vw, 82vw"
          heights="20rem, 20rem, 55vw"
        />
      </div>
      <div>
        <p className="flex flex-wrap items-center gap-x-2.5 subtitle text-ink">
          {doctor.name ?? 'اسم دکتر'}
          <SampleTag show={!doctor.name || !doctor.licence} />
        </p>
        {(within || doctor.name) && <p>{doctor.role}</p>}
        <p className="text-sm text-ink-3">نظام دامپزشکی: {doctor.licence ?? 'شمارهٔ عضویت'}</p>
        <p className={cx('mt-2', !doctor.bio && 'text-ink-3')}>{doctor.bio ?? 'اینجا خودش دو سه خط از خودش و کارش می‌گه.'}</p>
        <CheckList items={doctor.focus} className="mt-3 space-y-1 text-ink" small />
        {covers.length > 0 && (
          <p className="mt-2 text-sm leading-[2.75rem]!">
            {within ? 'این‌ها هم با همین بخشه: ' : 'برای این‌ها بیاید پیشش: '}
            {covers.map((slug, index) => (
              <Fragment key={slug}>
                <span className="whitespace-nowrap">
                  <Link href={`/services/${slug}`} className="link tap inline-block font-semibold text-(--link)">
                    {serviceName(serviceBySlug(slug)!)}
                  </Link>
                  {index < covers.length - 1 && '،'}
                </span>{' '}
              </Fragment>
            ))}
          </p>
        )}
        <ButtonLink href={`/appointment?service=${within ?? doctor.services[0]}`} look="line" small className="mt-4">
          برای همین بخش نوبت بگیرید
        </ButtonLink>
      </div>
    </div>
  );
};
