import type { Route } from 'next';
import type { ComponentProps } from 'react';
import { Arrow } from '@/components/ui/arrow';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import type { Doctor } from '@/content/doctors';
import { cx } from '@/lib/cx';

type Props = { doctor: Doctor; href?: Route; className?: string } & Pick<ComponentProps<typeof Photo>, 'sizes' | 'heights'>;

/** A tall photograph with the person's details on smoked glass, inset like the cards of the opening scene. */
export function DoctorCard({ doctor, href, className, ...frame }: Props) {
  const shell = cx('group relative isolate block overflow-clip rounded-card bg-dusk text-white', className);
  const content = (
    <>
      <Photo
        src={doctor.photo}
        alt={doctor.photoAlt}
        position={doctor.position}
        {...frame}
        className="absolute inset-0 -z-10 transition-transform duration-700 ease-settle group-hover:scale-[1.025]"
      />
      {href && <Arrow white className="absolute end-4 top-4" />}
      <span className="glass glass-smoke glass-label absolute inset-x-3 bottom-3 block rounded-inner px-5 py-4">
        <span className="block text-xs">{doctor.department}</span>
        <span className="mt-1 flex items-center gap-2 text-lg leading-snug">
          {doctor.name ?? 'نام پزشک'}
          <SampleTag show={!doctor.name} />
        </span>
      </span>
    </>
  );
  return href ? (
    <Link href={href} className={shell}>
      {content}
    </Link>
  ) : (
    <div className={shell}>{content}</div>
  );
}
