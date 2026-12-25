/**
 * Clinic details. This is the only file to edit when the real information arrives.
 *
 * Values with `sample: true` are placeholders and carry a small «نمونه» tag on the site.
 * Replace the value, set `sample` to false, and the tag disappears everywhere.
 */

/** Where the site is served. On Vercel the production domain is picked up when the variable is not set. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000');

export const site = {
  name: 'کلینیک دامپزشکی طهران',
  nameLatin: 'Tehran Veterinary Clinic',
  url: origin.replace(/\/+$/, ''),
  description:
    'کلینیک دامپزشکی طهران؛ معاینه، واکسن، جراحی، دندان، آزمایش و تصویربرداری برای سگ، گربه، پرنده و جونده. رزرو آنلاین نوبت و راهنمای مراقبت در خانه.',

  phone: { label: '۰۲۱ ۰۰۰۰ ۰۰۰۰', href: 'tel:+982100000000', sample: true },
  email: { label: 'info@example.com', href: 'mailto:info@example.com', sample: true },
  address: { city: 'تهران', line: 'نام خیابان، نام کوچه، پلاک', sample: true },

  /** International format without +, e.g. '989120000000'. Empty: WhatsApp opens with the text ready and asks who to send it to. */
  whatsapp: '',

  /** Paste share links copied from each app. A link left empty is not shown. */
  maps: {
    google: '',
    neshan: '',
    balad: '',
  },
  social: {
    instagram: '',
    telegram: '',
  },

  hours: {
    sample: true,
    rows: [
      { days: 'شنبه تا چهارشنبه', time: '۹ تا ۲۰' },
      { days: 'پنج‌شنبه', time: '۹ تا ۱۶' },
      { days: 'جمعه و تعطیلات', time: 'فقط با هماهنگی' },
    ],
  },

  /** Photographs are stock pictures until the clinic's own are added in src/assets/photos. */
  photosAreSamples: true,
} as const;

const query = encodeURIComponent(site.name);

/** Until the clinic adds its own pin, the map button searches for the clinic by name. */
export const mapLinks: { label: string; href: string }[] = [
  {
    label: site.maps.google ? 'گوگل‌مپ' : 'جست‌وجو در گوگل‌مپ',
    href: site.maps.google || `https://www.google.com/maps/search/?api=1&query=${query}`,
  },
  { label: 'نشان', href: site.maps.neshan as string },
  { label: 'بلد', href: site.maps.balad as string },
].filter((link) => link.href);

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` as const;
