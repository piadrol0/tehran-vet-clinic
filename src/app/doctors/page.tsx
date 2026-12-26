import { BookingBanner } from '@/components/booking-banner';
import { DoctorProfile } from '@/components/doctor-profile';
import { PageHead } from '@/components/page-head';
import { Fold } from '@/components/ui/fold';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import { doctors } from '@/content/doctors';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'دامپزشک‌های ما',
  description: 'ببینید قراره رفیقتون رو دست کی بسپرید. دکتری که به کارتون می‌خوره رو پیدا کنید و برای همون بخش نوبت بگیرید.',
  path: '/doctors',
});

const half = Math.ceil(doctors.length / 2);

export default function DoctorsPage() {
  return (
    <>
      <PageHead
        title="کی قراره ببینتش؟"
        lead="ببینید رفیقتون رو می‌دید دست کی. بخشی که به کارتون می‌خوره رو باز کنید و برای همون نوبت بگیرید."
        photo={{ src: picture('photos/page-doctors'), alt: 'دو دامپزشک با لبخند کنار میز معاینه و یک سگ کوچک', position: '54% 0%' }}
      />

      <div className="panel">
        <section aria-label="دکترها" className="wrap py-(--section)">
          <SampleTag show={doctors.some(({ name }) => !name)} className="mb-4">
            اسم‌ها، عکس‌ها و بخش‌ها نمونه‌ان
          </SampleTag>
          <div className="grid items-start gap-x-(--gap) gap-y-2 lg:grid-cols-2">
            {[doctors.slice(0, half), doctors.slice(half)].map((column) => (
              <ul key={column[0]!.id} className="space-y-2">
                {column.map((doctor) => (
                  <li key={doctor.id}>
                    <Fold
                      id={doctor.id}
                      heading="h2"
                      title={doctor.department}
                      note={doctor.name ?? doctor.role}
                      mark={
                        <span className="row-mark shot">
                          <Photo src={doctor.photo} alt="" position={doctor.position} sizes="112px" />
                        </span>
                      }
                    >
                      <DoctorProfile doctor={doctor} />
                    </Fold>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
        <BookingBanner title="نمی‌دونید کدوم بخش؟" text="اصلاً لازم نیست بدونید. فقط بنویسید چی شده؛ پیدا کردن دکترش کار ماست." />
      </div>
    </>
  );
}
