import { BookingBanner } from '@/components/booking-banner';
import { Gallery } from '@/components/gallery/gallery';
import { PageHead } from '@/components/page-head';
import { Fold } from '@/components/ui/fold';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import { comforts, gallery } from '@/content/gallery';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'عکس‌های بیمارستان',
  description: 'قبل از اینکه بیاید، با عکس یه چرخ تو بیمارستان دامپزشکی تهران بزنید و ببینید تو هر اتاق چی کار می‌کنیم.',
  path: '/facilities',
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHead
        wide
        title="بیاید تو، نشونتون بدیم"
        lead="آدم راحت‌تر میاد وقتی بدونه قراره کجا بره. یه نگاه به اتاق‌ها بندازید."
        photo={{ src: picture('photos/page-facilities'), alt: 'سالن انتظار روشن و سفید با صندلی‌های سرمه‌ای و میز چوبی', position: '50% 62%' }}
      />

      <div className="panel">
        <section aria-labelledby="gallery-title" className="wrap py-(--section)">
          <div className="head">
            <div>
              <h2 id="gallery-title" className="title">
                اتاق به اتاق
              </h2>
              <p className="lead">رو هر عکس بزنید تا بخونید اون‌جا چی کار می‌کنیم.</p>
            </div>
            <SampleTag show={site.photosAreSamples}>عکس‌ها نمونه‌ان</SampleTag>
          </div>
          <Gallery pictures={gallery} />
        </section>

        <section aria-labelledby="comfort-title" className="wrap grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-5 pb-(--section) md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="shot aspect-[1.5] rounded-[1.75rem]! max-md:hidden">
            <Photo
              src={picture('photos/gallery-waiting')}
              alt="اتاق انتظار با صندلی‌های مشکی و نور آفتاب روی کف"
              position="50% 55%"
              sizes="(min-width: 768px) 38vw, 1px"
            />
          </div>
          <div>
            <h2 id="comfort-title" className="title mb-5">
              که بهتون سخت نگذره
            </h2>
            <div className="space-y-2">
              {comforts.map(({ title, text }) => (
                <Fold key={title} heading="h3" title={title}>
                  <p>{text}</p>
                </Fold>
              ))}
            </div>
          </div>
        </section>

        <BookingBanner />
      </div>
    </>
  );
}
