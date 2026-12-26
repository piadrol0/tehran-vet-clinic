import { BookingBanner } from '@/components/booking-banner';
import { PageHead } from '@/components/page-head';
import { ServiceList } from '@/components/service-list';
import { Fold } from '@/components/ui/fold';
import { extras } from '@/content/services';
import { pageMetadata } from '@/lib/seo';
import { picture } from '@/lib/pictures';

export const metadata = pageMetadata({
  title: 'خدمات دامپزشکی',
  description:
    'از چکاپ و واکسن تا جراحی، آزمایش، سی‌تی‌اسکن و MRI، شبانه‌روزی. ببینید برای سگ، گربه، پرنده و خرگوشتون چه کارهایی از دستمون برمیاد.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="چه کاری از دستمون برمیاد؟"
        lead="از یه چکاپ ساده تا جراحی، شب و روز. اگه نمی‌دونید کارتون به کدومش می‌خوره، نگران نباشید؛ فقط بگید چی شده."
        photo={{
          src: picture('photos/page-services'),
          alt: 'دامپزشک با روپوش زرشکی و لبخند، بچه‌گربه‌ای سفید و یک مرغ را جلویش گرفته است',
          position: '50% 36%',
        }}
      />

      <div className="panel">
        <section aria-label="فهرست خدمات" className="wrap py-(--section)">
          <ServiceList />
        </section>
        <section aria-labelledby="extras-title" className="wrap pb-(--section)">
          <h2 id="extras-title" className="title mb-[clamp(1.25rem,2.4vw,2rem)]">
            این‌ها رو هم داریم
          </h2>
          <div className="grid items-start gap-x-(--gap) gap-y-2 lg:grid-cols-2">
            {[extras.slice(0, 3), extras.slice(3)].map((column) => (
              <div key={column[0]!.title} className="space-y-2">
                {column.map(({ title, note, text }) => (
                  <Fold key={title} heading="h3" title={title} note={note}>
                    <p>{text}</p>
                  </Fold>
                ))}
              </div>
            ))}
          </div>
        </section>
        <BookingBanner title="نمی‌دونید کدومش؟" text="فقط بگید چی شده. زنگ می‌زنیم، می‌گیم به کدوم بخش می‌خوره و ساعتش رو با هم جور می‌کنیم." />
      </div>
    </>
  );
}
