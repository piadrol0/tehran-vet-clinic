'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { cx } from '@/lib/cx';

type Props = {
  text: string;
  label: string;
  /** Said by screen readers after the label, where several of these stand on one page. */
  whose?: string;
  className?: string;
};

/** Copies text and says so in place. If the browser refuses, it says that too. */
export function CopyButton({ text, label, whose, className }: Props) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2600);
  };

  return (
    <button type="button" onClick={copy} className={cx('btn btn-line btn-sm', className)}>
      <Icon shape={state === 'copied' ? icons.check : icons.copy} size={18} />
      <span aria-live="polite">{state === 'idle' ? label : state === 'copied' ? 'کپی شد' : 'کپی نشد، خودتون انتخابش کنید'}</span>
      {whose && <span className="sr-only">{whose}</span>}
    </button>
  );
}
