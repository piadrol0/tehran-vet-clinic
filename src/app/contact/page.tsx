import { ContactCard } from '@/components/contact-card';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { site, whatsappLink } from '@/content/site';
import { cx } from '@/lib/cx';
import type { Href } from '@/lib/links';
import { clinicSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'تماس و نشانی',
  description: 'تلفن، نشانی، ساعت کاری و مسیر کلینیک دامپزشکی طهران. برای فوریت‌ها همین حالا تماس بگیرید و برای بقیه، آنلاین نوبت بگیرید.',
  path: '/contact',
});

const reasons: { title: string; text: string; action: string; href: Href; look: string }[] = [
  {
    title: 'حالش بده؟',
    text: 'اول زنگ بزنید و بگید چی شده، که تا برسید آماده باشیم.',
    action: 'زنگ بزنید',
    href: site.phone.href,
    look: 'bg-peach text-[#5c2a19]',
  },
  {
    title: 'نوبت می‌خواید؟',
    text: 'روزش رو انتخاب کنید، زنگ می‌زنیم و ساعتش رو با هم جور می‌کنیم.',
    action: 'نوبت بگیرید',
    href: '/appointment',
    look: 'on-dark bg-azure text-white',
  },
  site.whatsapp
    ? {
        title: 'یه سؤال کوتاه دارید؟',
        text: 'تو واتس‌اپ بنویسید. اگه عکس یا فیلم کوتاهی دارید، همون‌جا بفرستید.',
        action: 'بنویسید',
        href: whatsappLink('سلام، یه سؤال دربارهٔ حیوونم داشتم: '),
        look: 'bg-white',
      }
    : {
        title: 'یه سؤال کوتاه دارید؟',
        text: 'شاید جوابش رو قبلاً نوشته باشیم. اگه نبود، زنگ بزنید.',
        action: 'سؤال‌ها رو ببینید',
        href: '/faq',
        look: 'bg-white',
      },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={clinicSchema()} />
      <section aria-labelledby="page-title" className="panel panel-mist flow-root pt-(--header)">
        <div className="px-(--pad) pt-1 pb-[clamp(1.5rem,2.6vw,2.5rem)]">
          <h1 id="page-title" className="page-title">
            زنگ بزنید یا سر بزنید
          </h1>
          <p className="lead mt-1 max-w-[46rem]">اگه عجله ندارید، نوبت بگیرید که معطل نشید. اگه دارید، اول زنگ بزنید.</p>
        </div>
        <ContactCard page />
      </section>

      <div className="panel">
        <section aria-labelledby="reasons-title" className="wrap pt-(--section) pb-[calc(var(--section)*0.75)]">
          <h2 id="reasons-title" className="title mb-[clamp(1.5rem,2.8vw,2.75rem)]">
            چی لازم دارید؟
          </h2>
          <ul className="grid gap-3 md:grid-cols-3 md:gap-(--gap)">
            {reasons.map(({ title, text, action, href, look }) => (
              <li key={title}>
                <Link href={href} className={cx('lift flex h-full flex-col rounded-(--card) p-6 shadow-(--shadow-card) sm:p-8', look)}>
                  <span className="subtitle text-2xl!">{title}</span>
                  <span className="mt-1 mb-6">{text}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 font-semibold">
                    {action}
                    <Icon shape={icons.chevron} size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
