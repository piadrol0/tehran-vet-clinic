import { Fold } from '@/components/ui/fold';
import { MoreLink } from '@/components/ui/more-link';
import type { Question } from '@/content/faq';

export const FaqList = ({ items }: { items: Question[] }) => (
  <div className="space-y-2">
    {items.map(({ id, question, answer, link }) => (
      <Fold key={id} id={id} title={question}>
        <p>{answer}</p>
        {link && (
          <MoreLink href={link.href} className="mt-1">
            {link.label}
          </MoreLink>
        )}
      </Fold>
    ))}
  </div>
);
