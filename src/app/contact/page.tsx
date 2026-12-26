import { ContactCard } from '@/components/contact-card';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { RowLink } from '@/components/ui/row-link';
import { site, whatsappLink } from '@/content/site';
import { cx } from '@/lib/cx';
import type { Href } from '@/lib/links';
import { clinicSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'شماره و آدرس',
  description:
    'شماره و آدرس دو شعبهٔ بیمارستان دامپزشکی تهران، کامرانیه و ستاری. شبانه‌روزی هستیم. حالش بده؟ همین الان زنگ بزنید. بقیهٔ وقت‌ها هم می‌تونید آنلاین نوبت بگیرید.',
  path: '/contact',
});

const reasons: { title: string; text: string; href: Href; icon: string; look: string }[] = [
  { title: 'حالش بده؟', text: 'همین الان زنگ بزنید و بگید چی شده.', href: site.phone.href, icon: icons.phone, look: 'bg-peach text-(--warn)' },
  { title: 'نوبت می‌خواید؟', text: 'روزش رو انتخاب کنید، زنگ می‌زنیم.', href: '/appointment', icon: icons.calendar, look: 'bg-azure text-white' },
  site.whatsapp
    ? {
        title: 'فقط یه سؤال دارید؟',
        text: 'تو واتس‌اپ بنویسید. عکس و فیلمش رو هم بفرستید.',
        href: whatsappLink('سلام، یه سؤال دربارهٔ حیوونم داشتم: '),
        icon: icons.chat,
        look: 'bg-(--tint) text-(--link)',
      }
    : { title: 'فقط یه سؤال دارید؟', text: 'شاید جوابش رو قبلاً نوشته باشیم.', href: '/faq', icon: icons.chat, look: 'bg-(--tint) text-(--link)' },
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
          <p className="lead mt-1 max-w-[46rem]">کاری دارید، سؤالی دارید یا فقط دلتون شور می‌زنه؟ خوشحال می‌شیم صداتون رو بشنویم.</p>
        </div>
        <ContactCard page />
      </section>

      <div className="panel">
        <section aria-labelledby="reasons-title" className="wrap py-(--section)">
          <h2 id="reasons-title" className="title mb-[clamp(1.25rem,2.4vw,2.25rem)]">
            چطوری کمکتون کنیم؟
          </h2>
          <ul className="grid gap-2 lg:grid-cols-3 lg:gap-(--gap)">
            {reasons.map(({ title, text, href, icon, look }) => (
              <li key={title}>
                <RowLink
                  href={href}
                  heading="h3"
                  title={title}
                  note={text}
                  mark={
                    <span className={cx('row-mark grid place-items-center', look)}>
                      <Icon shape={icon} size={22} />
                    </span>
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
