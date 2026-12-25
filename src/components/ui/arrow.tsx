import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';

/** The round corner arrow of the reference cards. Lives inside a link; the link reacts to hover. */
export const Arrow = ({ white, className }: { white?: boolean; className?: string }) => (
  <span className={cx('arrow', white && 'arrow-white', className)} aria-hidden="true">
    <Icon shape={icons.arrow} />
  </span>
);
