import type { Metadata } from 'next';
import { PageStage } from '@/components/page-stage';
import { ButtonLink } from '@/components/ui/button';
import { speciesById } from '@/content/species';

export const metadata: Metadata = { title: 'صفحه پیدا نشد', robots: { index: false } };

const dog = speciesById('dog');

export default function NotFound() {
  return (
    <PageStage
      word="lost"
      pair={['سرنخ', 'صفحهٔ گم‌شده']}
      lead="این نشانی به جایی نمی‌رسد؛ شاید جابه‌جا شده یا یک حرفش افتاده است."
      subject={{ animal: dog.image, alt: dog.picture }}
      actions={
        <>
          <ButtonLink href="/">برگشت به خانه</ButtonLink>
          <ButtonLink href="/services" look="white">
            خدمات
          </ButtonLink>
        </>
      }
    />
  );
}
