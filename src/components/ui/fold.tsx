import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Icon } from './icon';

const down = 'm7 10 5 5 5-5';

type Props = {
  /** Always there. Pressing it opens the rest. */
  title: ReactNode;
  children: ReactNode;
  /** Where the title is a heading of the page. */
  heading?: 'h2' | 'h3';
  /** One quiet line under the title. */
  note?: ReactNode;
  /** A small picture, number or icon in front of the title, in a `row-mark`. */
  mark?: ReactNode;
  open?: boolean;
  /** A link to this place opens the fold and leads to its title. */
  id?: string;
  className?: string;
};

/**
 * Something long, folded away behind its title. It is the browser's own disclosure: it works without JavaScript, search
 * engines read what is inside, and searching in the page opens the right one. Each opens and closes on its own, so that
 * nothing above moves the title away from under a finger.
 */
export const Fold = ({ title, children, heading, note, mark, open, id, className }: Props) => {
  const Title = heading ?? 'span';
  return (
    <details open={open} className={cx('fold card', className)}>
      <summary className="row">
        {mark}
        <Title className="subtitle">{title}</Title>
        {note && <span className="row-note">{note}</span>}
        <span aria-hidden="true" className="row-knob">
          <Icon shape={down} size={18} style={{ strokeWidth: 2 }} />
        </span>
      </summary>
      <div className="fold-body">
        {/* Browsers open a fold for a link that leads to something inside. This lies at its upper edge. */}
        {id && <span id={id} className="fold-top" />}
        {children}
      </div>
    </details>
  );
};
