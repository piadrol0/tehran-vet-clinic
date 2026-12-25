import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Icon, type IconName } from './icon';

type Props = {
  /** Sits in the raised tab, on the starting side. */
  tab?: ReactNode;
  /** Sits in the opposite corner, just under the shoulder. */
  corner?: ReactNode;
  children?: ReactNode;
  className?: string;
  bodyClassName?: string;
};

/** A sign for the tab, as thin as the numerals that number other folders. */
export const TabIcon = ({ name }: { name: IconName }) => (
  <Icon name={name} strokeWidth={1} className="mx-auto h-auto w-[64%] text-azure" />
);

/** The white card with a raised tab. The tab scales with the width of the card. */
export function FolderCard({ tab, corner, children, className, bodyClassName }: Props) {
  return (
    <div className={cx('folder-box', className)}>
      <div className="folder folder-paper">
        {tab && (
          <div className="absolute start-[clamp(1rem,10cqi,2.125rem)] top-[clamp(0.625rem,5cqi,1.125rem)] w-[clamp(3.75rem,30cqi,6.25rem)]">
            {tab}
          </div>
        )}
        {corner && <div className="absolute end-3 top-[calc(var(--rise)+0.75rem)]">{corner}</div>}
        <div className={cx('mt-auto pt-[calc(var(--rise)+3rem)]', bodyClassName)}>{children}</div>
      </div>
    </div>
  );
}
