import type { CSSProperties } from 'react';
import { DoctorCard } from '@/components/doctor-card';
import { MoreLink } from '@/components/ui/more-link';
import { SampleTag } from '@/components/ui/sample-tag';
import { doctors } from '@/content/doctors';
import { site } from '@/content/site';

export const Doctors = () => (
  <section aria-labelledby="doctors-title" className="wrap pb-(--section)">
    <div className="head">
      <div>
        <h2 id="doctors-title" className="title">
          با دکترها آشنا بشید
        </h2>
        <p className="lead mt-2 max-w-[36rem]">آدم خیالش راحت‌تره وقتی بدونه رفیقش رو می‌ده دست کی. اینجا ببینید هر کدوم بیشتر با چی سروکار داره.</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-5">
        <SampleTag show={site.photosAreSamples}>اسم‌ها، عکس‌ها و بخش‌ها نمونه‌ان</SampleTag>
        <MoreLink href="/doctors">همهٔ دکترها</MoreLink>
      </div>
    </div>

    <ul role="list" className="rail gap-(--gap) sm:max-lg:flex sm:max-lg:flex-wrap sm:max-lg:justify-center sm:max-lg:*:w-[calc((100%-2*var(--gap))/3)] lg:grid lg:grid-cols-5" style={{ '--stop': '62%' } as CSSProperties}>
      {doctors.map((doctor) => (
        <li key={doctor.id}>
          <DoctorCard doctor={doctor} tagged={false} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 58vw" />
        </li>
      ))}
    </ul>
  </section>
);
