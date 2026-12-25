import { Contact } from '@/components/home/contact';
import { LinkRows, type LinkRow } from '@/components/link-rows';
import { site, whatsappLink } from '@/content/site';
import type { Href } from '@/lib/links';
import { clinicSchema, JsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'تماس و نشانی',
  description: 'تلفن، نشانی، ساعت کاری و مسیر کلینیک دامپزشکی طهران. برای فوریت‌ها همین حالا تماس بگیرید و برای بقیه، آنلاین نوبت بگیرید.',
  path: '/contact',
});

const rows: LinkRow[] = [
  {
    title: 'حالش بد است',
    text: 'زنگ بزنید و نشانه‌ها را بگویید تا پیش از رسیدن شما آماده باشیم.',
    href: site.phone.href as Href,
  },
  {
    title: 'نوبت می‌خواهید',
    text: 'روز و بازه را انتخاب کنید؛ ساعت دقیق را با تماس قطعی می‌کنیم.',
    href: '/appointment',
  },
  site.whatsapp
    ? {
        title: 'سؤال کوتاه دارید',
        text: 'در واتس‌اپ بنویسید. اگر عکس یا فیلم کوتاهی دارید، همان‌جا بفرستید.',
        href: whatsappLink('سلام، یک سؤال دربارهٔ حیوانم دارم: ') as Href,
      }
    : {
        title: 'سؤال کوتاه دارید',
        text: 'شاید جوابش را قبلاً نوشته باشیم. اگر نبود، تماس بگیرید.',
        href: '/faq',
      },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={clinicSchema()} />
      <div className="pt-(--gutter)">
        <Contact page />
      </div>
      <section aria-label="چه کمکی لازم دارید" className="wrap py-(--section)">
        <LinkRows rows={rows} />
      </section>
    </>
  );
}
