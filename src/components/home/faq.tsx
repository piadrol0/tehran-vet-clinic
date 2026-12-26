import { FaqList } from '@/components/faq-list';
import { MoreLink } from '@/components/ui/more-link';
import { homeQuestions } from '@/content/faq';

export const Faq = () => (
  <section aria-labelledby="faq-title" className="wrap py-(--section)">
    <div className="mx-auto max-w-[50rem]">
      <h2 id="faq-title" className="title mb-[clamp(1.25rem,2.4vw,2rem)] text-center">
        سؤالی مونده؟
      </h2>
      <FaqList items={homeQuestions} />
      <p className="mt-7 flex flex-wrap items-center justify-center gap-x-5 text-center text-ink-2">
        سؤالتون اینجا نبود؟
        <MoreLink href="/faq">بقیهٔ سؤال‌ها</MoreLink>
      </p>
    </div>
  </section>
);
