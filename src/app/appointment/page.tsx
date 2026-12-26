import { BookingForm } from '@/components/booking/booking-form';
import { FaqList } from '@/components/faq-list';
import { Booking } from '@/components/home/booking';
import { Fold } from '@/components/ui/fold';
import { MoreLink } from '@/components/ui/more-link';
import { allQuestions } from '@/content/faq';
import { toFa } from '@/lib/fa';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'نوبت آنلاین دامپزشکی',
  description: 'برای سگ، گربه، پرنده یا خرگوشتون آنلاین نوبت بگیرید. بگید چه روزی براتون خوبه؛ زنگ می‌زنیم و ساعت دقیقش رو با هم جور می‌کنیم.',
  path: '/appointment',
});

const after = [
  'می‌بینیم کی رو میارید، چی شده و چه روزی براتون خوبه.',
  'زنگ می‌زنیم و ساعت دقیق و شعبه‌ش رو با هم می‌ذاریم. اگه سؤالی هم دارید، همون‌جا بپرسید.',
  'اگه باید ناشتا باشه یا چیزی با خودتون بیارید، همون پشت تلفن می‌گیم.',
];

const questions = ['walk-in', 'branch', 'price', 'first-visit', 'after-hours'].map((id) => allQuestions.find((item) => item.id === id)!);

export default function AppointmentPage() {
  return (
    <>
      <Booking page form={BookingForm} />

      <div className="panel">
        <section aria-labelledby="questions-title" className="wrap grid gap-x-(--gap) gap-y-4 py-(--section) lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <h2 id="questions-title" className="title">
              قبلش یه سؤال؟
            </h2>
            <MoreLink href="/faq">بقیهٔ سؤال‌ها</MoreLink>
          </div>
          <div className="space-y-2">
            <Fold title="فرستادید، بعدش چی؟">
              <ol className="space-y-2">
                {after.map((text, index) => (
                  <li key={text} className="flex gap-3">
                    <span className="font-extrabold text-(--link)">{toFa(index + 1)}</span>
                    {text}
                  </li>
                ))}
              </ol>
            </Fold>
            <FaqList items={questions} />
          </div>
        </section>
      </div>
    </>
  );
}
