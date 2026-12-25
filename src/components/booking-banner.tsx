import { ButtonLink } from '@/components/ui/button';
import { GlassObject } from '@/components/ui/glass-object';
import { PairHeading } from '@/components/ui/pair-heading';
import type { GlassName } from '@/content/glass';
import type { Href } from '@/lib/links';

type Props = {
  pair?: readonly [first: string, second: string];
  text?: string;
  glass?: GlassName;
  href?: Href;
};

/** Last thing on an inner page: one clear next step. */
export function BookingBanner({
  pair = ['روز شما', 'ساعت ما'],
  text = 'روز و بازهٔ راحت‌تان را انتخاب کنید؛ ساعت دقیق را با تماس قطعی می‌کنیم.',
  glass = 'collar',
  href = '/appointment',
}: Props) {
  return (
    <section
      aria-labelledby="banner-title"
      className="stage stage-shade mt-(--section) flex min-h-[24rem] flex-col justify-end px-(--pad) py-(--pad) max-lg:[--shade-from:7rem] max-lg:[--shade-to:17rem] lg:flex-row lg:items-end lg:justify-between"
    >
      <GlassObject
        name={glass}
        sizes="(min-width: 1024px) 26rem, 60vw"
        className="mx-auto mb-4 w-[min(56%,15rem)] object-contain drop-shadow-[0_26px_30px_rgb(38_82_104/0.32)] lg:absolute lg:top-1/2 lg:left-[34%] lg:mb-0 lg:w-[23rem] lg:-translate-y-1/2"
      />
      <div className="on-dark copy-shade text-white">
        <PairHeading id="banner-title" pair={pair} light />
        <p className="mt-4 max-w-[24rem] ps-(--indent)">{text}</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3 ps-(--indent) lg:mt-0">
        <ButtonLink href={href}>رزرو نوبت</ButtonLink>
        <ButtonLink href="/contact" look="white">
          تماس با ما
        </ButtonLink>
      </div>
    </section>
  );
}
