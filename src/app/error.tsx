'use client';

import { Button, ButtonLink } from '@/components/ui/button';
import { site } from '@/content/site';

/** Shown inside the normal header and footer when a page fails to render. */
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="panel panel-mist flex min-h-[70svh] flex-col justify-end px-(--pad) pt-40 pb-(--pad)">
      <h1 className="page-title">یه چیزی خراب شد</h1>
      <p className="lead mt-2 max-w-[28rem]">این صفحه باز نشد. یه بار دیگه امتحان کنید. اگه عجله دارید، زنگ بزنید.</p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Button onClick={reset}>دوباره امتحان کنید</Button>
        <ButtonLink href={site.phone.href} look="white">
          زنگ بزنید
        </ButtonLink>
      </div>
    </section>
  );
}
