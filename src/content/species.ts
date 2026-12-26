import { picture, type PictureData } from '@/lib/pictures';

export type HeroPet = 'cat' | 'dog' | 'bird';

type Range = readonly [from: number, to: number];

export type Species = {
  id: HeroPet;
  /** گربه */
  name: string;
  /** The animal of the opening scene: a photograph without its background, on a square canvas. */
  portrait: PictureData;
  alt: string;
  face: PictureData;
  /** Beats per minute; sets the pace of the beating hearts. */
  pulse: number;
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
    portrait: picture('photos/portrait-dog'),
    alt: 'سگ کورگی نارنجی و سفید نشسته و با دهان نیمه‌باز به چپ نگاه می‌کند',
    face: picture('faces/dog'),
    pulse: 120,
    vitals: { temperature: [37.5, 39.2], pulse: [70, 120], breath: [18, 34] },
    advice: 'قلب سگ‌های بزرگ آروم‌تر می‌زنه و قلب کوچولوها تندتر. مهم اینه که بدونید عدد همیشگی سگ خودتون چنده.',
  },
  {
    id: 'cat',
    name: 'گربه',
    portrait: picture('photos/portrait-cat'),
    alt: 'گربهٔ نارنجی و سفید نشسته و سرش را بالا گرفته است',
    face: picture('faces/cat'),
    pulse: 140,
    vitals: { temperature: [38.1, 39.2], pulse: [120, 140], breath: [16, 40] },
    advice: 'گربه معمولاً با دهن باز نفس نمی‌کشه. اگه دیدید داره این‌جوری نفس می‌کشه، صبر نکنید و زنگ بزنید.',
  },
  {
    id: 'bird',
    name: 'مرغ عشق',
    portrait: picture('photos/portrait-bird'),
    alt: 'مرغ عشق آبی با سر سفید، از روبه‌رو',
    face: picture('faces/bird'),
    pulse: 274,
    vitals: { temperature: 41.8, pulse: 274, breath: [60, 75] },
    advice: 'لازم نیست پرنده رو بگیرید تو دستتون؛ می‌ترسه. از همون دور نگاهش کنید و نفسش رو بشمارید.',
  },
];
