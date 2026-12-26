import { BookingBanner } from '@/components/booking-banner';
import { DepartmentTeam } from '@/components/department-team';
import { PageHead } from '@/components/page-head';
import { Fold } from '@/components/ui/fold';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import { departments, type Department } from '@/content/doctors';
import { serviceBySlug } from '@/content/services';
import { site } from '@/content/site';
import { toFa } from '@/lib/fa';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'دامپزشک‌های ما',
  description:
    'دکترهای داخلی، آزمایشگاه، تصویربرداری و پرنده‌های بیمارستان دامپزشکی تهران. ببینید رفیقتون رو دست کی می‌سپرید و برای همون بخش نوبت بگیرید.',
  path: '/doctors',
});

const half = Math.ceil(departments.length / 2);

/** Under the name of a department: who is there, or what it does where no names are known yet. */
const note = ({ team: [first, ...others], service }: Department) =>
  first ? `${first.name} و ${toFa(others.length)} دکتر دیگه` : serviceBySlug(service)!.short;

export default function DoctorsPage() {
  return (
    <>
      <PageHead
        title="کی قراره ببینتش؟"
        lead="رئیس بیمارستان دکتر پیام محبیه و مدیرش دکتر پگاه محبی. بخشی که به کارتون می‌خوره رو باز کنید و ببینید کی‌ها اون‌جان."
        photo={{
          src: picture('photos/page-doctors'),
          alt: 'دامپزشک با دستکش سفید ناخن گربه‌ای خاکستری و سفید را کوتاه می‌کند',
          position: '60% 25%',
        }}
      />

      <div className="panel">
        <section aria-label="دکترها" className="wrap py-(--section)">
          <SampleTag show={site.photosAreSamples} className="mb-4">
            عکس‌ها نمونه‌ان
          </SampleTag>
          <div className="grid items-start gap-x-(--gap) gap-y-2 lg:grid-cols-2">
            {[departments.slice(0, half), departments.slice(half)].map((column) => (
              <ul key={column[0]!.id} className="space-y-2">
                {column.map((department) => (
                  <li key={department.id}>
                    <Fold
                      id={department.id}
                      heading="h2"
                      title={department.name}
                      note={note(department)}
                      mark={
                        <span className="row-mark shot">
                          <Photo src={department.photo} alt="" position={department.position} sizes="112px" />
                        </span>
                      }
                    >
                      <DepartmentTeam department={department} />
                    </Fold>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <p className="mt-5 text-ink-2">
            دکتر خاصی مد نظرتونه؟{' '}
            <a href={site.phone.href} className="link font-semibold text-(--link)">
              زنگ بزنید
            </a>{' '}
            و بپرسید کدوم روز و تو کدوم شعبه‌ست.
          </p>
        </section>
        <BookingBanner title="نمی‌دونید کدوم بخش؟" text="اصلاً لازم نیست بدونید. فقط بنویسید چی شده؛ پیدا کردن دکترش کار ماست." />
      </div>
    </>
  );
}
