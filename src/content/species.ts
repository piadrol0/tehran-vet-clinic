import { picture, type PictureData } from '@/lib/pictures';

export type HeroPet = 'cat' | 'dog' | 'bird';

type Range = readonly [from: number, to: number];

export type Species = {
  id: HeroPet;
  /** گربه */
  name: string;
  /** The opening photograph, its cut for phones, and what it shows. */
  photo: PictureData;
  narrow: PictureData;
  alt: string;
  face: PictureData;
  /** Beats per minute shown in the hero; also drives the speed of the pulse mark. */
  pulse: number;
  pulseNote: string;
  vitals: { temperature: Range | number; pulse: Range | number; breath: Range | number };
  /** What to do when a reading falls outside the range. */
  advice: string;
};

/**
 * The first one is the one the pages open with. Resting values for healthy adults.
 * Cat and dog: Merck Veterinary Manual reference tables. Budgerigar: LafeberVet basic information sheet.
 */
export const species: Species[] = [
  {
    id: 'dog',
    name: 'سگ',
    photo: picture('photos/hero-dog'),
    narrow: picture('photos/hero-dog-narrow'),
    alt: 'دامپزشکی با روپوش آبی کنار سگ سیاه و قهوه‌ای روی میز معاینه نشسته و لبخند می‌زند',
    face: picture('faces/dog'),
    pulse: 120,
    pulseNote: 'ضربه در دقیقه، سقف نبض طبیعی سگ در استراحت',
    vitals: { temperature: [37.5, 39.2], pulse: [70, 120], breath: [18, 34] },
    advice: 'نبض سگ‌های بزرگ کندتره و سگ‌های کوچیک تندتر. مهم اینه که عدد همیشگی سگ خودتون رو بدونید.',
  },
  {
    id: 'cat',
    name: 'گربه',
    photo: picture('photos/hero-cat'),
    narrow: picture('photos/hero-cat-narrow'),
    alt: 'گربهٔ نارنجی با چشم‌های سبز کنار پرده لم داده و به دوربین نگاه می‌کند',
    face: picture('faces/cat'),
    pulse: 140,
    pulseNote: 'ضربه در دقیقه، سقف نبض طبیعی گربه در استراحت',
    vitals: { temperature: [38.1, 39.2], pulse: [120, 140], breath: [16, 40] },
    advice: 'گربه معمولاً با دهن باز نفس نمی‌کشه. اگه دیدید این کار رو می‌کنه، صبر نکنید و زنگ بزنید.',
  },
  {
    id: 'bird',
    name: 'مرغ عشق',
    photo: picture('photos/hero-bird'),
    narrow: picture('photos/hero-bird-narrow'),
    alt: 'مرغ عشق آبی با سر سفید، از نیم‌رخ',
    face: picture('faces/bird'),
    pulse: 274,
    pulseNote: 'ضربه در دقیقه، میانگین نبض مرغ عشق در استراحت',
    vitals: { temperature: 41.8, pulse: 274, breath: [60, 75] },
    advice: 'پرنده رو برای این کارها دست نگیرید. فقط از دور نگاهش کنید و نفسش رو بشمارید.',
  },
];
