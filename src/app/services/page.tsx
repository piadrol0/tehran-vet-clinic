import { BookingBanner } from '@/components/booking-banner';
import { PageHead } from '@/components/page-head';
import { ServiceGrid } from '@/components/service-grid';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'خدمات دامپزشکی',
  description:
    'معاینه و چکاپ، واکسن و انگل‌زدایی، جراحی، دندان، آزمایش، رادیولوژی و سونوگرافی، پرنده و جونده و فوریت‌ها در کلینیک دامپزشکی طهران.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="چه کارهایی می‌کنیم؟"
        lead="از چکاپ و واکسن تا جراحی و دندون، همه‌ش همین‌جاست. پرونده هم یکیه، پس هر دکتری که ببینتش سابقه‌ش رو داره."
        photo={{ src: picture('photos/page-services'), alt: 'دو دامپزشک با هم یک سگ کوچک را روی میز معاینه می‌کنند', position: '50% 36%' }}
      />

      <div className="panel">
        <section aria-label="فهرست خدمات" className="wrap py-(--section)">
          <ServiceGrid />
        </section>
        <BookingBanner title="نمی‌دونید کدومش؟" text="فقط بگید چی شده. زنگ می‌زنیم، می‌گیم به کدوم بخش می‌خوره و ساعتش رو با هم جور می‌کنیم." />
      </div>
    </>
  );
}
