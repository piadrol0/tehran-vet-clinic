import { Fold } from '@/components/ui/fold';
import { Link } from '@/components/ui/link';
import { SampleTag } from '@/components/ui/sample-tag';
import type { Question } from '@/content/faq';

export const FaqList = ({ items }: { items: Question[] }) => (
  <div className="space-y-2">
    {items.map(({ id, question, answer, sample, link }) => (
      <Fold key={id} id={id} title={question}>
        <p>{answer}</p>
        <SampleTag show={sample} className="mt-3 me-4">
          این جواب نمونه‌ست
        </SampleTag>
        {link && (
          <Link href={link.href} className="link mt-2 inline-block py-1 font-semibold text-[#0062ba]">
            {link.label}
          </Link>
        )}
      </Fold>
    ))}
  </div>
);
