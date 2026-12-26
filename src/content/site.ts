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
    'کلینیک دامپزشکی طهران برای سگ، گربه، پرنده و خرگوش. بگید چی شده و چه روزی براتون خوبه؛ زنگ می‌زنیم و ساعتش رو با هم جور می‌کنیم.',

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

  /** Once these are real, set the days and times people can ask for in src/lib/booking.ts to match. */
  hours: {
    sample: true,
    rows: [
      { days: 'شنبه تا چهارشنبه', time: '۰۰:۰۰ تا ۰۰:۰۰' },
      { days: 'پنج‌شنبه', time: '۰۰:۰۰ تا ۰۰:۰۰' },
      { days: 'جمعه و تعطیلات', time: '۰۰:۰۰ تا ۰۰:۰۰' },
    ],
  },

  /** The services in content/services.ts are what clinics like this usually do. Set to false once this one has confirmed the list. */
  servicesAreSamples: true,

  /** Photographs are stock pictures until the clinic's own are added in src/assets/photos. */
  photosAreSamples: true,
} as const;

const query = encodeURIComponent(site.name);

/** Until the clinic adds its own pin, the map button searches for the clinic by name. */
export const mapLinks: { label: string; href: string }[] = [
  {
    label: site.maps.google ? 'گوگل‌مپ' : 'تو گوگل‌مپ ببینید',
    href: site.maps.google || `https://www.google.com/maps/search/?api=1&query=${query}`,
  },
  { label: 'نشان', href: site.maps.neshan as string },
  { label: 'بلد', href: site.maps.balad as string },
].filter((link) => link.href);

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` as const;
