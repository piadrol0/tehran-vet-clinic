import { BookingBanner } from '@/components/booking-banner';
import { Gallery } from '@/components/gallery';
import { PageStage } from '@/components/page-stage';
import { FolderCard } from '@/components/ui/folder-card';
import { GlassObject } from '@/components/ui/glass-object';
import { PairHeading } from '@/components/ui/pair-heading';
import { SampleTag } from '@/components/ui/sample-tag';
import { comforts, gallery } from '@/content/gallery';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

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
        subject={{ glass: 'flask' }}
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
            <GlassObject name="paw" sizes="80px" className="mb-8 size-20 object-contain" />
            <h3 className="mt-auto text-2xl">{quiet.title}</h3>
            <p className="mt-2 text-ink-2">{quiet.text}</p>
          </div>
          <FolderCard
            bodyClassName="px-[clamp(1.5rem,9cqi,2.125rem)] pb-8 pt-[calc(var(--rise)+1.75rem)]!"
            tab={<GlassObject name="yarn" sizes="110px" className="h-auto w-full" />}
          >
            <h3 className="text-2xl text-ink">{together.title}</h3>
            <p className="mt-2 text-ink-2">{together.text}</p>
          </FolderCard>
          <div className="glass flex flex-col p-7 md:max-xl:col-span-2 xl:min-h-[17rem] xl:p-8">
            <GlassObject name="collar" sizes="80px" className="mb-8 size-20 object-contain" />
            <h3 className="mt-auto text-2xl">{access.title}</h3>
            <p className="mt-2 text-ink-2">{access.text}</p>
          </div>
        </div>
      </section>

      <BookingBanner />
    </>
  );
}
