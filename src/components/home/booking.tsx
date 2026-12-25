import Image from 'next/image';
import { BookingForm, type BookingFormProps } from '@/components/booking/booking-form';
import { Icon } from '@/components/ui/icon';
import { PairHeading } from '@/components/ui/pair-heading';
import { Word } from '@/components/ui/word';
import { serviceName, services } from '@/content/services';
import { site } from '@/content/site';
import { speciesById } from '@/content/species';
import { cx } from '@/lib/cx';

const dog = speciesById('dog');

const options = services.map((service) => ({ slug: service.slug, name: serviceName(service) }));

type Props = {
  /** The appointment page opens with this section, so it carries the h1 and clears the header. */
  page?: boolean;
  initial?: BookingFormProps['initial'];
};

export function Booking({ page, initial }: Props) {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className={cx(
        'stage stage-shade grid items-center gap-x-[clamp(2rem,4vw,5rem)] px-(--pad) pb-(--below) [--below:clamp(3rem,6vw,6rem)] [--copy-below:calc(var(--below)+0.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-end',
        page
          ? 'mt-(--gutter) pt-[calc(var(--header)+1rem)] max-lg:[--shade-from:11rem] max-lg:[--shade-to:23rem]'
          : 'pt-[clamp(3rem,6vw,6rem)] max-lg:[--shade-from:8rem] max-lg:[--shade-to:19rem]',
      )}
    >
      <Word
        name="appointment"
        className={cx('absolute right-[3%] -z-10 w-[min(94%,42rem)] lg:w-[44%]', page ? 'in-sharpen top-24' : 'on-view-sharpen top-6 lg:top-10')}
      />
      <div className="on-dark flex flex-col self-stretch text-white">
        <div className="booking-animal">
          <Image
            src={dog.image}
            alt={dog.picture}
            sizes="(min-width: 1024px) 44vw, 100vw"
            loading={page ? 'eager' : 'lazy'}
            fetchPriority={page ? 'high' : 'auto'}
            draggable={false}
          />
        </div>
        <div className="copy-shade mt-auto mb-10 pt-6 lg:mb-2">
          <PairHeading id="booking-title" as={page ? 'h1' : 'h2'} size={page ? 'display' : 'title'} pair={['روز شما', 'ساعت ما']} light />
          <div className="ps-(--indent)">
            <p className="mt-4 max-w-[22rem]">روز و بازهٔ راحت‌تان را انتخاب کنید. ساعت دقیق را ما پیدا می‌کنیم و با تماس قطعی‌اش می‌کنیم.</p>
            <a href={site.phone.href} className="btn btn-line btn-sm mt-6">
              <Icon name="phone" size={18} />
              اورژانسی است؟ تماس بگیرید
            </a>
          </div>
        </div>
      </div>
      <BookingForm services={options} initial={initial} />
    </section>
  );
}
