import { BookingBanner } from '@/components/booking-banner';
import { Gallery } from '@/components/gallery';
import { PageStage } from '@/components/page-stage';
import { FolderCard, TabIcon } from '@/components/ui/folder-card';
import { Icon } from '@/components/ui/icon';
import { PairHeading } from '@/components/ui/pair-heading';
import { SampleTag } from '@/components/ui/sample-tag';
import { comforts, gallery } from '@/content/gallery';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import room from '@/assets/photos/ultrasound-table.webp';

export const metadata = pageMetadata({
  title: 'امکانات و گالری',
  description: 'اتاق معاینه، سونوگرافی، آزمایشگاه و فضای انتظار جدا برای گربه و سگ در کلینیک دامپزشکی طهران، با عکس و توضیح هر بخش.',
  path: '/facilities',
});

export default function FacilitiesPage() {
  const [quiet, together, access] = comforts;
  return (
    <>
      <PageStage
        word="facilities"
        pair={['اتاق‌ها', 'ابزارها']}
        lead="جایی که قرار است حیوان‌تان چند دقیقه در آن آرام بماند. روی هر عکس بزنید تا بزرگ ببینیدش."
        subject={{ photo: room, alt: 'دو دامپزشک و یک سگ کوچک کنار میز معاینه و دستگاه سونوگرافی', position: '50% 100%' }}
      />

      <section aria-label="گالری" className="wrap pt-(--section)">
        {site.photosAreSamples && (
          <p className="mb-6">
            <SampleTag>عکس‌ها نمونه‌اند</SampleTag>
          </p>
        )}
        <Gallery pictures={gallery} />
      </section>

      <section aria-labelledby="comfort-title" className="wrap pt-(--section)">
        <PairHeading id="comfort-title" pair={['راحتی او', 'خیال شما']} className="mb-12" />
        <div className="grid items-end gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="glass flex flex-col p-7 md:min-h-[17rem] xl:p-8">
            <Icon name="apart" size={56} strokeWidth={1} className="mb-8" />
            <h3 className="mt-auto text-2xl">{quiet.title}</h3>
            <p className="mt-2 text-ink-2">{quiet.text}</p>
          </div>
          <FolderCard
            bodyClassName="px-[clamp(1.5rem,9cqi,2.125rem)] pb-8 pt-[calc(var(--rise)+1.75rem)]!"
            tab={<TabIcon name="together" />}
          >
            <h3 className="text-2xl text-ink">{together.title}</h3>
            <p className="mt-2 text-ink-2">{together.text}</p>
          </FolderCard>
          <div className="glass flex flex-col p-7 md:max-xl:col-span-2 xl:min-h-[17rem] xl:p-8">
            <Icon name="wheelchair" size={56} strokeWidth={1} className="mb-8" />
            <h3 className="mt-auto text-2xl">{access.title}</h3>
            <p className="mt-2 text-ink-2">{access.text}</p>
          </div>
        </div>
      </section>

      <BookingBanner />
    </>
  );
}
