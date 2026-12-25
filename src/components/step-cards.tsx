import { FolderCard } from '@/components/ui/folder-card';
import { cx } from '@/lib/cx';
import { toFa } from '@/lib/fa';

type Props = { steps: readonly { title: string; text: string }[]; className?: string };

/** A sequence, so each folder tab carries its number. */
export const StepCards = ({ steps, className }: Props) => (
  <ol className={cx('grid gap-x-4 gap-y-8 sm:grid-cols-2', steps.length === 3 ? 'lg:grid-cols-3' : 'xl:grid-cols-4', className)}>
    {steps.map(({ title, text }, index) => (
      <li key={title} className={steps.length === 3 ? 'sm:max-lg:last:col-span-2' : undefined}>
        <FolderCard
          className="h-full"
          bodyClassName="flex grow flex-col px-[clamp(1.5rem,9cqi,2.125rem)] pb-8 pt-[calc(var(--rise)+1.75rem)]!"
          tab={<span className="block text-center text-[clamp(3.5rem,24cqi,5rem)] leading-none font-extralight text-azure">{toFa(index + 1)}</span>}
        >
          <h3 className="text-2xl text-ink">{title}</h3>
          <p className="mt-2 text-ink-2">{text}</p>
        </FolderCard>
      </li>
    ))}
  </ol>
);
