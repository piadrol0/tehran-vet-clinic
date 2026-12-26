import { CheckList } from '@/components/ui/check-list';
import { MoreLink } from '@/components/ui/more-link';
import { Photo } from '@/components/ui/photo';
import { Steps } from '@/components/steps';
import { picture } from '@/lib/pictures';

const promises = ['هرچی ببینیم، به زبون ساده براتون می‌گیم', 'هرچی تو دلتونه بپرسید، حتی اینکه چقدر می‌شه', 'تا شما نگید باشه، کاری نمی‌کنیم'];

/** How we go about it, in our own words, then what the first visit looks like. */
export const About = () => (
  <section aria-labelledby="about-title" className="wrap py-(--section)">
    <div className="grid items-center gap-x-[clamp(2rem,5vw,5.5rem)] gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div>
        <h2 id="about-title" className="title">
          اول یه کم نازش می‌کنیم
        </h2>
        <p className="lead mt-4">
          بیشترشون یه کم از دامپزشکی می‌ترسن؛ بوی تازه، آدم‌های تازه، میز سرد. واسه همین اول می‌ذاریم اتاق رو بو بکشه و باهامون آشنا بشه. وقتی خیالش راحت شد، می‌ریم سراغ معاینه.
        </p>
        <CheckList items={promises} className="mt-6 space-y-3 text-lg font-medium" />
        <MoreLink href="/about" className="mt-5">
          بیشتر با ما آشنا بشید
        </MoreLink>
      </div>

      <div className="relative pb-[12%]">
        <div className="shot aspect-[1.27] rounded-[2rem]!">
          <Photo src={picture('photos/about-calm')} alt="دامپزشک با ماسک سگ طلایی را در آغوش گرفته است" sizes="(min-width: 1024px) 50vw, 90vw" />
        </div>
        <div className="card-float absolute bottom-0 left-[5%] w-[44%] rotate-[-2.5deg] p-2">
          <div className="shot aspect-[1.35]">
            <Photo src={picture('photos/about-visit')} alt="صاحب سگ پامرانین در اتاق معاینه با دامپزشک حرف می‌زند" sizes="(min-width: 1024px) 24vw, 42vw" />
          </div>
        </div>
      </div>
    </div>

    <h3 className="subtitle mt-[clamp(3rem,5vw,5rem)] mb-5 text-2xl!">دفعهٔ اول چی می‌شه؟</h3>
    <Steps heading="h4" />
  </section>
);
