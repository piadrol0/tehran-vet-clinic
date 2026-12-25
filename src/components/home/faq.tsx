import { FaqList } from '@/components/faq-list';
import { PairHeading } from '@/components/ui/pair-heading';
import { TextLink } from '@/components/ui/text-link';
import { homeQuestions } from '@/content/faq';

export function Faq() {
  return (
    <section
      aria-labelledby="faq-title"
      className="wrap grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-10 py-(--section) lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
    >
      <div className="self-start lg:sticky lg:top-32">
        <PairHeading id="faq-title" pair={['پرسش', 'پاسخ']} />
        <p className="mt-5 max-w-[24rem] text-lg text-ink-2 lg:ps-(--indent)">
          چیزهایی که بیشتر از بقیه پشت تلفن می‌پرسند.
        </p>
        <TextLink href="/faq" className="mt-4 lg:ms-(--indent)">
          همهٔ پرسش‌ها
        </TextLink>
      </div>
      <FaqList items={homeQuestions} name="home-faq" />
    </section>
  );
}
