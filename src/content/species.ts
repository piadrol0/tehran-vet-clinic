import { picture, type PictureData } from '@/lib/pictures';

type Range = readonly [from: number, to: number];

export type Species = {
  id: 'cat' | 'dog' | 'bird';
  /** گربه */
  name: string;
  face: PictureData;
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
    face: picture('faces/dog'),
    vitals: { temperature: [37.5, 39.2], pulse: [70, 120], breath: [18, 34] },
    advice: 'قلب سگ‌های بزرگ آروم‌تر می‌زنه و قلب کوچولوها تندتر. مهم اینه که بدونید عدد همیشگی سگ خودتون چنده.',
  },
  {
    id: 'cat',
    name: 'گربه',
    face: picture('faces/cat'),
    vitals: { temperature: [38.1, 39.2], pulse: [120, 140], breath: [16, 40] },
    advice: 'گربه معمولاً با دهن باز نفس نمی‌کشه. اگه دیدید داره این‌جوری نفس می‌کشه، صبر نکنید و زنگ بزنید.',
  },
  {
    id: 'bird',
    name: 'مرغ عشق',
    face: picture('faces/bird'),
    vitals: { temperature: 41.8, pulse: 274, breath: [60, 75] },
    advice: 'لازم نیست پرنده رو بگیرید تو دستتون؛ می‌ترسه. از همون دور نگاهش کنید و نفسش رو بشمارید.',
  },
];
