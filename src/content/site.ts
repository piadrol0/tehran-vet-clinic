/**
 * The hospital's own details, as it publishes them on tehranpet.com. This is the only file to edit when one of them changes.
 */

/** Where the site is served. On Vercel the production domain is picked up when the variable is not set. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000');

const phone = { label: '۰۲۱ ۲۱۵۱', href: 'tel:+98212151' } as const;

export const site = {
  /** The hospital's name: page titles, search engines, shared links, footer. */
  fullName: 'بیمارستان دامپزشکی تهران',
  nameLatin: 'Tehran Pet Hospital',
  /** The name as the header writes it, in the old spelling that goes with its «ط». Nothing but the header reads this. */
  name: 'کلینیک دامپزشکی طهران',
  url: origin.replace(/\/+$/, ''),
  description:
    'بیمارستان دامپزشکی تهران، شبانه‌روزی و با دو شعبه تو کامرانیه و ستاری. برای سگ، گربه، پرنده و خرگوشتون بگید چه روزی خوبه؛ زنگ می‌زنیم و ساعتش رو با هم جور می‌کنیم.',

  /** The number behind every «زنگ بزنید». The header marks it as a placeholder while `sample` is true. */
  phone: { ...phone, sample: false },
  email: { label: 'pr@tehranpet.com', href: 'mailto:pr@tehranpet.com' },
  instagram: { label: '@tehranpethospital', href: 'https://www.instagram.com/tehranpethospital/' },

  /** Both branches, every day of the year. */
  hours: 'شبانه‌روزی، روزهای تعطیل هم',

  /** International format without +, e.g. '989120000000'. Empty: WhatsApp opens with the text ready and asks who to send it to. */
  whatsapp: '',

  /** Photographs are stock pictures until the hospital's own are added in src/assets/photos. */
  photosAreSamples: true,
} as const;

export type Branch = {
  id: string;
  name: string;
  /** Which end of the city, for people who are not sure which one is closer. */
  area: string;
  address: string;
  phone: { label: string; href: `tel:${string}` };
  /** Links copied from each map app. */
  maps: { label: string; href: `https://${string}` }[];
  /** For search engines. */
  geo?: { latitude: number; longitude: number };
};

/** The first one stands for the hospital itself wherever there is room for only one address. */
export const branches: [Branch, ...Branch[]] = [
  {
    id: 'kamranieh',
    name: 'شعبهٔ کامرانیه',
    area: 'شمال تهران',
    address: 'مسیر غرب به شرق بزرگراه صدر، خروجی کامرانیه، ۵۰ متر بالاتر از پل زیرگذر، ابتدای خیابان شهید عباسی (منظریه)',
    phone,
    maps: [
      { label: 'گوگل‌مپ', href: 'https://maps.google.com/?cid=7875501246470694954' },
      {
        label: 'بلد',
        href: 'https://balad.ir/p/%D8%A8%DB%8C%D9%85%D8%A7%D8%B1%D8%B3%D8%AA%D8%A7%D9%86-%D8%AF%D8%A7%D9%85%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C-%D8%AA%D9%87%D8%B1%D8%A7%D9%86-tehran-nei-chizar_veterinarian-3OWI9JLS1k4fYN',
      },
    ],
    geo: { latitude: 35.7936561, longitude: 51.46021 },
  },
  {
    id: 'sattari',
    name: 'شعبهٔ ستاری',
    area: 'غرب تهران',
    address: 'اتوبان ستاری جنوب، بعد از پل همت، خیابان لاله، خیابان مجاهد کبیر شمالی، انتهای چهارباغ شرقی، پلاک ۱',
    phone: { label: '۰۲۱ ۴۸۰۱ ۵۰۰۰', href: 'tel:+982148015000' },
    maps: [
      {
        label: 'بلد',
        href: 'https://balad.ir/p/%D8%A8%DB%8C%D9%85%D8%A7%D8%B1%D8%B3%D8%AA%D8%A7%D9%86-%D8%AF%D8%A7%D9%85%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C-%D8%AA%D9%87%D8%B1%D8%A7%D9%86-tehran-nei-janat-abad-jonoubi_veterinarian-5yzswMgE3Cv3xG',
      },
    ],
  },
];

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` as const;
