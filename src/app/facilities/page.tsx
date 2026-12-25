import { BookingBanner } from '@/components/booking-banner';
import { Gallery } from '@/components/gallery/gallery';
import { PageHead } from '@/components/page-head';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import { comforts, gallery } from '@/content/gallery';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'امکانات و گالری',
  description: 'اتاق معاینه، سونوگرافی، آزمایشگاه و فضای انتظار جدا برای گربه و سگ در کلینیک دامپزشکی طهران، با عکس و توضیح هر بخش.',
  path: '/facilities',
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHead
        wide
        title="بیاید تو، نشونتون بدیم"
        lead={'بهتره قبل از اینکه بیاید، بدونید حیوونتون قراره کجا بمونه و چی دور\u00a0و\u00a0برشه.'}
        photo={{ src: picture('photos/page-facilities'), alt: 'سالن انتظار روشن و سفید با صندلی‌های سرمه‌ای و میز چوبی', position: '50% 62%' }}
      />

      <div className="panel">
        <section aria-labelledby="gallery-title" className="wrap py-(--section)">
          <div className="head">
            <div>
              <h2 id="gallery-title" className="title">
                اتاق به اتاق
              </h2>
              <p className="lead mt-1">رو هر عکس بزنید تا بزرگ ببینیدش و بخونید اون‌جا چی کار می‌کنیم.</p>
            </div>
            <SampleTag show={site.photosAreSamples}>عکس‌ها نمونه‌ان</SampleTag>
          </div>
          <Gallery pictures={gallery} />
        </section>

        <section aria-labelledby="comfort-title" className="wrap pb-(--section)">
          <div className="block-card grid items-center gap-x-[clamp(2rem,5vw,5rem)] gap-y-8 bg-mist md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div className="shot aspect-[1.15] rounded-[1.75rem]! md:aspect-[0.92]">
              <Photo
                src={picture('photos/gallery-waiting')}
                alt="اتاق انتظار با صندلی‌های مشکی و نور آفتاب روی کف"
                position="50% 55%"
                sizes="(min-width: 768px) 40vw, 88vw"
              />
            </div>
            <div>
              <h2 id="comfort-title" className="title">
                که بهتون سخت نگذره
              </h2>
              <dl className="mt-5 space-y-5">
                {comforts.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="subtitle">{title}</dt>
                    <dd className="text-ink-2">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <BookingBanner />
      </div>
    </>
  );
}
