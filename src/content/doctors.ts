import type { StaticImageData } from 'next/image';
import type { GlassName } from './glass';
import budgie from '@/assets/photos/budgie.webp';
import dental from '@/assets/photos/dept-dental.webp';
import imaging from '@/assets/photos/dept-imaging.webp';
import internal from '@/assets/photos/dept-internal.webp';
import surgery from '@/assets/photos/dept-surgery.webp';

/**
 * Nobody is invented here. `name`, `licence` and `bio` stay null until the clinic
 * supplies them, and the card then shows «نام پزشک» with a «نمونه» tag.
 */
export type Doctor = {
  id: string;
  name: string | null;
  /** شمارهٔ نظام دامپزشکی */
  licence: string | null;
  bio: string | null;
  department: string;
  role: string;
  focus: string[];
  /** Services this department covers. The first one is preselected in the booking form. */
  services: readonly [string, ...string[]];
  photo: StaticImageData;
  photoAlt: string;
  /** Focal point for tall crops. */
  position: string;
  glass: GlassName;
};

export const doctors: Doctor[] = [
  {
    id: 'internal',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش داخلی',
    role: 'دامپزشک داخلی',
    focus: ['چکاپ سالانه', 'گوارش و کلیه', 'واکسن'],
    services: ['checkup', 'vaccination', 'laboratory', 'urgent-care'],
    photo: internal,
    photoAlt: 'سگ پامرانین در آغوش دامپزشکی با روپوش سرمه‌ای',
    position: '50% 40%',
    glass: 'stethoscope',
  },
  {
    id: 'surgery',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش جراحی',
    role: 'دامپزشک جراح',
    focus: ['عقیم‌سازی', 'بافت نرم', 'مراقبت بعد از عمل'],
    services: ['surgery'],
    photo: surgery,
    photoAlt: 'دو نفر با دستکش سگی طلایی را روی میز معاینه نگه داشته‌اند',
    position: '20% 30%',
    glass: 'bandage',
  },
  {
    id: 'dental',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش دندان',
    role: 'دامپزشک دهان و دندان',
    focus: ['جرم‌گیری', 'عکس دندان', 'کشیدن دندان'],
    services: ['dentistry'],
    photo: dental,
    photoAlt: 'دامپزشک دستگاه دستی سفیدی را نزدیک پوزهٔ سگ نگه داشته است',
    position: '52% 50%',
    glass: 'tooth',
  },
  {
    id: 'imaging',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش تصویربرداری',
    role: 'دامپزشک تصویربرداری',
    focus: ['رادیولوژی', 'سونوگرافی شکم', 'بارداری'],
    services: ['imaging'],
    photo: imaging,
    photoAlt: 'معاینهٔ یک پامرانین کنار دستگاه سونوگرافی',
    position: '30% 50%',
    glass: 'bone',
  },
  {
    id: 'birds',
    name: null,
    licence: null,
    bio: null,
    department: 'پرنده و جونده',
    role: 'دامپزشک پرنده و جونده',
    focus: ['طوطی و مرغ عشق', 'خرگوش و خوکچه', 'تغذیه و قفس'],
    services: ['birds-and-small-pets'],
    photo: budgie,
    photoAlt: 'مرغ عشق آبی روی دست',
    position: '47% 50%',
    glass: 'feather',
  },
];

export const doctorByService = (slug: string) => doctors.find((doctor) => doctor.services.includes(slug));
