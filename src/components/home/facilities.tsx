import { Gallery } from '@/components/gallery/gallery';
import { PairHeading } from '@/components/ui/pair-heading';
import { SampleTag } from '@/components/ui/sample-tag';
import { TextLink } from '@/components/ui/text-link';
import { gallery } from '@/content/gallery';
import { site } from '@/content/site';

export function Facilities() {
  return (
    <section aria-labelledby="facilities-title" className="wrap pb-(--section)">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <PairHeading id="facilities-title" pair={['اتاق‌ها', 'ابزارها']} />
        <div className="flex items-center gap-4">
          <SampleTag show={site.photosAreSamples}>عکس‌ها نمونه‌اند</SampleTag>
          <TextLink href="/facilities">گشتی در کلینیک</TextLink>
        </div>
      </div>
      <Gallery pictures={gallery.slice(0, 5)} rail />
    </section>
  );
}
