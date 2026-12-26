import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import type { Doctor } from '@/content/doctors';

type Props = {
  doctor: Doctor;
  sizes: string;
  heading?: 'h2' | 'h3';
  /** Off where one note already speaks for the whole group. */
  tagged?: boolean;
};

/** One portrait size for everybody, then name, specialty and the way to the profile. */
export const DoctorCard = ({ doctor, sizes, heading: Heading = 'h3', tagged = true }: Props) => (
  <Link href={`/doctors#${doctor.id}`} className="card lift flex h-full flex-col p-2">
    <span className="shot aspect-[0.86]">
      <Photo src={doctor.photo} alt={doctor.photoAlt} position={doctor.position} sizes={sizes} />
    </span>
    <div className="flex grow flex-col px-2.5 pt-3.5 pb-2.5">
      <Heading className="subtitle flex flex-wrap items-center gap-x-2">
        {doctor.name ?? 'اسم دکتر'}
        <SampleTag show={tagged && !doctor.name} />
      </Heading>
      <p className="text-sm text-ink-2">{doctor.role}</p>
      <span className="more mt-auto pt-1 text-sm">
        <span>بیشتر آشنا بشید</span>
        <Icon shape={icons.chevron} size={16} />
      </span>
    </div>
  </Link>
);
