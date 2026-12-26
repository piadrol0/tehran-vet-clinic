import type { ComponentType } from 'react';
import type { BookingFormProps } from '@/components/booking/booking-form';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import { Picture } from '@/components/ui/picture';
import { serviceName, services } from '@/content/services';
import { site } from '@/content/site';
import { cx } from '@/lib/cx';
import { picture, type PictureName } from '@/lib/pictures';

const options = services.map((service) => ({ slug: service.slug, name: serviceName(service) }));

const face = (name: PictureName) => (
  <Picture src={picture(name)} alt="" sizes="(min-width: 640px) 64px, 48px" className="size-12 flex-none rounded-full object-cover sm:size-16" />
);

const faces = { cat: face('faces/cat'), dog: face('faces/dog'), bird: face('faces/bird'), small: face('faces/small') };

type Props = {
  /** The form itself, or the one that waits until someone comes near. */
  form: ComponentType<BookingFormProps>;
  /** The appointment page opens with this section, so it carries the h1 and clears the header. */
  page?: boolean;
};

/** The one loud place on a page: blue from edge to edge, with the form lying on it. */
export const Booking = ({ form: Form, page }: Props) => {
  const Heading = page ? 'h1' : 'h2';
  return (
    <section id="booking" aria-labelledby="booking-title" className={page ? 'panel panel-mist flow-root pt-(--header)' : 'wrap'}>
      <div
        className={cx(
          'on-dark grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-8 bg-azure text-white lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]',
          page ? 'page-block px-[max(1.125rem,var(--out))] py-[clamp(1.5rem,3.2vw,3rem)]' : 'block-card',
        )}
      >
        <div className="flex flex-col">
          <Heading id="booking-title" className="title text-[clamp(2.25rem,1.4rem+3.2vw,4.25rem)]!">
            چه روزی میاید؟
          </Heading>
          <p className="mt-3 max-w-[26rem] text-lg text-white">بگید کی رو میارید و چه روزی براتون خوبه. دو دقیقه هم طول نمی‌کشه؛ بعدش زنگ می‌زنیم و ساعتش رو با هم جور می‌کنیم.</p>
          <a href={site.phone.href} className="btn btn-white btn-sm mt-5 self-start">
            <Icon shape={icons.phone} size={18} />
            عجله دارید؟ زنگ بزنید
          </a>
          <div className="shot mt-8 min-h-[18rem] grow rounded-[1.75rem]! max-lg:hidden">
            <Photo
              src={picture('photos/booking')}
              alt="زنی با کلاه خردلی سگ پامرانینش را در اتاق معاینه بغل کرده است"
              sizes="32vw"
              heights="26rem"
              position="50% 32%"
              lead={page}
            />
          </div>
        </div>
        <div className="min-w-0">
          <Form services={options} faces={faces} heading={page ? 'h2' : 'h3'} />
        </div>
      </div>
    </section>
  );
};
