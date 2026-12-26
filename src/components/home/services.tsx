import { ButtonLink } from '@/components/ui/button';
import { Picture } from '@/components/ui/picture';
import { SampleTag } from '@/components/ui/sample-tag';
import { Word } from '@/components/ui/word';
import { services } from '@/content/services';
import { site } from '@/content/site';
import { picture } from '@/lib/pictures';

const count = ['یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده'][services.length - 1];

/** Opens the homepage, right under the header: a cat in the mist, the word «خدمات» behind it, and the way to everything we do. */
export const Services = () => (
  <section aria-labelledby="services-title" className="stage scene">
    <Word name="services" className="scene-word" />
    <div className="scene-animal">
      <Picture
        src={picture('photos/scene-cat')}
        alt="گربهٔ پرشین آبی با چشم‌های مسی که به سمت چپ نگاه می‌کند"
        sizes="(min-width: 64rem) min(59vw - 4rem, 59rem), min(90vw, 38rem)"
        lead
        draggable={false}
      />
    </div>
    <div className="scene-words">
      <h1 id="services-title" className="scene-title">
        <span>پیشگیری </span>
        <span>
          <span>و</span> درمان
        </span>
      </h1>
      <p className="scene-text">
        {/* On small phones the header has no room for the name, so it is said here. */}
        <span className="block min-[420px]:hidden">اینجا کلینیک دامپزشکی طهرانه. </span>
        {count} بخش، یه پرونده. از هر جا شروع کنید، سابقهٔ رفیقتون همراهش می‌مونه.
      </p>
    </div>
    <div className="scene-go on-dark">
      <ButtonLink href="/services" look="white">
        همهٔ خدمات رو ببینید
      </ButtonLink>
      <SampleTag show={site.servicesAreSamples}>لیست خدمات نمونه‌ست</SampleTag>
    </div>
  </section>
);
