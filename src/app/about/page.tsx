import { BookingBanner } from '@/components/booking-banner';
import { PageHead } from '@/components/page-head';
import { Steps } from '@/components/steps';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { Photo } from '@/components/ui/photo';
import { worries } from '@/content/about';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'درباره ما',
  description:
    'دفعهٔ اول چی می‌شه و چطور باهاش رفتار می‌کنیم؟ اول می‌ذاریم آروم بشه، بعد معاینه‌ش می‌کنیم و هر کاری رو قبلش با خودتون در میون می‌ذاریم.',
  path: '/about',
});

const doors = [
  {
    label: 'دکترها رو ببینید',
    text: 'ببینید قراره رفیقتون رو دست کی بسپرید.',
    href: '/doctors',
    photo: picture('photos/page-doctors'),
    alt: 'دو دامپزشک با لبخند کنار میز معاینه',
    position: '50% 0%',
  },
  {
    label: 'یه چرخ تو کلینیک بزنید',
    text: 'قبل از اینکه بیاید، اتاق‌ها رو با عکس ببینید.',
    href: '/facilities',
    photo: picture('photos/gallery-surgery-room'),
    alt: 'اتاق عمل روشن با چراغ جراحی',
    position: '50% 60%',
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHead
        title={'سلام، ما\u00a0طهرانیم'}
        lead="قدیم‌ها طهران رو با «ط» می‌نوشتن و ما هم همین‌جوری دوستش داریم. شهر خیلی عوض شده، ولی هنوز پشت کلی از پنجره‌هاش یه گربه نشسته و تو کلی از خونه‌هاش یه سگ منتظره کلید بچرخه. ما اینجاییم که حالشون خوب باشه."
        photo={{ src: picture('photos/page-about'), alt: 'گربهٔ خیابانی سفید و قهوه‌ای روی آسفالت یکی از کوچه‌های تهران', position: '50% 38%' }}
      />

      <div className="panel">
        <section
          aria-labelledby="worries-title"
          className="wrap grid items-center gap-x-[clamp(2rem,5vw,5.5rem)] gap-y-9 py-(--section) lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
        >
          <div>
            <h2 id="worries-title" className="title">
              نگران چی هستید؟
            </h2>
            <p className="lead mt-2 max-w-[30rem]">بیشتر آدم‌ها قبل از اومدن همین فکرها رو می‌کنن. بذارید رک جوابتون رو بدیم.</p>
            <div className="shot mt-7 aspect-[1.41] rounded-[2rem]!">
              <Photo src={picture('photos/about-talk')} alt="دامپزشک و همراه یک سگ پامرانین در اتاق معاینه با هم حرف می‌زنند" sizes="(min-width: 1024px) 37vw, 90vw" />
            </div>
          </div>
          <dl className="space-y-7">
            {worries.map(({ worry, promise }) => (
              <div key={worry} className="space-y-2.5">
                <dt className="bubble w-fit max-w-[88%] px-5 py-3.5 text-lg font-semibold sm:px-6">{worry}</dt>
                <dd className="bubble bubble-reply ms-auto w-fit max-w-[88%] px-5 py-3.5 text-lg sm:px-6 sm:py-4">{promise}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="visit-title" className="wrap pb-(--section)">
          <div className="head">
            <h2 id="visit-title" className="title">
              دفعهٔ اول چی می‌شه؟
            </h2>
            <p className="lead max-w-[30rem]">وقتی بدونید قراره چی بشه، خودتون آروم‌ترید. حیوونتون هم این رو می‌فهمه.</p>
          </div>
          <Steps />
        </section>

        <section aria-label="بیشتر ببینید" className="wrap grid gap-(--gap) pb-(--section) md:grid-cols-2">
          {doors.map(({ label, text, href, photo, alt, position }) => (
            <Link key={href} href={href} className="card lift block p-2">
              <span className="shot aspect-[1.7]">
                <Photo src={photo} alt={alt} position={position} sizes="(min-width: 768px) 46vw, 90vw" />
              </span>
              <span className="flex items-center justify-between gap-4 px-3 pt-4 pb-3 sm:px-4">
                <span>
                  <span className="subtitle block sm:text-2xl!">{label}</span>
                  <span className="block text-ink-2">{text}</span>
                </span>
                <Icon shape={icons.chevron} size={24} className="flex-none text-[#0062ba]" />
              </span>
            </Link>
          ))}
        </section>

        <BookingBanner />
      </div>
    </>
  );
}
