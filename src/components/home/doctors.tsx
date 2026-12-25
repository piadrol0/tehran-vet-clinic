import { DoctorCard } from '@/components/doctor-card';
import { ButtonLink } from '@/components/ui/button';
import { PairHeading } from '@/components/ui/pair-heading';
import { Word } from '@/components/ui/word';
import { doctors } from '@/content/doctors';

/** The word stands behind the cards the way it stands behind the animal in the opening scene. */
export function Doctors() {
  return (
    <section aria-labelledby="doctors-title" className="stage stage-shade mb-(--section) pt-[clamp(6.5rem,17.5vw,18rem)] pb-(--pad) max-lg:[--shade-from:46%] max-lg:[--shade-to:64%]">
      <Word name="doctors" className="on-view-sharpen absolute top-[clamp(1.5rem,3.4vw,3.5rem)] left-1/2 -z-10 w-[min(92%,76rem)] -translate-x-1/2" />

      <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--pad) pb-2 xl:grid xl:grid-cols-5 xl:overflow-visible">
        {doctors.map((doctor) => (
          <li key={doctor.id} className="w-[min(74vw,18rem)] flex-none snap-center xl:w-auto">
            <DoctorCard
              doctor={doctor}
              href={`/doctors#${doctor.id}`}
              sizes="(min-width: 1280px) 17.5vw, 18rem"
              heights="28rem, 25rem"
              className="h-[25rem] xl:h-[28rem]"
            />
          </li>
        ))}
      </ul>

      <div className="on-dark mt-12 flex flex-wrap items-end justify-between gap-8 px-(--pad) text-white">
        <div className="copy-shade">
          <PairHeading id="doctors-title" pair={['پزشک', 'تخصصش']} light />
          <p className="mt-4 max-w-[27rem] ps-(--indent)">
            هر بخش پزشک خودش را دارد. موقع رزرو، دلیل مراجعه را انتخاب کنید تا با همان بخش هماهنگ شود.
          </p>
        </div>
        <ButtonLink href="/doctors" look="white">
          معرفی پزشکان
        </ButtonLink>
      </div>
    </section>
  );
}
