import { BookingBanner } from '@/components/booking-banner';
import { DoctorCard } from '@/components/doctor-card';
import { PageStage } from '@/components/page-stage';
import { ButtonLink } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import { SampleTag } from '@/components/ui/sample-tag';
import { doctors } from '@/content/doctors';
import { serviceBySlug, serviceName } from '@/content/services';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'پزشکان و متخصصان',
  description: 'پزشکان کلینیک دامپزشکی طهران در بخش‌های داخلی، جراحی، دندان، تصویربرداری و پرنده و جونده. رزرو نوبت با همان بخشی که لازم دارید.',
  path: '/doctors',
});

export default function DoctorsPage() {
  return (
    <>
      <PageStage
        word="doctors"
        pair={['پزشک', 'تخصصش']}
        lead="هر بخش پزشک خودش را دارد. بخش را پیدا کنید و نوبت را مستقیم برای همان‌جا بگیرید."
        subject={{ photo: picture('photos/ultrasound'), alt: 'دو دامپزشک کنار یک پامرانین روی میز معاینه', position: '20% 50%' }}
      />

      <ul className="wrap pt-(--section)">
        {doctors.map((doctor) => (
          <li
            key={doctor.id}
            id={doctor.id}
            className="grid items-stretch gap-x-[clamp(2.5rem,6vw,7rem)] gap-y-8 border-t hairline py-[clamp(2.5rem,4.5vw,4.5rem)] first:border-0 first:pt-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
          >
            <DoctorCard doctor={doctor} sizes="(min-width: 768px) 34vw, 86vw" heights="30rem, 27rem" className="h-[27rem] md:h-auto md:min-h-[30rem]" />
            <div className="flex flex-col">
              <p className="text-lg text-ink-2">{doctor.role}</p>
              <h2 className="mt-1 text-title">{doctor.department}</h2>
              {doctor.bio && <p className="mt-5 max-w-[38rem] text-ink-2">{doctor.bio}</p>}

              <dl className="mt-8">
                <div className="grid items-baseline gap-x-8 gap-y-1 border-t hairline py-4 xl:grid-cols-[12rem_minmax(0,1fr)]">
                  <dt className="text-ink-2">نظام دامپزشکی</dt>
                  <dd className="flex items-center gap-2">
                    {doctor.licence ?? 'شمارهٔ عضویت'}
                    <SampleTag show={!doctor.licence} />
                  </dd>
                </div>
                <div className="grid items-baseline gap-x-8 gap-y-1 border-t hairline py-4 xl:grid-cols-[12rem_minmax(0,1fr)]">
                  <dt className="text-ink-2">بیشتر برای</dt>
                  <dd>{doctor.focus.join('، ')}</dd>
                </div>
                <div className="grid items-baseline gap-x-8 gap-y-1 border-y hairline py-4 xl:grid-cols-[12rem_minmax(0,1fr)]">
                  <dt className="text-ink-2">خدمات این بخش</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-6">
                      {doctor.services.map((slug) => (
                        <li key={slug}>
                          <Link href={`/services/${slug}`} className="link inline-block py-1">
                            {serviceName(serviceBySlug(slug)!)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 md:mt-auto md:pt-8">
                <ButtonLink href={`/appointment?service=${doctor.services[0]}`}>رزرو در این بخش</ButtonLink>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <BookingBanner pair={['نشانه‌ها', 'پزشک درست']} text="لازم نیست بخش را خودتان تشخیص بدهید. نشانه‌ها را در فرم بنویسید؛ انتخاب پزشک با ما." />
    </>
  );
}
