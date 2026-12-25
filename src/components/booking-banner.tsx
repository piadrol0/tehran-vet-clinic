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
    <div className="block-card on-dark flex flex-wrap items-center justify-between gap-x-12 gap-y-8 bg-azure text-white">
      <div>
        <h2 id="banner-title" className="title text-[clamp(2.25rem,1.4rem+3.2vw,4.25rem)]!">
          {title}
        </h2>
        <p className="mt-2 max-w-[30rem] text-lg text-pretty">{text}</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <ButtonLink href={href} look="white">
            نوبت بگیرید
          </ButtonLink>
          <ButtonLink href="/contact" look="line">
            شماره و آدرس
          </ButtonLink>
        </div>
      </div>
      <p aria-hidden="true" className="flex max-sm:order-first">
        {patients.map(({ name, src }) => (
          <span key={name} className="not-first:-ms-3 lg:not-first:-ms-5">
            <Picture
              src={src}
              alt=""
              sizes="(min-width: 1024px) 112px, (min-width: 640px) 80px, 64px"
              className="size-16 rounded-full object-cover ring-4 ring-azure sm:size-20 lg:size-28"
            />
          </span>
        ))}
      </p>
    </div>
  </section>
);
