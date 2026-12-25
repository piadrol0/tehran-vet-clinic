'use client';

import { fonts } from './style';

/**
 * Takes the place of the whole page, for the rare case that header or footer fail themselves.
 * Every page loads this file, so it uses plain markup and brings no components along.
 */
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="fa" dir="rtl" className={fonts}>
      <body className="font-sans">
        <main className="grid min-h-dvh content-center justify-items-start gap-6 p-(--pad)">
          <h1 className="title">سایت باز نشد</h1>
          <p className="lead max-w-[24rem]">یه کم صبر کنید و دوباره امتحان کنید.</p>
          <button type="button" className="btn btn-white" onClick={reset}>
            دوباره امتحان کنید
          </button>
        </main>
      </body>
    </html>
  );
}
