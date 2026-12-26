import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';

/** The round arrow in the corner of a card that leads somewhere. The link around it reacts to the pointer. */
export const Corner = ({ white }: { white?: boolean }) => (
  <span aria-hidden="true" className={cx('corner', white && 'corner-white')}>
    <Icon shape={icons.arrow} size={18} />
  </span>
);
