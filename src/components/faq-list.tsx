import { Icon } from '@/components/ui/icon';
import { Link } from '@/components/ui/link';
import { SampleTag } from '@/components/ui/sample-tag';
import type { Question } from '@/content/faq';

const down = 'm7 10 5 5 5-5';

/** Native disclosure: works without JavaScript, and in-page search opens the right answer. */
export const FaqList = ({ items, name }: { items: Question[]; name?: string }) => (
  <div className="space-y-2.5">
    {items.map((item) => (
      <details key={item.id} id={item.id} name={name} className="faq-item card">
        <summary className="subtitle flex min-h-[4.25rem] items-center justify-between gap-5 py-3 ps-5 pe-4 sm:ps-7 sm:pe-5">
          <span>{item.question}</span>
          <span aria-hidden="true" className="faq-mark">
            <Icon shape={down} size={18} style={{ strokeWidth: 2 }} />
          </span>
        </summary>
        <div className="ps-5 pe-6 pb-6 text-ink-2 sm:ps-7 sm:pe-16">
          <p>{item.answer}</p>
          <SampleTag show={item.sample} className="mt-3 me-4">
            این جواب نمونه‌ست
          </SampleTag>
          {item.link && (
            <Link href={item.link.href} className="link mt-2 inline-block py-1 font-semibold text-[#0062ba]">
              {item.link.label}
            </Link>
          )}
        </div>
      </details>
    ))}
  </div>
);
