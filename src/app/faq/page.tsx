import { BookingBanner } from '@/components/booking-banner';
import { FaqList } from '@/components/faq-list';
import { PageStage } from '@/components/page-stage';
import { allQuestions, faq } from '@/content/faq';
import { speciesById } from '@/content/species';
import { faqSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'پرسش‌های پرتکرار',
  description: 'نوبت و هزینه، آمادگی پیش از مراجعه، واکسن، پرنده و جونده و فوریت‌ها؛ جواب کوتاه پرسش‌های پرتکرار در کلینیک دامپزشکی طهران.',
  path: '/faq',
});

const bird = speciesById('bird');

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(allQuestions)} />
      <PageStage
        word="faq"
        pair={['پرسش', 'پاسخ']}
        lead="جواب‌های کوتاه و روشن. اگر سؤال شما اینجا نبود، زنگ بزنید؛ احتمالاً نفر بعدی هم همان را می‌پرسد."
        subject={{ animal: bird.image, alt: bird.picture }}
      />
      <div className="wrap space-y-[clamp(3.5rem,7vw,7rem)] pt-(--section)">
        {faq.map((group, index) => (
          <section
            key={group.title}
            aria-labelledby={`faq-${index}`}
            className="grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
          >
            <h2 id={`faq-${index}`} className="text-title lg:sticky lg:top-32 lg:self-start">
              {group.title}
            </h2>
            <FaqList items={group.items} />
          </section>
        ))}
      </div>
      <BookingBanner />
    </>
  );
}
