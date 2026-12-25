import { cx } from '@/lib/cx';

type Props = {
  as?: 'h1' | 'h2' | 'h3';
  /** [درمان، دلگرمی] reads «درمان و دلگرمی» across two lines. */
  pair: readonly [first: string, second: string];
  size?: 'display' | 'title' | 'card';
  light?: boolean;
  id?: string;
  className?: string;
};

const sizes = { display: 'text-display', title: 'text-title', card: 'text-2xl' };

/** The signature of the reference: second line indented, its connecting word turned down. */
export function PairHeading({ as: Tag = 'h2', pair: [first, second], size = 'title', light, id, className }: Props) {
  return (
    <Tag id={id} className={cx(sizes[size], light ? 'text-white' : 'text-ink', className)}>
      <span className="block">{first} </span>
      <span className="block" style={{ paddingInlineStart: size === 'card' ? '0.9em' : 'var(--indent)' }}>
        <span className={light ? 'text-[#c3dbe6]' : 'text-[#456474]'}>و</span> {second}
      </span>
    </Tag>
  );
}
