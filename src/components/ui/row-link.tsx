import type { ReactNode } from 'react';
import type { Href } from '@/lib/links';
import { cx } from '@/lib/cx';
import { Icon } from './icon';
import * as icons from './icons';
import { Link } from './link';

type Props = { href: Href; title: ReactNode; heading?: 'h2' | 'h3'; note?: ReactNode; mark?: ReactNode; className?: string };

/** The same row as a fold, but this one leads to another page: the arrow points onward instead of down. */
export const RowLink = ({ href, title, heading, note, mark, className }: Props) => {
  const Title = heading ?? 'span';
  return (
    <Link href={href} className={cx('row card lift', className)}>
      {mark}
      <Title className="subtitle">{title}</Title>
      {note && <span className="row-note">{note}</span>}
      <span aria-hidden="true" className="row-knob">
        <Icon shape={icons.chevron} size={18} style={{ strokeWidth: 2 }} />
      </span>
    </Link>
  );
};
