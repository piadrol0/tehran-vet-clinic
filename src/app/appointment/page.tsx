import { FaqList } from '@/components/faq-list';
import { Booking } from '@/components/home/booking';
import { StepCards } from '@/components/step-cards';
import { PairHeading } from '@/components/ui/pair-heading';
import { TextLink } from '@/components/ui/text-link';
import { allQuestions } from '@/content/faq';
import { serviceBySlug } from '@/content/services';
import { pets } from '@/lib/booking';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'رزرو نوبت',
  description: 'روز و بازهٔ دلخواه را برای معاینهٔ گربه، سگ، پرنده یا جونده انتخاب کنید. کلینیک دامپزشکی طهران ساعت دقیق را با تماس قطعی می‌کند.',
  path: '/appointment',
});

const after = [
  { title: 'می‌خوانیم', text: 'روز، بازه و دلیل مراجعه را می‌بینیم و با پزشک همان بخش هماهنگ می‌کنیم.' },
  { title: 'زنگ می‌زنیم', text: 'در ساعت کاری تماس می‌گیریم و ساعت دقیق را با شما قطعی می‌کنیم.' },
  { title: 'آماده می‌شوید', text: 'اگر ناشتایی، نمونه یا مدرکی لازم باشد، در همان تماس می‌گوییم.' },
] as const;

const questions = ['walk-in', 'price', 'first-visit', 'after-hours'].map((id) => allQuestions.find((item) => item.id === id)!);

const one = (value: string | string[] | undefined) => (typeof value === 'string' ? value : '');

export default async function AppointmentPage({ searchParams }: PageProps<'/appointment'>) {
  const query = await searchParams;
  const pet = one(query.pet);
  const service = one(query.service);

  return (
    <>
      <Booking page initial={{ pet: Object.hasOwn(pets, pet) ? pet : '', service: serviceBySlug(service) ? service : '' }} />

      <section aria-labelledby="after-title" className="wrap pt-(--section)">
        <PairHeading id="after-title" pair={['ارسال کردید', 'بعدش']} className="mb-12" />
        <StepCards steps={after} />
      </section>

      <section
        aria-labelledby="questions-title"
        className="wrap grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-8 py-(--section) lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
      >
        <div>
          <h2 id="questions-title" className="text-title">
            پیش از رزرو
          </h2>
          <TextLink href="/faq" className="mt-3">
            همهٔ پرسش‌ها
          </TextLink>
        </div>
        <FaqList items={questions} name="booking-faq" />
      </section>
    </>
  );
}
