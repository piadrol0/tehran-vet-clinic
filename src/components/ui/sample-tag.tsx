import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

type Props = { show?: boolean; className?: string; children?: ReactNode };

/** Shown next to every value the clinic has not confirmed yet. */
export const SampleTag = ({ show = true, className, children = 'نمونه' }: Props) =>
  show ? <span className={cx('tag tag-sample', className)}>{children}</span> : null;
