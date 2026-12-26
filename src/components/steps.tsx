import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import { cx } from '@/lib/cx';
import { toFa } from '@/lib/fa';
import { picture } from '@/lib/pictures';

/** Three days to pick from, as in the booking form. */
const Days = () => (
  <span className="flex items-center gap-2 px-3">
    {[
      ['شنبه', 5],
      ['یک‌شنبه', 6],
      ['دوشنبه', 7],
    ].map(([name, day], index) => (
      <span
        key={name}
        className={`grid w-[4.25rem] justify-items-center rounded-2xl py-2.5 ${index === 1 ? 'bg-azure text-white shadow-(--shadow-blue)' : 'bg-white text-ink-2'}`}
      >
        <span className="text-xs">{name}</span>
        <span className="text-2xl leading-9 font-extrabold">{toFa(day!)}</span>
      </span>
    ))}
  </span>
);

/** What there is to remember on the way home. */
const Sheet = () => (
  <span className="card w-[min(13rem,86%)] rotate-[1.5deg] rounded-2xl! px-4 py-3 text-sm">
    {['قطرهٔ گوش، صبح و شب', 'تا یه هفته', 'شنبهٔ بعد دوباره ببینیمش'].map((line) => (
      <span key={line} className="flex items-center gap-2 border-b border-ink/10 py-1.5 last:border-0">
        <Icon shape={icons.check} size={16} className="flex-none text-azure" style={{ strokeWidth: 2.25 }} />
        {line}
      </span>
    ))}
  </span>
);

const shot = (name: 'photos/page-faq' | 'photos/page-services', position: string) => (
  <Photo src={picture(name)} alt="" position={position} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 1px" className="absolute inset-0" />
);

type Step = {
  title: string;
  text: string;
  /** A glimpse of it, from tablets up. */
  shown?: ReactNode;
};

/** What a first visit looks like, in order. */
const visit: Step[] = [
  { title: 'نوبت می‌گیرید', text: 'از همین سایت یا با تلفن، هر کدوم راحت‌ترید. ساعتش رو با هم جور می‌کنیم.', shown: <Days /> },
  { title: 'با هم آشنا می‌شیم', text: 'چند دقیقه کاری به کارش نداریم تا به اتاق و صدای ما عادت کنه. شما هم بگید چی نگرانتون کرده.', shown: shot('photos/page-faq', '40% 60%') },
  { title: 'معاینه‌ش می‌کنیم', text: 'از نوک دماغ تا سر دم، پیش خودتون. هر جا چیزی دیدیم، همون‌جا توضیح می‌دیم.', shown: shot('photos/page-services', '45% 55%') },
  { title: 'برمی‌گردید خونه', text: 'می‌دونید چی شده، چه دارویی بهش بدید و کِی دوباره بیاید. چیزی یادتون رفت؟ یه زنگ بزنید.', shown: <Sheet /> },
];

type Props = { steps?: readonly Step[]; heading?: 'h3' | 'h4' };

/** Numbered stations on one line: the first visit, unless told otherwise. */
export const Steps = ({ steps = visit, heading: Heading = 'h3' }: Props) => (
  <ol className={cx('steps', steps.length === 3 && 'steps-3')}>
    {steps.map(({ title, text, shown }, index) => (
      <li key={title} className="step rise">
        <span className="step-mark">{toFa(index + 1)}</span>
        <div className="card p-4 sm:p-2">
          {shown && (
            <div aria-hidden="true" className="step-shot">
              {shown}
            </div>
          )}
          <div className="sm:px-3 sm:pt-4 sm:pb-3">
            <Heading className="subtitle">{title}</Heading>
            <p className="mt-0.5 text-ink-2">{text}</p>
          </div>
        </div>
      </li>
    ))}
  </ol>
);
