import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import type { Question } from '@/content/faq';

/** Native disclosure: works without JavaScript, and in-page search opens the right answer. */
export const FaqList = ({ items, name }: { items: Question[]; name?: string }) => (
  <div>
    {items.map((item) => (
      <details key={item.id} id={item.id} name={name} className="faq-item border-t hairline last:border-b">
        <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-lg sm:min-h-20 sm:text-xl">
          <span>{item.question}</span>
          <span aria-hidden="true" className="arrow faq-mark bg-white/45">
            <Icon shape={icons.plus} />
          </span>
        </summary>
        <div className="max-w-[44rem] pb-7 text-ink-2">
          <p>{item.answer}</p>
          {item.link && (
            <Link href={item.link.href} className="link mt-3 inline-block font-medium text-ink">
              {item.link.label}
            </Link>
          )}
        </div>
      </details>
    ))}
  </div>
);
