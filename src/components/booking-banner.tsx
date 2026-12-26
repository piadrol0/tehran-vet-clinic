import { ButtonLink } from '@/components/ui/button';
import type { Href } from '@/lib/links';

type Props = {
  title?: string;
  text?: string;
  href?: Href;
};

/** Last thing on an inner page, and the only loud one: come over. On phones just the title and the button, side by side where both fit. */
export const BookingBanner = ({
  title = 'منتظرتونیم',
  text = 'بگید چه روزی براتون خوبه. زنگ می‌زنیم و ساعتش رو با هم جور می‌کنیم.',
  href = '/appointment',
}: Props) => (
  <section aria-labelledby="banner-title" className="wrap pb-2.5">
    <div className="block-card on-dark flex flex-wrap items-center gap-x-4 gap-y-3 bg-azure py-5! text-white sm:gap-x-10 sm:py-[clamp(1.5rem,2.6vw,2.25rem)]!">
      <div className="min-w-min flex-1">
        <h2 id="banner-title" className="title">
          {title}
        </h2>
        <p className="mt-1 max-w-[36rem] text-pretty max-sm:hidden">{text}</p>
      </div>
      <ButtonLink href={href} look="white" className="flex-none">
        نوبت بگیرید
      </ButtonLink>
    </div>
  </section>
);
