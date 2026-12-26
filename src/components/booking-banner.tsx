import { ButtonLink } from '@/components/ui/button';
import { Picture } from '@/components/ui/picture';
import type { Href } from '@/lib/links';
import { picture } from '@/lib/pictures';

type Props = {
  title?: string;
  text?: string;
  href?: Href;
};

const patients = (['faces/dog', 'faces/cat', 'faces/bird', 'faces/small'] as const).map((name) => ({ name, src: picture(name) }));

/** Last thing on an inner page, and the only loud one: come over. */
export const BookingBanner = ({
  title = 'منتظرتونیم',
  text = 'بگید چه روزی براتون خوبه. زنگ می‌زنیم و ساعتش رو با هم جور می‌کنیم.',
  href = '/appointment',
}: Props) => (
  <section aria-labelledby="banner-title" className="wrap pb-2.5">
    <div className="block-card on-dark flex flex-wrap items-center gap-x-10 gap-y-5 bg-azure py-[clamp(1.375rem,2.6vw,2.25rem)]! text-white">
      <p aria-hidden="true" className="flex max-sm:hidden">
        {patients.map(({ name, src }) => (
          <span key={name} className="not-first:-ms-3">
            <Picture src={src} alt="" sizes="72px" className="size-16 rounded-full object-cover ring-4 ring-azure lg:size-18" />
          </span>
        ))}
      </p>
      <div className="sm:min-w-[16rem] sm:flex-1">
        <h2 id="banner-title" className="title">
          {title}
        </h2>
        <p className="mt-1 max-w-[36rem] text-pretty">{text}</p>
      </div>
      <ButtonLink href={href} look="white">
        نوبت بگیرید
      </ButtonLink>
    </div>
  </section>
);
