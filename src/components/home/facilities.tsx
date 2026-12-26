import { Gallery } from '@/components/gallery/gallery';
import { MoreLink } from '@/components/ui/more-link';
import { SampleTag } from '@/components/ui/sample-tag';
import { gallery } from '@/content/gallery';
import { site } from '@/content/site';

export const Facilities = () => (
  <section aria-labelledby="facilities-title" className="wrap pb-(--section)">
    <div className="head">
      <h2 id="facilities-title" className="title">
        یه چرخ تو بیمارستان بزنیم
      </h2>
      <div className="flex flex-wrap items-center gap-x-5">
        <SampleTag show={site.photosAreSamples}>عکس‌ها نمونه‌ان</SampleTag>
        <MoreLink href="/facilities">بقیهٔ عکس‌ها</MoreLink>
      </div>
    </div>
    <Gallery pictures={gallery.slice(0, 5)} />
  </section>
);
