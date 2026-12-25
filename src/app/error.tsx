'use client';

import { Button, ButtonLink } from '@/components/ui/button';
import { PairHeading } from '@/components/ui/pair-heading';
import { site } from '@/content/site';

/** Shown inside the normal header and footer when a page fails to render. */
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="stage stage-shade mt-(--gutter) flex min-h-[70svh] flex-col justify-end p-(--pad) pt-40 max-lg:[--shade-from:10%] max-lg:[--shade-to:45%]">
      <div className="on-dark copy-shade text-white">
        <PairHeading as="h1" size="display" pair={['مکث کوتاه', 'تلاش دوباره']} light />
        <div className="ps-(--indent)">
          <p className="mt-4 max-w-[24rem] text-lg">این صفحه باز نشد. دوباره امتحان کنید؛ اگر عجله دارید، تماس بگیرید.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={reset}>دوباره امتحان کن</Button>
            <ButtonLink href={site.phone.href as `tel:${string}`} look="white">
              تماس با ما
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
