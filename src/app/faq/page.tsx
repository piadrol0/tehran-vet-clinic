import { BookingBanner } from '@/components/booking-banner';
import { FaqList } from '@/components/faq-list';
import { PageHead } from '@/components/page-head';
import { allQuestions, faq } from '@/content/faq';
import { picture } from '@/lib/pictures';
import { faqSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'سؤال‌های پرتکرار',
  description: 'دفعهٔ اول چی بیارم؟ واکسنش از کِی شروع می‌شه؟ از کجا بفهمم اورژانسیه؟ جواب کوتاه و ساده، از بیمارستان دامپزشکی تهران.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(allQuestions)} />
      <PageHead
        title="سؤالی دارید؟"
        lead="این‌ها رو زیاد می‌پرسن، ما هم جوابشون رو کوتاه نوشتیم. سؤال شما اینجا نبود؟ زنگ بزنید؛ احتمالاً نفر بعدی هم همون رو می‌پرسه."
        photo={{ src: picture('photos/page-faq'), alt: 'توله‌سگ سیاهی که سرش را کج کرده و نگاه می‌کند', position: '58% 30%' }}
      />
      <div className="panel">
        <div className="wrap space-y-[clamp(1.75rem,3.2vw,3rem)] py-(--section)">
          {faq.map((group, index) => (
            <section key={group.title} id={`faq-${index}`} aria-labelledby={`faq-title-${index}`} className="grid gap-x-(--gap) gap-y-3 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <h2 id={`faq-title-${index}`} className="title max-lg:text-2xl!">
                {group.title}
              </h2>
              <FaqList items={group.items} />
            </section>
          ))}
        </div>
        <BookingBanner />
      </div>
    </>
  );
}
