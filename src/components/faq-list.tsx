import { Fold } from '@/components/ui/fold';
import { MoreLink } from '@/components/ui/more-link';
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
          <MoreLink href={link.href} className="mt-1">
            {link.label}
          </MoreLink>
        )}
      </Fold>
    ))}
  </div>
);
