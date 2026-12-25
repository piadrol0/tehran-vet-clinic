import type { ComponentType } from 'react';
import type { BookingFormProps } from '@/components/booking/booking-form';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { PairHeading } from '@/components/ui/pair-heading';
import { Picture } from '@/components/ui/picture';
import { Word } from '@/components/ui/word';
import { serviceName, services } from '@/content/services';
import { site } from '@/content/site';
import { speciesById } from '@/content/species';
import { cx } from '@/lib/cx';
import { picture, type PictureName } from '@/lib/pictures';

const dog = speciesById('dog');

const options = services.map((service) => ({ slug: service.slug, name: serviceName(service) }));

const face = (name: PictureName) => (
  <Picture src={picture(name)} alt="" sizes="(min-width: 640px) 72px, 48px" className="size-12 flex-none rounded-full bg-mist object-cover sm:size-[4.5rem]" />
);

const faces = { cat: face('faces/cat'), dog: face('faces/dog'), bird: face('faces/bird'), small: face('faces/small') };

type Props = {
  /** The form itself, or the one that waits until someone comes near. */
  form: ComponentType<BookingFormProps>;
  /** The appointment page opens with this section, so it carries the h1 and clears the header. */
  page?: boolean;
};

export function Booking({ form: Form, page }: Props) {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className={cx(
        'stage stage-shade booking-stage grid items-center gap-x-[clamp(2rem,4vw,5rem)] px-(--pad) pt-(--top) pb-(--below) [--below:clamp(3rem,6vw,6rem)] [--copy-below:calc(var(--below)+0.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-end',
        page
          ? 'mt-(--gutter) [--limit:23rem] [--shade-from:10rem] [--top:calc(var(--header)+1rem)]'
          : '[--limit:19rem] [--shade-from:7.25rem] [--top:clamp(3rem,6vw,6rem)]',
      )}
    >
      <Word
        name="appointment"
        className={cx('absolute right-[3%] -z-10 w-[min(94%,42rem)] lg:w-[44%]', page ? 'in-sharpen top-24' : 'on-view-sharpen top-6 lg:top-10')}
      />
      <div className="on-dark flex flex-col self-stretch text-white">
        <div className="booking-animal">
          <Picture src={dog.image} alt={dog.picture} sizes="(min-width: 1024px) 35vw, 66vw" lead={page} draggable={false} />
        </div>
        <div className="copy-shade mt-auto mb-10 pt-6 lg:mb-2">
          <PairHeading id="booking-title" as={page ? 'h1' : 'h2'} size={page ? 'display' : 'title'} pair={['روز شما', 'ساعت ما']} light />
          <div className="ps-(--indent)">
            <p className="mt-4 max-w-[22rem]">روز و بازهٔ راحت‌تان را انتخاب کنید. ساعت دقیق را ما پیدا می‌کنیم و با تماس قطعی‌اش می‌کنیم.</p>
            <a href={site.phone.href} className="btn btn-line btn-sm mt-6 max-[359px]:gap-2 max-[359px]:px-4">
              <Icon shape={icons.phone} size={18} />
              اورژانسی است؟ تماس بگیرید
            </a>
          </div>
        </div>
      </div>
      <Form services={options} faces={faces} />
    </section>
  );
}
