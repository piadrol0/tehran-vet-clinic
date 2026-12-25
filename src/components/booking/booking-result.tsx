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
    title: 'درخواست شما رسید',
    text: 'این هنوز نوبت قطعی نیست. برای هماهنگ‌کردن ساعت دقیق با شمارهٔ شما تماس می‌گیریم.',
  },
  'not-configured': {
    title: 'فقط یک قدم مانده',
    text: 'فرم سایت هنوز به کلینیک وصل نشده، پس چیزی ارسال نشد. متن آماده است؛ خودتان بفرستید یا تماس بگیرید.',
  },
  failed: {
    title: 'درخواست ارسال نشد',
    text: 'ارتباط با کلینیک برقرار نشد. دوباره امتحان کنید، یا همین متن را بفرستید.',
  },
} as const;

export type FinalStatus = Exclude<BookingOutcome['status'], 'invalid'>;

const canShare = () => typeof navigator !== 'undefined' && 'share' in navigator;

export function BookingResult({
  status,
  text,
  onBack,
}: {
  status: FinalStatus;
  text: string;
  onBack: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const share = useSyncExternalStore(
    () => () => {},
    canShare,
    () => false,
  );

  useEffect(() => heading.current?.focus(), []);

  const { title, text: message } = messages[status];

  return (
    <div className="p-[clamp(1.5rem,3.4vw,3rem)]">
      <h3 ref={heading} tabIndex={-1} className="text-2xl outline-none">
        {title}
      </h3>
      <p className="mt-2 max-w-[34rem] text-ink-2">{message}</p>

      <p className="mt-6 rounded-inner bg-paper px-6 py-5 whitespace-pre-line text-ink-2">{text}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {status !== 'sent' && (
          <>
            <ButtonLink href={whatsappLink(text)} look="line" small>
              <Icon shape={icons.chat} size={18} />
              ارسال در واتس‌اپ
            </ButtonLink>
            {share && (
              <Button look="line" small onClick={() => navigator.share({ text }).catch(() => {})}>
                <Icon shape={icons.share} size={18} />
                هم‌رسانی
              </Button>
            )}
          </>
        )}
        <CopyButton text={text} label="کپی متن" />
        <ButtonLink href={site.phone.href} look="line" small>
          <Icon shape={icons.phone} size={18} />
          تماس
        </ButtonLink>
      </div>

      <Button look="line" small className="mt-8 border-transparent px-0! link" onClick={onBack}>
        {status === 'sent' ? 'ثبت درخواست دیگر' : 'برگشت به فرم'}
      </Button>
    </div>
  );
}
