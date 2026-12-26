import { BookingBanner } from '@/components/booking-banner';
import { PageHead } from '@/components/page-head';
import { Steps } from '@/components/steps';
import { Fold } from '@/components/ui/fold';
import { Photo } from '@/components/ui/photo';
import { RowLink } from '@/components/ui/row-link';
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
    position: '50% 0%',
  },
  {
    label: 'یه چرخ تو کلینیک بزنید',
    text: 'قبل از اینکه بیاید، اتاق‌ها رو با عکس ببینید.',
    href: '/facilities',
    photo: picture('photos/gallery-surgery-room'),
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
        <div className="wrap grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-(--section) py-(--section) lg:grid-cols-2">
          <section aria-labelledby="visit-title">
            <h2 id="visit-title" className="title">
              دفعهٔ اول چی می‌شه؟
            </h2>
            <p className="lead mt-1 mb-5">وقتی بدونید قراره چی بشه، خودتون آروم‌ترید. حیوونتون هم این رو می‌فهمه.</p>
            <Steps />
          </section>

          <section aria-labelledby="worries-title">
            <h2 id="worries-title" className="title">
              نگران چی هستید؟
            </h2>
            <p className="lead mt-1 mb-5">بیشتر آدم‌ها قبل از اومدن همین فکرها رو می‌کنن. بذارید رک جوابتون رو بدیم.</p>
            <div className="space-y-2">
              {worries.map(({ worry, promise }) => (
                <Fold key={worry} heading="h3" title={worry}>
                  <p>{promise}</p>
                </Fold>
              ))}
            </div>
          </section>

          <nav aria-label="بیشتر ببینید" className="grid gap-2 sm:grid-cols-2 sm:gap-(--gap) lg:col-span-2">
            {doors.map(({ label, text, href, photo, position }) => (
              <RowLink
                key={href}
                href={href}
                title={label}
                note={text}
                mark={
                  <span className="row-mark shot">
                    <Photo src={photo} alt="" position={position} sizes="112px" />
                  </span>
                }
              />
            ))}
          </nav>
        </div>

        <BookingBanner />
      </div>
    </>
  );
}
