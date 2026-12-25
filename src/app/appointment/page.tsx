import { BookingForm } from '@/components/booking/booking-form';
import { FaqList } from '@/components/faq-list';
import { Booking } from '@/components/home/booking';
import { Steps } from '@/components/steps';
import { MoreLink } from '@/components/ui/more-link';
import { allQuestions } from '@/content/faq';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'رزرو نوبت',
  description: 'روز و بازهٔ دلخواه را برای معاینهٔ گربه، سگ، پرنده یا جونده انتخاب کنید. کلینیک دامپزشکی طهران ساعت دقیق را با تماس قطعی می‌کند.',
  path: '/appointment',
});

const after = [
  { title: 'می‌خونیمش', text: 'می‌بینیم چه روزی می‌خواید و چی شده، بعد با دکتر همون بخش هماهنگ می‌کنیم.' },
  { title: 'زنگ می‌زنیم', text: 'تو ساعت کاری بهتون زنگ می‌زنیم و ساعت دقیقش رو با هم می‌ذاریم.' },
  { title: 'آماده می‌شید', text: 'اگه باید ناشتا باشه یا نمونه و مدرکی لازمه، همون پشت تلفن می‌گیم.' },
];

const questions = ['walk-in', 'price', 'first-visit', 'after-hours'].map((id) => allQuestions.find((item) => item.id === id)!);

export default function AppointmentPage() {
  return (
    <>
      <Booking page form={BookingForm} />

      <div className="panel">
        <section aria-labelledby="after-title" className="wrap py-(--section)">
          <h2 id="after-title" className="title mb-[clamp(1.5rem,2.8vw,2.75rem)]">
            فرستادید، بعدش چی؟
          </h2>
          <Steps steps={after} />
        </section>

        <section aria-labelledby="questions-title" className="wrap grid gap-x-(--gap) gap-y-5 pb-(--section) lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <h2 id="questions-title" className="title">
              قبلش یه سؤال؟
            </h2>
            <MoreLink href="/faq">بقیهٔ سؤال‌ها</MoreLink>
          </div>
          <FaqList items={questions} name="booking-faq" />
        </section>
      </div>
    </>
  );
}
