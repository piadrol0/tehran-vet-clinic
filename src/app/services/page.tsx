import { BookingBanner } from '@/components/booking-banner';
import { PageHead } from '@/components/page-head';
import { ServiceList } from '@/components/service-list';
import { SampleTag } from '@/components/ui/sample-tag';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'خدمات دامپزشکی',
  description:
    'نمی‌دونید کارتون به کدوم بخش می‌خوره؟ فقط بگید چی شده. اینجا ببینید برای سگ، گربه، پرنده و خرگوشتون چه کارهایی از دستمون برمیاد.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="چه کاری از دستمون برمیاد؟"
        lead="از یه چکاپ ساده تا جراحی. اگه نمی‌دونید کارتون به کدومش می‌خوره، نگران نباشید؛ فقط بگید چی شده."
        photo={{ src: picture('photos/page-services'), alt: 'دو دامپزشک با هم یک سگ کوچک را روی میز معاینه می‌کنند', position: '50% 36%' }}
      />

      <div className="panel">
        <section aria-label="فهرست خدمات" className="wrap py-(--section)">
          <SampleTag show={site.servicesAreSamples} className="mb-4">
            لیست خدمات نمونه‌ست
          </SampleTag>
          <ServiceList />
        </section>
        <BookingBanner title="نمی‌دونید کدومش؟" text="فقط بگید چی شده. زنگ می‌زنیم، می‌گیم به کدوم بخش می‌خوره و ساعتش رو با هم جور می‌کنیم." />
      </div>
    </>
  );
}
