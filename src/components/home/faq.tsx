import { FaqList } from '@/components/faq-list';
import { MoreLink } from '@/components/ui/more-link';
import { homeQuestions } from '@/content/faq';

export const Faq = () => (
  <section aria-labelledby="faq-title" className="wrap pb-(--section)">
    <div className="mx-auto max-w-[50rem]">
      <h2 id="faq-title" className="title mb-[clamp(1.5rem,2.8vw,2.5rem)] text-center">
        سؤالی مونده؟
      </h2>
      <FaqList items={homeQuestions} name="home-faq" />
      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 text-center text-ink-2">
        جواب سؤالتون اینجا نیست؟
        <MoreLink href="/faq">بقیهٔ سؤال‌ها</MoreLink>
      </p>
    </div>
  </section>
);
