import { DoctorProfile } from '@/components/doctor-profile';
import { PageHead } from '@/components/page-head';
import { ButtonLink } from '@/components/ui/button';
import { doctors } from '@/content/doctors';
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
      <PageHead
        title="دکترهای ما"
        lead="هر بخش دکتر خودش رو داره. بخشی که کارتون بهش می‌خوره رو پیدا کنید و یه‌راست برای همون‌جا نوبت بگیرید."
        photo={{ src: picture('photos/page-doctors'), alt: 'دو دامپزشک با لبخند کنار میز معاینه و یک سگ کوچک', position: '54% 0%' }}
      >
        {doctors.map(({ id, department }) => (
          <a key={id} href={`#${id}`} className="chip">
            {department}
          </a>
        ))}
      </PageHead>

      <div className="panel">
        <ul className="wrap grid gap-(--gap) pt-(--section) pb-2.5 lg:grid-cols-2">
          {doctors.map((doctor) => (
            <li key={doctor.id} id={doctor.id}>
              <DoctorProfile doctor={doctor} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 38vw, 88vw" />
            </li>
          ))}
          <li className="on-dark flex flex-col justify-center rounded-(--card) bg-azure px-6 py-10 text-white sm:px-10">
            <h2 className="title">نمی‌دونید کدوم بخش؟</h2>
            <p className="mt-2 max-w-[26rem] text-lg text-pretty">لازم هم نیست بدونید. بنویسید چی شده، انتخاب دکترش با ما.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <ButtonLink href="/appointment" look="white">
                نوبت بگیرید
              </ButtonLink>
              <ButtonLink href="/contact" look="line">
                شماره و آدرس
              </ButtonLink>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
}
