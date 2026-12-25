import type { StaticImageData } from 'next/image';
import cat from '@/assets/animals/cat.webp';
import dog from '@/assets/animals/dog.webp';
import bird from '@/assets/animals/bird.webp';
import catFace from '@/assets/animals/avatar-cat.webp';
import dogFace from '@/assets/animals/avatar-dog.webp';
import birdFace from '@/assets/animals/avatar-bird.webp';

export type HeroPet = 'cat' | 'dog' | 'bird';

type Range = readonly [from: number, to: number];

export type Species = {
  id: HeroPet;
  /** گربه */
  name: string;
  /** What the picture shows, for the image description. */
  picture: string;
  image: StaticImageData;
  face: StaticImageData;
  /** Beats per minute shown in the hero; also drives the speed of the pulse mark. */
  pulse: number;
  pulseNote: string;
  vitals: { temperature: Range | number; pulse: Range | number; breath: Range | number };
  /** What to do when a reading falls outside the range. */
  advice: string;
};

/**
 * Resting values for healthy adults.
 * Cat and dog: Merck Veterinary Manual reference tables. Budgerigar: LafeberVet basic information sheet.
 */
export const species: Species[] = [
  {
    id: 'cat',
    name: 'گربه',
    picture: 'گربهٔ پرشین آبی با چشم‌های مسی که به سمت چپ نگاه می‌کند',
    image: cat,
    face: catFace,
    pulse: 140,
    pulseNote: 'ضربه در دقیقه، سقف نبض طبیعی گربه در استراحت',
    vitals: { temperature: [38.1, 39.2], pulse: [120, 140], breath: [16, 40] },
    advice: 'گربه‌ها معمولاً با دهان باز نفس نمی‌کشند. اگر دیدید این کار را می‌کند، منتظر نمانید و تماس بگیرید.',
  },
  {
    id: 'dog',
    name: 'سگ',
    picture: 'سگ تازی خاکستری با گوش‌های بلند که به سمت چپ نگاه می‌کند',
    image: dog,
    face: dogFace,
    pulse: 120,
    pulseNote: 'ضربه در دقیقه، سقف نبض طبیعی سگ در استراحت',
    vitals: { temperature: [37.5, 39.2], pulse: [70, 120], breath: [18, 34] },
    advice: 'نبض سگ‌های بزرگ کندتر و سگ‌های کوچک تندتر است. عدد معمول سگ خودتان را وقتی حالش خوب است یادداشت کنید.',
  },
  {
    id: 'bird',
    name: 'مرغ عشق',
    picture: 'مرغ عشق آبی با سر سفید و خط‌های مشکی',
    image: bird,
    face: birdFace,
    pulse: 274,
    pulseNote: 'ضربه در دقیقه، میانگین نبض مرغ عشق در استراحت',
    vitals: { temperature: 41.8, pulse: 274, breath: [60, 75] },
    advice: 'دما و نبض پرنده را در خانه نگیرید؛ گرفتن پرنده در دست به او فشار می‌آورد. تنفس را از دور بشمارید.',
  },
];

export const speciesById = (id: string | undefined) => species.find((item) => item.id === id) ?? species[0]!;
