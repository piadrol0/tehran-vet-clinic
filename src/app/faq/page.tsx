import { BookingBanner } from '@/components/booking-banner';
import { FaqList } from '@/components/faq-list';
import { PageHead } from '@/components/page-head';
import { allQuestions, faq } from '@/content/faq';
import { picture } from '@/lib/pictures';
import { faqSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'پرسش‌های پرتکرار',
  description: 'نوبت و هزینه، آمادگی پیش از مراجعه، واکسن، پرنده و جونده و فوریت‌ها؛ جواب کوتاه پرسش‌های پرتکرار در کلینیک دامپزشکی طهران.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(allQuestions)} />
      <PageHead
        title="سؤالی دارید؟"
        lead="این‌ها رو زیاد می‌پرسن، ما هم جوابشون رو کوتاه نوشتیم. سؤال شما اینجا نبود؟ زنگ بزنید؛ احتمالاً نفر بعدی هم همون رو می‌پرسه."
        photo={{ src: picture('photos/page-faq'), alt: 'دامپزشک به حرف‌های همراه یک سگ کوچک گوش می‌دهد', position: '67% 0%' }}
      >
        {faq.map(({ title }, index) => (
          <a key={title} href={`#faq-${index}`} className="chip">
            {title}
          </a>
        ))}
      </PageHead>
      <div className="panel">
        <div className="wrap space-y-[clamp(2.75rem,5vw,5rem)] py-(--section)">
          {faq.map((group, index) => (
            <section key={group.title} id={`faq-${index}`} aria-labelledby={`faq-title-${index}`} className="grid gap-x-(--gap) gap-y-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <h2 id={`faq-title-${index}`} className="title lg:sticky lg:top-28 lg:self-start">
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
