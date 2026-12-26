import { DeferredBookingForm } from '@/components/booking/deferred-form';
import { About } from '@/components/home/about';
import { Booking } from '@/components/home/booking';
import { Care } from '@/components/home/care';
import { Contact } from '@/components/home/contact';
import { Facilities } from '@/components/home/facilities';
import { Faq } from '@/components/home/faq';
import { Hero } from '@/components/home/hero';
import { Reasons } from '@/components/home/reasons';
import { Services } from '@/components/home/services';
import { Testimonials } from '@/components/home/testimonials';
import { site } from '@/content/site';
import { clinicSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = {
  ...pageMetadata({ title: site.name, description: site.description, path: '/' }),
  title: { absolute: `${site.name} | نوبت آنلاین برای سگ، گربه و پرنده` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={clinicSchema()} />
      <Hero />
      <div className="panel">
        <About />
        <Reasons />
      </div>
      <Services />
      <div className="panel">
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
