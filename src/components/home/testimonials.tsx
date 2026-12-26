import type { CSSProperties } from 'react';
import { MoreLink } from '@/components/ui/more-link';
import { SampleTag } from '@/components/ui/sample-tag';
import { testimonials } from '@/content/testimonials';
import { cx } from '@/lib/cx';

/** Nobody has said anything yet: the bubbles ask, and whoever has been here can answer. */
const waiting = testimonials.every(({ sample }) => sample);

/** What people say, the way they would send it. */
export const Testimonials = () =>
  testimonials.length > 0 && (
    <section aria-labelledby="voices-title" className="wrap py-(--section)">
      <div className="head">
        <h2 id="voices-title" className="title">
          {waiting ? 'پیش ما بودید؟ تعریف کنید' : 'بقیه چی می‌گن؟'}
        </h2>
        <div className="flex flex-wrap items-center gap-x-5">
          <SampleTag show={testimonials.some(({ sample }) => sample)}>اینجا جای حرف شماست</SampleTag>
          <MoreLink href="/contact">برامون بنویسید</MoreLink>
        </div>
      </div>
      <ul tabIndex={0} className="rail items-start gap-(--gap) sm:grid sm:grid-cols-3" style={{ '--stop': '80%' } as CSSProperties}>
        {testimonials.map(({ id, name, visit, text }, index) => (
          <li key={id} className={cx('rise', index === 1 && 'sm:mt-12', index === 2 && 'sm:mt-4')}>
            <blockquote className={cx('bubble px-6 py-5 text-lg sm:text-xl sm:leading-[1.9]', index === 1 && 'bg-azure! text-white')}>{text}</blockquote>
            <p className="mt-3 ps-1">
              <span className="font-semibold">{name}</span>
              <span className="block text-sm text-ink-2">{visit}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
