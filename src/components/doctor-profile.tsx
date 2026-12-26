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
  sizes: string;
  heading?: 'h2' | 'h3';
  /** The service whose page this stands on; it does not need a link to itself. */
  within?: string;
};

/** Everything about one doctor: portrait, name, specialty, what they do most, and the way to an appointment. */
export const DoctorProfile = ({ doctor, sizes, heading: Heading = 'h2', within }: Props) => {
  const covers = doctor.services.filter((slug) => slug !== within);
  return (
    <article className="profile card @container h-full p-2">
      <div className="grid h-full @[30rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="shot aspect-[1.02] @[30rem]:aspect-auto @[30rem]:min-h-[23rem]">
          <Photo src={doctor.photo} alt={doctor.photoAlt} position={doctor.position} sizes={sizes} />
        </div>
        <div className="flex flex-col px-3 pt-5 pb-3 @[30rem]:px-6 @[30rem]:pt-4 @[30rem]:pb-4">
          <p className="font-semibold text-[#0062ba]">{doctor.department}</p>
          <Heading className="subtitle flex flex-wrap items-center gap-x-2.5 text-2xl!">
            {doctor.name ?? 'اسم دکتر'}
            <SampleTag show={!doctor.name || !doctor.licence} />
          </Heading>
          <p className="text-ink-2">{doctor.role}</p>
          <p className="text-sm text-ink-3">نظام دامپزشکی: {doctor.licence ?? 'شمارهٔ عضویت'}</p>
          <p className={cx('mt-3', doctor.bio ? 'text-ink-2' : 'text-ink-3')}>{doctor.bio ?? 'اینجا خودش دو سه خط از خودش و کارش می‌گه.'}</p>
          <CheckList items={doctor.focus} className="mt-4 space-y-1.5" small />
          {covers.length > 0 && (
            <p className="mt-4 text-sm text-ink-2">
              {within ? 'این‌ها هم با همین بخشه: ' : 'برای این‌ها بیاید پیشش: '}
              {covers.map((slug, index) => (
                <Fragment key={slug}>
                  <span className="whitespace-nowrap">
                    <Link href={`/services/${slug}`} className="link inline-block py-1 font-semibold text-[#0062ba]">
                      {serviceName(serviceBySlug(slug)!)}
                    </Link>
                    {index < covers.length - 1 && '،'}
                  </span>{' '}
                </Fragment>
              ))}
            </p>
          )}
          <div className="mt-auto pt-5">
            <ButtonLink href={`/appointment?service=${within ?? doctor.services[0]}`} look="line" small>
              برای همین بخش نوبت بگیرید
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
};
