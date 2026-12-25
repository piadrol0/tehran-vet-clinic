'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import type { BookingOutcome } from '@/app/actions';
import { CopyButton } from '@/components/copy-button';
import { Button, ButtonLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { site, whatsappLink } from '@/content/site';

const messages = {
  sent: {
    title: 'رسید دستمون',
    text: 'هنوز قطعی نشده. بهتون زنگ می‌زنیم که ساعت دقیقش رو با هم جور کنیم.',
  },
  'not-configured': {
    title: 'یه قدم دیگه مونده',
    text: 'این فرم هنوز به کلینیک وصل نیست و چیزی برای ما نیومد. متنش آماده‌ست، خودتون بفرستید یا زنگ بزنید.',
  },
  failed: {
    title: 'نرسید به ما',
    text: 'انگار ارتباط قطع شد. یه بار دیگه امتحان کنید، یا همین متن رو خودتون بفرستید.',
  },
} as const;

export type FinalStatus = Exclude<BookingOutcome['status'], 'invalid'>;

const canShare = () => typeof navigator !== 'undefined' && 'share' in navigator;

type Props = {
  heading: 'h2' | 'h3';
  status: FinalStatus;
  text: string;
  onBack: () => void;
};

export function BookingResult({ heading: Heading, status, text, onBack }: Props) {
  const title = useRef<HTMLHeadingElement>(null);
  const share = useSyncExternalStore(
    () => () => {},
    canShare,
    () => false,
  );

  useEffect(() => title.current?.focus(), []);

  const message = messages[status];

  return (
    <div className="p-[clamp(1.5rem,3.4vw,3rem)]">
      <Heading ref={title} tabIndex={-1} className="title text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)]! outline-none">
        {message.title}
      </Heading>
      <p className="mt-2 max-w-[34rem] text-ink-2">{message.text}</p>

      <p className="mt-6 rounded-2xl bg-paper px-6 py-5 whitespace-pre-line text-ink-2">{text}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {status !== 'sent' && (
          <>
            <ButtonLink href={whatsappLink(text)} look="line" small>
              <Icon shape={icons.chat} size={18} />
              با واتس‌اپ بفرستید
            </ButtonLink>
            {share && (
              <Button look="line" small onClick={() => navigator.share({ text }).catch(() => {})}>
                <Icon shape={icons.share} size={18} />
                با یه برنامهٔ دیگه
              </Button>
            )}
          </>
        )}
        <CopyButton text={text} label="کپی متن" />
        <ButtonLink href={site.phone.href} look="line" small>
          <Icon shape={icons.phone} size={18} />
          زنگ بزنید
        </ButtonLink>
      </div>

      <Button look="line" small className="mt-8 border-transparent px-0! link" onClick={onBack}>
        {status === 'sent' ? 'یه نوبت دیگه' : 'برگشت به فرم'}
      </Button>
    </div>
  );
}
