import { DeferredBookingForm } from '@/components/booking/deferred-form';
import { About } from '@/components/home/about';
import { Booking } from '@/components/home/booking';
import { Care } from '@/components/home/care';
import { Contact } from '@/components/home/contact';
import { Facilities } from '@/components/home/facilities';
import { Faq } from '@/components/home/faq';
import { Reasons } from '@/components/home/reasons';
import { Services } from '@/components/home/services';
import { Testimonials } from '@/components/home/testimonials';
import { site } from '@/content/site';
import { clinicSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = {
  ...pageMetadata({ title: site.fullName, description: site.description, path: '/' }),
  title: { absolute: `${site.fullName} | نوبت آنلاین برای سگ، گربه و پرنده` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={clinicSchema()} />
      <Services />
      <div className="panel">
        <About />
        <Reasons />
        <Care />
        <Facilities />
        <Booking form={DeferredBookingForm} />
        <Testimonials />
        <Faq />
        <Contact />
      </div>
    </>
  );
}
