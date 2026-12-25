import { ButtonLink } from '@/components/ui/button';
import { PairHeading } from '@/components/ui/pair-heading';
import { Picture } from '@/components/ui/picture';
import { speciesById, type HeroPet } from '@/content/species';
import type { Href } from '@/lib/links';

type Props = {
  pair?: readonly [first: string, second: string];
  text?: string;
  /** Who looks in from the lower edge. Pick another animal than the one that opens the page. */
  pet?: HeroPet;
  href?: Href;
};

/** Last thing on an inner page: one clear next step. */
export function BookingBanner({
  pair = ['روز شما', 'ساعت ما'],
  text = 'روز و بازهٔ راحت‌تان را انتخاب کنید؛ ساعت دقیق را با تماس قطعی می‌کنیم.',
  pet = 'cat',
  href = '/appointment',
}: Props) {
  return (
    <section
      aria-labelledby="banner-title"
      className="stage stage-shade banner mt-(--section) px-(--pad) py-(--pad)"
    >
      <div className="banner-animal">
        <Picture src={speciesById(pet).image} alt="" sizes="(min-width: 1024px) 38rem, 68vw" draggable={false} />
      </div>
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
