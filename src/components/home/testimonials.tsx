import type { CSSProperties } from 'react';
import { testimonials } from '@/content/testimonials';
import { cx } from '@/lib/cx';

/** What people say, the way they would send it. Not shown until somebody has said something. */
export const Testimonials = () =>
  testimonials.length > 0 && (
    <section aria-labelledby="voices-title" className="wrap pt-(--section)">
      <h2 id="voices-title" className="title mb-[clamp(1.25rem,2.4vw,2.25rem)]">
        بقیه چی می‌گن؟
      </h2>
      <ul tabIndex={0} className="rail items-start gap-(--gap) sm:grid sm:grid-cols-3" style={{ '--stop': '80%' } as CSSProperties}>
        {testimonials.map(({ id, name, visit, text }, index) => (
          <li key={id} className="rise">
            <blockquote className={cx('bubble px-6 py-5 text-lg', index % 3 === 1 && 'bg-azure! text-white')}>{text}</blockquote>
            <p className="mt-3 ps-1">
              <span className="font-semibold">{name}</span>
              <span className="block text-sm text-ink-2">{visit}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
