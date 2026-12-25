import type { Metadata } from 'next';
import { PageHead } from '@/components/page-head';
import { ButtonLink } from '@/components/ui/button';
import { picture } from '@/lib/pictures';

export const metadata: Metadata = { title: 'صفحه پیدا نشد', robots: { index: false } };

export default function NotFound() {
  return (
    <PageHead
      title="این صفحه گم شده"
      lead="یا جاش عوض شده، یا یه حرف از آدرسش افتاده. بیدارش نکنیم؛ برگردید خونه، از اون‌جا پیداش می‌کنید."
      photo={{ src: picture('photos/page-lost'), alt: 'توله‌سگ سفیدی که روی کف چوبی خوابیده است', position: '55% 50%' }}
    >
      <ButtonLink href="/">برگردیم خونه</ButtonLink>
      <ButtonLink href="/services" look="white">
        خدمات
      </ButtonLink>
    </PageHead>
  );
}
