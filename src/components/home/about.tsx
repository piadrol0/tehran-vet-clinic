import { CheckList } from '@/components/ui/check-list';
import { MoreLink } from '@/components/ui/more-link';
import { Photo } from '@/components/ui/photo';
import { picture } from '@/lib/pictures';

const promises = ['هرچی ببینیم، به زبون ساده براتون می‌گیم', 'هرچی تو دلتونه بپرسید، حتی اینکه چقدر می‌شه', 'تا شما نگید باشه، کاری نمی‌کنیم'];

/** How we go about it, in our own words. */
export const About = () => (
  <section aria-labelledby="about-title" className="wrap py-(--section)">
    <div className="grid items-center gap-x-[clamp(2rem,5vw,5.5rem)] gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div>
        <h2 id="about-title" className="title">
          اول یه کم نازش می‌کنیم
        </h2>
        <p className="lead mt-4">
          بیشترشون یه کم از دامپزشکی می‌ترسن. واسه همین اول می‌ذاریم اتاق رو بو بکشه و باهامون آشنا بشه؛ وقتی خیالش راحت شد، می‌ریم سراغ معاینه.
        </p>
        <CheckList items={promises} className="mt-5 space-y-2.5 text-lg font-medium" />
        <MoreLink href="/about" className="mt-4">
          بیشتر با ما آشنا بشید
        </MoreLink>
      </div>

      <div className="relative pb-[12%]">
        <div className="shot aspect-[1.5] rounded-[2rem]! lg:aspect-[1.27]">
          <Photo src={picture('photos/about-calm')} alt="سگ کرم‌رنگ با چشم‌های بسته سرش را میان دست‌های دستکش‌پوش دامپزشک گذاشته است" sizes="(min-width: 1024px) 50vw, 90vw" />
        </div>
        <div className="card-float absolute bottom-0 left-[5%] w-[44%] rotate-[-2.5deg] p-2">
          <div className="shot aspect-[1.35]">
            <Photo src={picture('photos/about-visit')} alt="گربهٔ خاکستری از روی شانهٔ صاحبش نگاه می‌کند و دامپزشک کنارش است" sizes="(min-width: 1024px) 24vw, 42vw" />
          </div>
        </div>
      </div>
    </div>
  </section>
);
